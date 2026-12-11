/* 3D work sites · Asphalt Paving/Laydown Technician.
   MapLibre GL draws the Metro Vancouver surroundings (buildings, land use, roads); a Three.js
   custom layer in the same WebGL context draws the work zone: textured pavement, the strips
   that change as the work goes on (milled, tack, fresh mat), roller coverage, and the rigged
   machines. Every scenario is a pure function of time, so the scrubber can jump anywhere.
   Local frame: metres from the area centre, three.js x east, y up, z south. */
import * as THREE from './lib/three-bundle.js';
import { buildScenarios } from './scenarios.js';

const $ = (s, el = document) => el.querySelector(s);
const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (v !== undefined && v !== null) e.setAttribute(k, v);
  }
  for (const k of kids.flat()) if (k !== null && k !== undefined) e.append(k.nodeType ? k : document.createTextNode(k));
  return e;
};
const lerp = (a, b, f) => a + (b - a) * f;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = f => f * f * (3 - 2 * f);
const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

const S = { t: 0, playing: false, speed: 1, actors: [], strips: [], scenario: null, area: null, mode: 'scenarios', view: 'overview', follow: null, sandbox: [], selected: null, placing: null };

/* ---------- data ---------- */
const [CAT, KNOW, AREAS, TEXINFO] = await Promise.all(['data/catalogue.json', 'data/knowledge.json', 'areas/index.json', 'data/textures.json'].map(u => fetch(u).then(r => r.json())));
const ASSET = Object.fromEntries(CAT.assets.map(a => [a.id, a]));
const areaCache = {};
const loadArea = id => areaCache[id] ||= fetch(`areas/${id}.json`).then(r => r.json());

/* ---------- map ---------- */
const map = new maplibregl.Map({
  container: 'map', antialias: true, maxPitch: 85, attributionControl: { compact: true, customAttribution: '© OpenStreetMap contributors, Overture Maps Foundation (ODbL)' },
  style: {
    version: 8, sources: {}, layers: [{ id: 'bg', type: 'background', paint: { 'background-color': '#d9d5cc' } }],
    sky: { 'sky-color': '#9cc3e6', 'horizon-color': '#e6edf2', 'fog-color': '#e9e6df', 'sky-horizon-blend': 0.6, 'horizon-fog-blend': 0.6, 'fog-ground-blend': 0.85 },
    light: { anchor: 'map', position: [1.4, 210, 40], intensity: 0.35, color: '#fff7ea' }
  },
  center: AREAS.areas[0].center, zoom: 16.5, pitch: 60, bearing: -20
});
map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'bottom-right');
await new Promise(r => map.on('load', r));

const LANDUSE = ['match', ['get', 'cls'],
  'developed/industrial', '#d6d0c6', 'construction/construction', '#cdb99a', 'developed/brownfield', '#c9bfae',
  'residential/residential', '#dcd8ce', 'developed/commercial', '#dcd3c8', 'developed/retail', '#dcd3c8',
  'park/park', '#b9cf9e', 'managed/grass', '#bfd3a3', 'agriculture/farmland', '#cfd6a6', 'recreation/pitch', '#aecd94', '#d3cfc4'];

function setMapArea(area) {
  for (const id of ['landcover', 'landuse', 'water', 'roads', 'rail', 'buildings']) {
    if (map.getLayer('a-' + id)) map.removeLayer('a-' + id);
    if (map.getSource('a-' + id)) map.removeSource('a-' + id);
    map.addSource('a-' + id, { type: 'geojson', data: area.layers[id] });
  }
  map.addLayer({ id: 'a-landcover', type: 'fill', source: 'a-landcover', paint: { 'fill-color': ['match', ['get', 'cls'], 'forest', '#9ab889', 'shrub', '#aac294', 'grass', '#bed3a2', 'wetland', '#a9c7b5', '#c4cfb0'], 'fill-opacity': 0.8 } });
  map.addLayer({ id: 'a-landuse', type: 'fill', source: 'a-landuse', paint: { 'fill-color': LANDUSE, 'fill-opacity': 0.9 } });
  map.addLayer({ id: 'a-water', type: 'fill', source: 'a-water', paint: { 'fill-color': '#8fb9d6' } });
  map.addLayer({ id: 'a-roads', type: 'fill', source: 'a-roads', paint: { 'fill-color': ['match', ['get', 'kind'], 'path', '#b9b4aa', 'major', '#4b4b49', '#5a5a57'] } });
  map.addLayer({ id: 'a-rail', type: 'line', source: 'a-rail', paint: { 'line-color': '#6f665d', 'line-width': 2, 'line-dasharray': [3, 2] } });
  map.addLayer({ id: 'a-buildings', type: 'fill-extrusion', source: 'a-buildings', paint: {
    'fill-extrusion-color': ['interpolate', ['linear'], ['get', 'h'], 0, '#e7e1d8', 15, '#d9d2c7', 40, '#c9c2b8'],
    'fill-extrusion-height': ['get', 'h'], 'fill-extrusion-base': ['get', 'base'], 'fill-extrusion-opacity': 0.94, 'fill-extrusion-vertical-gradient': true } });
  // keep the Three.js layer on top
  if (map.getLayer('worksite')) map.moveLayer('worksite');
}

/* ---------- three.js layer ---------- */
let renderer, scene, camera, sun, root, groundGroup, stripGroup, actorGroup, shadowCatcher, origin;
const loader = new THREE.GLTFLoader().setMeshoptDecoder(THREE.MeshoptDecoder);
const gltfCache = {};
const texLoader = new THREE.TextureLoader();
const TEX = {};
function tex(name) {
  if (TEX[name]) return TEX[name];
  const t = texLoader.load(`textures/${name}.jpg`, () => map.triggerRepaint());
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return (TEX[name] = t);
}
const matCache = {};
// the baked textures are albedo; under the strong sun the pale ones need a tint to read as pavement
const SURFACE_TINT = { concrete: 0xd0d0d0 };
function surfaceMat(name, opts = {}) {
  const key = name + JSON.stringify(opts);
  return matCache[key] ||= new THREE.MeshStandardMaterial({ map: tex(name), color: SURFACE_TINT[name] ?? 0xffffff, roughness: Math.max(0.72, TEXINFO[name]?.roughness ?? 0.9), metalness: 0, envMapIntensity: 0.25, polygonOffset: true, polygonOffsetFactor: -1 - (opts.layer || 0), polygonOffsetUnits: -4 - 4 * (opts.layer || 0), transparent: !!opts.opacity, opacity: opts.opacity ?? 1 });
}

const layer = {
  id: 'worksite', type: 'custom', renderingMode: '3d',
  onAdd(m, gl) {
    renderer = new THREE.WebGLRenderer({ canvas: m.getCanvas(), context: gl, antialias: true });
    renderer.autoClear = false;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    scene = new THREE.Scene();
    camera = new THREE.Camera();
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(new THREE.RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.55;
    scene.add(new THREE.HemisphereLight(0xdfeaf5, 0x5b5146, 0.55));
    sun = new THREE.DirectionalLight(0xfff1dc, 2.6);
    sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03;
    Object.assign(sun.shadow.camera, { left: -90, right: 90, top: 90, bottom: -90, near: 1, far: 600 });
    scene.add(sun, sun.target);
    root = new THREE.Group(); scene.add(root);
    groundGroup = new THREE.Group(); stripGroup = new THREE.Group(); actorGroup = new THREE.Group();
    root.add(groundGroup, stripGroup, actorGroup);
    shadowCatcher = new THREE.Mesh(new THREE.PlaneGeometry(2000, 2000), new THREE.ShadowMaterial({ opacity: 0.32 }));
    shadowCatcher.rotation.x = -Math.PI / 2; shadowCatcher.position.y = 0.01; shadowCatcher.receiveShadow = true;
    root.add(shadowCatcher);
  },
  render(gl, args) {
    if (!origin) return;
    const mm = map.transform.getMatrixForModel(origin, 0);
    camera.projectionMatrix = new THREE.Matrix4().fromArray(args.defaultProjectionData.mainMatrix).multiply(new THREE.Matrix4().fromArray(mm));
    // shadow frustum follows the map centre
    const c = toLocal(map.getCenter().toArray());
    sun.target.position.set(c.e, 0, -c.n);
    sun.position.set(c.e - 120, 220, -c.n + 160);
    renderer.resetState();
    renderer.render(scene, camera);
  }
};
map.addLayer(layer);

/* ---------- coordinates ---------- */
let o0, oScale;
function setOrigin(ll) {
  origin = ll; o0 = maplibregl.MercatorCoordinate.fromLngLat(ll); oScale = o0.meterInMercatorCoordinateUnits();
}
function toLocal([lon, lat]) {
  const m = maplibregl.MercatorCoordinate.fromLngLat([lon, lat]);
  return { e: (m.x - o0.x) / oScale, n: -(m.y - o0.y) / oScale };
}
function toLngLat(e, n) {
  return new maplibregl.MercatorCoordinate(o0.x + e * oScale, o0.y - n * oScale, 0).toLngLat().toArray();
}
/* A frame is a straight work line (or a lot's long axis): `a` metres along, `o` metres right. */
function makeFrame(p0, p1) {
  const L = Math.hypot(p1.e - p0.e, p1.n - p0.n), u = { e: (p1.e - p0.e) / L, n: (p1.n - p0.n) / L };
  const r = { e: u.n, n: -u.e };
  return { p0, u, r, L, at: (a, o = 0) => ({ e: p0.e + u.e * a + r.e * o, n: p0.n + u.n * a + r.n * o }), yaw: Math.atan2(u.n, u.e) };
}

/* ---------- ground: textured roads and work-zone strips ---------- */
function polyMeshes(fc, material, y) {
  const g = new THREE.Group();
  for (const f of fc.features) {
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
    for (const rings of polys) {
      const conv = r => r.map(ll => { const p = toLocal(ll); return new THREE.Vector2(p.e, p.n); });
      const outer = conv(rings[0]), holes = rings.slice(1).map(conv);
      if (THREE.ShapeUtils.isClockWise(outer)) outer.reverse();
      holes.forEach(h => { if (!THREE.ShapeUtils.isClockWise(h)) h.reverse(); });
      const tris = THREE.ShapeUtils.triangulateShape(outer, holes);
      const pts = outer.concat(...holes);
      const pos = new Float32Array(pts.length * 3), uv = new Float32Array(pts.length * 2);
      const tile = TEXINFO[material.map.name || 'asphalt-old']?.tileM || 2;
      pts.forEach((p, i) => { pos.set([p.x, y, -p.y], i * 3); uv.set([p.x / tile, p.y / tile], i * 2); });
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      geo.setIndex(tris.flat()); geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, material); mesh.receiveShadow = true; g.add(mesh);
    }
  }
  return g;
}
function clearGroup(g) { while (g.children.length) { const c = g.children.pop(); c.traverse(o => o.geometry?.dispose?.()); } }

/* A strip is a rectangle in a frame from a0 to a1 (a1 may follow a track) between o0 and o1. */
function stripMesh(st) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(12), 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(8), 2));
  geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0]), 3));
  geo.setIndex([0, 1, 2, 1, 3, 2]);      // counter-clockwise seen from above (o is to the right of a)
  const m = new THREE.Mesh(geo, st.material || surfaceMat(st.tex, { layer: st.layer || 1, opacity: st.opacity }));
  m.receiveShadow = true; m.frustumCulled = false;
  return m;
}
function updateStrip(st, t) {
  const a0 = valueAt(st.a0, t), a1 = valueAt(st.a1, t);
  const show = a1 - a0 > 0.05 && (st.from === undefined || t >= st.from) && (st.until === undefined || t < st.until);
  st.mesh.visible = show;
  if (!show) return;
  const f = st.frame, tile = TEXINFO[st.tex]?.tileM || 2, y = 0.03 + 0.02 * (st.layer || 1);
  const c = [[a0, st.o0], [a0, st.o1], [a1, st.o0], [a1, st.o1]];
  const pos = st.mesh.geometry.attributes.position, uv = st.mesh.geometry.attributes.uv;
  c.forEach(([a, o], i) => { const p = f.at(a, o); pos.setXYZ(i, p.e, y, -p.n); if (st.uvNorm) uv.setXY(i, (o - st.o0) / (st.o1 - st.o0), (a - a0) / (a1 - a0)); else uv.setXY(i, o / tile, a / tile); });
  pos.needsUpdate = uv.needsUpdate = true;
  st.mesh.geometry.computeBoundingSphere();
}

/* Coverage grid for roller passes: counts each drum pass over 0.5 m × 0.25 m cells. */
const COVER_COLORS = [[0, 0, 0, 0], [214, 64, 52, 150], [240, 140, 40, 160], [246, 205, 60, 165], [120, 196, 90, 170], [52, 160, 120, 180], [40, 120, 170, 185]];
function coverageLayer(cv) {
  const nx = Math.ceil((cv.o1 - cv.o0) / 0.25), ny = Math.ceil((cv.a1 - cv.a0) / 0.5);
  const data = new Uint8Array(nx * ny * 4);
  const dt = new THREE.DataTexture(data, nx, ny); dt.magFilter = THREE.NearestFilter; dt.needsUpdate = true;
  const st = { frame: cv.frame, a0: cv.a0, a1: cv.a1, o0: cv.o0, o1: cv.o1, layer: 4, tex: 'coverage', uvNorm: true, material: new THREE.MeshBasicMaterial({ map: dt, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -24 }) };
  st.mesh = stripMesh(st);
  Object.assign(cv, { nx, ny, data, dt, st });
  return st;
}
function updateCoverage(cv, t) {
  const show = cv.visible !== false && t >= (cv.from || 0);
  cv.st.mesh.visible = show; if (!show) return;
  const counts = new Uint8Array(cv.nx * cv.ny);
  for (const r of cv.rollers) {
    const act = r.actor, half = r.width / 2;
    const keys = act.keys;
    for (let i = 0; i + 1 < keys.length; i++) {
      const k0 = keys[i], k1 = keys[i + 1];
      if (k0.t >= t || Math.abs(k1.a - k0.a) < 0.5 || Math.abs(k1.o - k0.o) > 0.5) continue;
      const f = clamp((t - k0.t) / (k1.t - k0.t), 0, 1), aEnd = lerp(k0.a, k1.a, f);
      const lo = Math.min(k0.a, aEnd), hi = Math.max(k0.a, aEnd);
      const j0 = Math.max(0, Math.floor((lo - cv.a0) / 0.5)), j1 = Math.min(cv.ny - 1, Math.floor((hi - cv.a0) / 0.5));
      const i0 = Math.max(0, Math.floor((k0.o - half - cv.o0) / 0.25)), i1 = Math.min(cv.nx - 1, Math.floor((k0.o + half - cv.o0) / 0.25 - 1e-6));
      for (let j = j0; j <= j1; j++) for (let ii = i0; ii <= i1; ii++) counts[j * cv.nx + ii]++;
    }
  }
  for (let k = 0; k < counts.length; k++) cv.data.set(COVER_COLORS[Math.min(counts[k], COVER_COLORS.length - 1)], k * 4);
  cv.dt.needsUpdate = true;
  updateStrip(cv.st, t);
}

/* ---------- machines ---------- */
async function loadAsset(id) {
  return (gltfCache[id] ||= new Promise((res, rej) => loader.load(ASSET[id].file, g => {
    g.scene.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; if (o.material) { o.material.envMapIntensity = 0.9; } } });
    res(g.scene);
  }, undefined, rej)));
}
async function makeMachine(id) {
  const src = await loadAsset(id);
  const obj = src.clone(true);
  const a = ASSET[id];
  const joints = {};
  for (const j of a.joints) {
    const node = obj.getObjectByName('pivot_' + j.name);
    if (node) joints[j.name] = { ...j, node, rest: node.quaternion.clone(), axisV: new THREE.Vector3(...j.axis).normalize() };
  }
  // aimed pairs: a ram barrel points at its rod and back; a bucket link at its anchor
  for (const j of Object.values(joints)) {
    const tgt = joints[j.target];
    if (tgt && (j.kind === 'ramBarrel' || j.kind === 'ramRod' || j.kind === 'link')) {
      j.aim = tgt;
      j.restDir = new THREE.Vector3(...tgt.pivot).sub(new THREE.Vector3(...j.pivot)).normalize();
    }
  }
  obj.userData = { id, joints };
  return obj;
}
const _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _w = new THREE.Vector3(), _m = new THREE.Matrix4();
function poseMachine(obj, pose, rolled) {
  const J = obj.userData.joints;
  for (const j of Object.values(J)) {
    let ang = 0;
    if (j.kind === 'wheel' || j.kind === 'drum') ang = rolled / (j.radius || 0.5);
    else if (j.kind === 'slew') ang = pose.slew || 0;
    else if (j.kind === 'boom') ang = -(pose.boom || 0);           // axis (0,0,-1): negate so positive lifts
    else if (j.kind === 'stick') ang = -(pose.stick || 0);
    else if (j.kind === 'bucket') ang = -(pose.bucket || 0);
    else continue;
    j.node.quaternion.copy(j.rest).multiply(_q.setFromAxisAngle(j.axisV, ang));
  }
  obj.updateMatrixWorld(true);
  for (const j of Object.values(J)) {
    if (!j.aim) continue;
    // direction to the target pivot, expressed in this pivot's parent space
    j.node.quaternion.copy(j.rest); j.node.updateMatrixWorld(true);
    j.aim.node.getWorldPosition(_w); j.node.getWorldPosition(_v);
    _m.copy(j.node.parent.matrixWorld).invert();
    const a = _w.clone().applyMatrix4(_m), b = _v.clone().applyMatrix4(_m);
    const dir = a.sub(b).normalize();
    const restDir = j.restDir.clone().applyQuaternion(j.rest);
    j.node.quaternion.premultiply(_q.setFromUnitVectors(restDir, dir));
    j.node.updateMatrixWorld(true);
  }
}

/* ---------- tracks (pure functions of time) ---------- */
function valueAt(v, t) {
  if (typeof v === 'number') return v;
  if (typeof v === 'function') return v(t);
  const k = v; if (t <= k[0].t) return k[0].v; if (t >= k[k.length - 1].t) return k[k.length - 1].v;
  for (let i = 0; i + 1 < k.length; i++) if (t < k[i + 1].t) return lerp(k[i].v, k[i + 1].v, (t - k[i].t) / (k[i + 1].t - k[i].t));
}
function prepareActor(act) {
  // Keys: {t, a, o, [y], [yaw], [rev]}. `rev` on a key means the machine reverses to reach it;
  // `yaw` (radians, in-frame, + turns left) fixes the heading from that key on.
  const K = act.keys;
  K.sort((x, y) => x.t - y.t);
  let dist = 0, heading = act.yaw ?? 0;
  for (let i = 0; i < K.length; i++) {
    const p = K[i], k = K[i + 1];
    p.dist0 = dist;
    if (p.yaw !== undefined) heading = p.yaw;
    else if (k) {
      const d = Math.hypot(k.a - p.a, k.o - p.o);
      if (d > 0.01 && k.yaw === undefined) { const fwd = Math.atan2(-(k.o - p.o), k.a - p.a); heading = k.rev ? fwd + Math.PI : fwd; }
    }
    p.segYaw = heading;
    if (k) dist += (k.rev ? -1 : 1) * Math.hypot(k.a - p.a, k.o - p.o);
  }
}
function actorState(act, t) {
  const K = act.keys;
  if (t <= K[0].t) return { y: K[0].y || 0, a: K[0].a, o: K[0].o, yaw: K[0].segYaw ?? 0, rolled: 0 };
  for (let i = 0; i + 1 < K.length; i++) {
    const k0 = K[i], k1 = K[i + 1];
    if (t < k1.t) {
      const f = act.ease === false || k1.lin ? (t - k0.t) / (k1.t - k0.t) : smoothMove((t - k0.t) / (k1.t - k0.t));   // `lin` keys: constant speed (sampled tracks)
      const d = Math.hypot(k1.a - k0.a, k1.o - k0.o);
      // turn smoothly into the new heading over the first metres of a segment
      const prevYaw = i > 0 ? K[i - 1].segYaw : k0.segYaw;
      const turn = clamp(f * Math.max(1, d) / 3, 0, 1);
      return { y: lerp(k0.y || 0, k1.y || 0, f), a: lerp(k0.a, k1.a, f), o: lerp(k0.o, k1.o, f), yaw: lerpAngle(prevYaw, k0.segYaw, smooth(turn)), rolled: k0.dist0 + (k1.dist0 - k0.dist0) * f };
    }
  }
  return { y: K[K.length - 1].y || 0, a: K[K.length - 1].a, o: K[K.length - 1].o, yaw: K[K.length - 1].segYaw, rolled: K[K.length - 1].dist0 };
}
const smoothMove = f => f < 0.08 ? (f * f) / 0.16 : f > 0.92 ? 1 - ((1 - f) * (1 - f)) / 0.16 : f;  // short accel/decel ramps
function lerpAngle(a, b, f) { let d = ((b - a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; return a + d * f; }
function poseAt(act, t) {
  const P = act.poses; if (!P || !P.length) return {};
  if (t <= P[0].t) return P[0];
  for (let i = 0; i + 1 < P.length; i++) if (t < P[i + 1].t) {
    const f = smooth((t - P[i].t) / (P[i + 1].t - P[i].t)), o = {};
    for (const k of ['slew', 'boom', 'stick', 'bucket']) o[k] = lerp(P[i][k] || 0, P[i + 1][k] || 0, f);
    return o;
  }
  return P[P.length - 1];
}
function placeActor(act, t) {
  const st = actorState(act, t), f = act.frame, p = f.at(st.a, st.o);
  const yaw = f.yaw + st.yaw;     // frame heading plus in-frame turn (right turns are negative)
  act.obj.position.set(p.e, (act.lift || 0) + st.y, -p.n);
  act.obj.rotation.set(0, yaw, 0);
  const visible = (act.from === undefined || t >= act.from) && (act.until === undefined || t < act.until);
  act.obj.visible = visible;
  if (visible) poseMachine(act.obj, poseAt(act, t), st.rolled);
  act.pos = p;
}

/* ---------- scenarios ---------- */
const SCN = buildScenarios(KNOW);
async function openScenario(scn) {
  S.playing = false; updatePlay();
  $('#loading').classList.remove('off');
  const area = await loadArea(scn.area);
  if (S.area !== area) {
    S.area = area; setOrigin(area.center); setMapArea(area);
    clearGroup(groundGroup);
    groundGroup.add(polyMeshes({ type: 'FeatureCollection', features: area.layers.roads.features.filter(f => f.properties.kind !== 'path') }, Object.assign(surfaceMat('asphalt-old', { layer: 0 }), {}), 0.02));
    groundGroup.add(polyMeshes({ type: 'FeatureCollection', features: area.layers.roads.features.filter(f => f.properties.kind === 'path') }, surfaceMat('concrete', { layer: 0 }), 0.02));
  }
  // the frame: a straight work line, or a lot's longest edge through its centroid
  let frame;
  if (area.workline) {
    // a 180 m chord of the mapped road, starting 70 m before the point nearest the area centre:
    // the road may run past the mapped area and may bend, but the work zone is short and central
    const c = area.workline.coordinates.map(toLocal), cum = [0];
    for (let i = 1; i < c.length; i++) cum.push(cum[i - 1] + Math.hypot(c[i].e - c[i - 1].e, c[i].n - c[i - 1].n));
    let sC = 0, best = Infinity;
    for (let i = 0; i + 1 < c.length; i++) {
      const dx = c[i + 1].e - c[i].e, dy = c[i + 1].n - c[i].n, len2 = dx * dx + dy * dy || 1;
      const f = clamp(-(c[i].e * dx + c[i].n * dy) / len2, 0, 1), px = c[i].e + dx * f, py = c[i].n + dy * f, d = Math.hypot(px, py);
      if (d < best) { best = d; sC = cum[i] + f * Math.sqrt(len2); }
    }
    const along = s => { s = clamp(s, 0, cum[cum.length - 1]); let i = 0; while (i + 2 < c.length && cum[i + 1] < s) i++; const f = (s - cum[i]) / ((cum[i + 1] - cum[i]) || 1); return { e: lerp(c[i].e, c[i + 1].e, f), n: lerp(c[i].n, c[i + 1].n, f) }; };
    frame = makeFrame(along(sC - 70), along(sC + 110));
    frame.width = area.workline.widthM; frame.road = area.workline.road;
  } else {
    const ring = area.lot.coordinates.map(toLocal);
    let best = 0, A, B; for (let i = 0; i + 1 < ring.length; i++) { const d = Math.hypot(ring[i + 1].e - ring[i].e, ring[i + 1].n - ring[i].n); if (d > best) { best = d; A = ring[i]; B = ring[i + 1]; } }
    const cx = ring.reduce((s, p) => s + p.e, 0) / ring.length, cy = ring.reduce((s, p) => s + p.n, 0) / ring.length;
    const u = { e: (B.e - A.e) / best, n: (B.n - A.n) / best };
    frame = makeFrame({ e: cx, n: cy }, { e: cx + u.e, n: cy + u.n });
    frame.lot = ring; frame.width = best;
  }
  // tear down the previous scenario
  clearGroup(stripGroup); for (const a of S.actors) actorGroup.remove(a.obj);
  S.actors = []; S.strips = []; S.cover = [];
  const plan = scn.build(frame);
  S.scenario = Object.assign(scn, { plan, frame });
  for (const st of plan.strips || []) { st.frame = frame; st.mesh = stripMesh(st); stripGroup.add(st.mesh); S.strips.push(st); }
  for (const a of plan.actors) { a.frame = frame; a.obj = await makeMachine(a.asset); prepareActor(a); actorGroup.add(a.obj); S.actors.push(a); }
  for (const cv of plan.coverage || []) { cv.frame = frame; cv.rollers = cv.rollers.map(r => ({ actor: S.actors.find(a => a.id === r.id), width: r.width })); stripGroup.add(coverageLayer(cv).mesh); S.cover.push(cv); }
  setEnv(plan.env || 'day');
  S.duration = plan.duration; S.t = 0;
  S.follow = S.actors.find(a => a.id === plan.follow) || S.actors[0];
  $('#transport').hidden = false;
  $('#legend').hidden = !(plan.coverage || []).some(c => c.visible !== false);
  $('#legend').innerHTML = 'Roller coverage, passes:' + COVER_COLORS.slice(1).map((c, i) => `<i style="background:rgba(${c.slice(0, 3)},.9)"></i>${i + 1 === COVER_COLORS.length - 1 ? (i + 1) + '+' : i + 1}`).join('');
  update(0); setView(plan.view || 'overview', true);
  renderDetail(scn);
  $('#loading').classList.add('off');
}
function update(t) {
  S.t = clamp(t, 0, S.duration || 0);
  for (const a of S.actors) placeActor(a, S.t);
  for (const st of S.strips) updateStrip(st, S.t);
  for (const cv of S.cover || []) updateCoverage(cv, S.t);
  const plan = S.scenario?.plan;
  if (plan) {
    const steps = plan.steps; let cur = -1;
    steps.forEach((s, i) => { if (S.t >= s.t) cur = i; });
    if (cur !== S.step) {
      S.step = cur;
      document.querySelectorAll('.steps li').forEach((li, i) => { li.classList.toggle('now', i === cur); li.classList.toggle('done', i < cur); });
      $('#hud').innerHTML = cur >= 0 ? `<b>${steps[cur].title}</b><br>${steps[cur].hud || ''}` : '';
      if (cur >= 0) document.querySelectorAll('.steps li')[cur]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      if (cur >= 0 && steps[cur].focus && S.playing && (S.view === 'overview' || S.view === 'top')) {
        const fp = S.scenario.frame.at(...steps[cur].focus); map.easeTo({ center: toLngLat(fp.e, fp.n), duration: 1600, ...(steps[cur].camera || {}) });
      }
    }
    $('#scrub').value = Math.round(1000 * S.t / S.duration); $('#clock').textContent = fmt(S.t);
  }
  if (S.view === 'follow' && S.follow?.pos) map.jumpTo({ center: toLngLat(S.follow.pos.e, S.follow.pos.n) });
  map.triggerRepaint();
}

function setEnv(env) {
  const night = env === 'night';
  sun.intensity = night ? 0.2 : 1.55; sun.color.set(night ? 0x9fb4ff : 0xfff1dc);
  scene.environmentIntensity = night ? 0.2 : 0.45;
  scene.children.filter(c => c.isHemisphereLight).forEach(h => h.intensity = night ? 0.18 : 0.55);
  for (const a of S.actors) if (a.light && night) { const L = new THREE.PointLight(0xffe2b0, 90, 40, 1.2); L.position.set(0, 5, 0); a.obj.add(L); }
  map.setPaintProperty('bg', 'background-color', night ? '#2a2f38' : '#d9d5cc');
  if (map.getLayer('a-water')) map.setPaintProperty('a-water', 'fill-color', night ? '#1f3242' : '#8fb9d6');
  if (map.getLayer('a-roads')) map.setPaintProperty('a-roads', 'fill-color', night ? '#232323' : ['match', ['get', 'kind'], 'path', '#b9b4aa', 'major', '#4b4b49', '#5a5a57']);
  if (map.getLayer('a-buildings')) map.setPaintProperty('a-buildings', 'fill-extrusion-color', night ? '#3a3d44' : ['interpolate', ['linear'], ['get', 'h'], 0, '#e7e1d8', 15, '#d9d2c7', 40, '#c9c2b8']);
  map.setSky(night ? { 'sky-color': '#0b1630', 'horizon-color': '#26324a', 'fog-color': '#1d2433', 'sky-horizon-blend': 0.6, 'horizon-fog-blend': 0.6, 'fog-ground-blend': 0.9 }
                   : { 'sky-color': '#9cc3e6', 'horizon-color': '#e6edf2', 'fog-color': '#e9e6df', 'sky-horizon-blend': 0.6, 'horizon-fog-blend': 0.6, 'fog-ground-blend': 0.85 });
  for (const id of ['a-landuse', 'a-landcover', 'a-roads']) if (map.getLayer(id)) map.setPaintProperty(id, 'fill-opacity', night ? 0.45 : 0.9);
  if (map.getLayer('a-buildings')) map.setPaintProperty('a-buildings', 'fill-extrusion-opacity', night ? 0.5 : 0.94);
}

/* ---------- camera ---------- */
function setView(v, instant) {
  S.view = v; document.querySelectorAll('#views button').forEach(b => b.classList.toggle('on', b.dataset.view === v));
  const f = S.scenario?.frame; if (!f) return;
  const plan = S.scenario.plan, focus = plan.focus || [f.L ? Math.min(f.L / 2, 60) : 0, 0];
  const p = f.at(...focus), bearingAlong = 90 - f.yaw * 180 / Math.PI;
  const opts = {
    overview: { zoom: 19.2, pitch: 60, bearing: bearingAlong - 35 },
    follow: { zoom: 20.2, pitch: 66, bearing: bearingAlong - 25 },
    low: { zoom: 20.8, pitch: 78, bearing: bearingAlong - 60 },
    top: { zoom: 19.3, pitch: 0, bearing: bearingAlong - 90 }
  }[v];
  const center = v === 'follow' && S.follow?.pos ? toLngLat(S.follow.pos.e, S.follow.pos.n) : toLngLat(p.e, p.n);
  (instant ? map.jumpTo : map.easeTo).call(map, { center, ...opts, ...(plan.camera?.[v] || {}), duration: 1200 });
}
document.querySelectorAll('#views button').forEach(b => b.onclick = () => setView(b.dataset.view));

/* ---------- playback ---------- */
let last = performance.now();
function tick(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (S.playing && S.scenario) {
    let t = S.t + dt * S.speed;
    if (t >= S.duration) { t = S.duration; S.playing = false; updatePlay(); }
    update(t);
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
function updatePlay() { $('#play').textContent = S.playing ? '❚❚' : '▶'; $('#play').setAttribute('aria-label', S.playing ? 'Pause' : 'Play'); }
$('#play').onclick = () => { if (S.t >= S.duration) update(0); S.playing = !S.playing; updatePlay(); };
$('#restart').onclick = () => { update(0); };
$('#scrub').oninput = e => update(e.target.value / 1000 * S.duration);
$('#speed').onchange = e => S.speed = +e.target.value;
addEventListener('keydown', e => { if (e.target.matches('input,select,textarea')) return; if (e.code === 'Space') { e.preventDefault(); $('#play').click(); } });

/* ---------- panel: scenarios ---------- */
const comp = code => KNOW.competencies[code];
function chip(code, cls = '') {
  return el('button', { class: 'chip ' + cls, title: comp(code)?.name, onclick: () => showCard(code) }, code);
}
function showCard(code) {
  const c = comp(code), d = $('#card');
  d.innerHTML = '';
  d.append(
    el('p', { class: 'eyebrow' }, `Line ${c.line} · ${c.lineName}`),
    el('h3', {}, `${code} · ${c.name}`),
    ...c.sections.slice(0, 5).map(s => el('p', {}, el('b', {}, s.heading + '. '), s.lead)),
    c.worked ? el('div', { class: 'qa' }, el('p', {}, el('b', {}, 'Worked example · ' + c.worked.title)), ...c.worked.text.map(t => el('p', {}, t))) : null,
    ...(c.practice || []).map(p => el('div', { class: 'qa' }, el('p', {}, p.question), el('details', {}, el('summary', {}, 'Answer guidance'), el('p', {}, p.answer)))),
    el('p', {}, el('a', { href: '../' + c.chapter, target: '_blank' }, 'Open the chapter'), c.answers ? ' · ' : '', c.answers ? el('a', { href: '../' + c.answers, target: '_blank' }, 'Teaching and answers') : ''),
    el('form', { method: 'dialog' }, el('button', { class: 'pill' }, 'Close'))
  );
  d.showModal();
}
function renderList() {
  const box = $('#tab-scenarios'); box.innerHTML = '';
  box.append(el('p', {}, 'Choose a scenario. Each one runs on a real Metro Vancouver road or construction lot and is mapped to the SkilledTradesBC competencies it shows.'));
  const groups = {};
  for (const s of SCN) (groups[s.group] ||= []).push(s);
  for (const [g, list] of Object.entries(groups)) {
    box.append(el('p', { class: 'line' }, g));
    for (const s of list) box.append(el('button', { class: 'scn' + (S.scenario === s ? ' on' : ''), onclick: () => openScenario(s) },
      el('b', {}, s.title), el('span', {}, AREAS.areas.find(a => a.id === s.area).title + ' · ' + s.codes.join(' '))));
  }
}
function renderDetail(s) {
  const box = $('#tab-scenarios'); box.innerHTML = '';
  const plan = s.plan;
  box.append(
    el('button', { class: 'back', onclick: () => { renderList(); } }, '← All scenarios'),
    el('div', { class: 'detail' },
      el('h2', {}, s.title),
      el('p', { class: 'where' }, AREAS.areas.find(a => a.id === s.area).title + (S.scenario.frame.road ? ` · work line ${Math.round(S.scenario.frame.L)} m, mapped width ${S.scenario.frame.width} m` : '')),
      el('p', {}, s.summary),
      el('div', { class: 'chips' }, s.codes.map(c => chip(c, 'k'))),
      el('ol', { class: 'steps' }, plan.steps.map(st => el('li', { onclick: () => update(st.t + 0.01) },
        el('b', {}, st.title),
        st.cite ? el('q', {}, quote(st.cite)) : (st.text ? el('q', {}, st.text) : null),
        st.cite ? el('cite', {}, `${st.cite.code} · ${comp(st.cite.code).name}`) : null))),
      plan.checks?.length ? el('p', { class: 'line' }, 'Check your understanding') : null,
      ...(plan.checks || []).map(ref => { const p = findPractice(ref); return p ? el('div', { class: 'qa' }, el('p', {}, p.question), el('details', {}, el('summary', {}, 'Answer guidance'), el('p', {}, p.answer)), el('p', { class: 'src' }, `${ref.code} · ${comp(ref.code).name} · ACCESS asphalt textbook`)) : null; })
    ));
  S.step = undefined; update(S.t);
}
function quote(cite) {
  const c = comp(cite.code), q = cite.section.toLowerCase();
  const s = c.sections.find(x => x.heading.toLowerCase() === q) || c.sections.find(x => x.heading.toLowerCase().includes(q)) || c.sections[0];
  return s ? s.lead : c.name;
}
function findPractice(ref) { return (comp(ref.code)?.practice || [])[ref.n ?? 0]; }

/* ---------- panel: outline coverage ---------- */
function renderCoverage() {
  const box = $('#tab-coverage'); box.innerHTML = '';
  box.append(el('p', {}, `${KNOW.name}: ${KNOW.program}. Each competency links to its ACCESS chapter; scenarios that show it are listed beside it.`));
  for (const line of KNOW.lines) {
    box.append(el('p', { class: 'line' }, `${line.id} · ${line.name}`));
    const tb = el('table', { class: 'cov' });
    for (const code of line.codes) {
      const shows = SCN.filter(s => s.codes.includes(code));
      tb.append(el('tr', {}, el('td', {}, chip(code)), el('td', {}, comp(code).name, el('br'),
        shows.length ? shows.map((s, i) => [i ? ' · ' : '', el('a', { href: '#', onclick: e => { e.preventDefault(); selectTab('scenarios'); openScenario(s); } }, s.title)]) : el('span', { style: 'color:var(--muted)' }, 'Chapter only'))));
    }
    box.append(tb);
  }
}

/* ---------- panel: sandbox (free placement) ---------- */
let sbFrame;
async function openSandbox(areaId) {
  S.playing = false; updatePlay(); $('#transport').hidden = true; $('#legend').hidden = true; $('#hud').innerHTML = '';
  const area = await loadArea(areaId);
  S.area = area; setOrigin(area.center); setMapArea(area); setEnv('day');
  clearGroup(groundGroup); clearGroup(stripGroup); for (const a of S.actors) actorGroup.remove(a.obj); S.actors = []; S.cover = []; S.strips = [];
  S.scenario = null;
  groundGroup.add(polyMeshes({ type: 'FeatureCollection', features: area.layers.roads.features.filter(f => f.properties.kind !== 'path') }, surfaceMat('asphalt-old', { layer: 0 }), 0.02));
  sbFrame = makeFrame({ e: 0, n: 0 }, { e: 1, n: 0 });
  for (const it of S.sandbox) actorGroup.remove(it.obj);
  S.sandbox = []; S.selected = null;
  const saved = JSON.parse(localStorage.getItem('ws3d-sandbox-' + areaId) || '[]');
  for (const s of saved) await addSandbox(s.id, s.e, s.n, s.yaw, s.pose);
  map.flyTo({ center: area.center, zoom: 18, pitch: 60, bearing: -20 });
  renderSandbox();
}
async function addSandbox(id, e, n, yaw = 0, pose = {}) {
  const obj = await makeMachine(id);
  const it = { id, e, n, yaw, pose: { ...pose }, rolled: 0, obj };
  obj.position.set(e, 0, -n); obj.rotation.y = yaw; poseMachine(obj, it.pose, 0);
  actorGroup.add(obj); S.sandbox.push(it); map.triggerRepaint();
  return it;
}
function saveSandbox() { localStorage.setItem('ws3d-sandbox-' + S.area.id, JSON.stringify(S.sandbox.map(({ id, e, n, yaw, pose }) => ({ id, e, n, yaw, pose })))); }
function renderSandbox() {
  const box = $('#tab-sandbox'); box.innerHTML = '';
  const sel = el('select', { class: 'field', onchange: e => openSandbox(e.target.value) }, AREAS.areas.map(a => el('option', { value: a.id }, a.title)));
  sel.value = S.area?.id || AREAS.areas[0].id;
  box.append(el('p', {}, 'Pick a machine, then click the map to place it. Click a placed machine to select it; then click the map again to drive it there.'), el('div', { class: 'row' }, 'Area ', sel));
  for (const [g, name] of Object.entries(CAT.groups)) {
    box.append(el('p', { class: 'line' }, name));
    box.append(el('div', { class: 'palette' }, CAT.assets.filter(a => a.group === g).map(a => el('button', { class: S.placing === a.id ? 'on' : '', onclick: () => { S.placing = S.placing === a.id ? null : a.id; S.selected = null; renderSandbox(); } }, a.label))));
  }
  const it = S.selected;
  if (it) {
    const a = ASSET[it.id];
    box.append(el('p', { class: 'line' }, 'Selected · ' + a.label),
      el('div', { class: 'row' },
        el('button', { class: 'ghost', onclick: () => { it.yaw += Math.PI / 12; it.obj.rotation.y = it.yaw; saveSandbox(); map.triggerRepaint(); } }, '⟲ 15°'),
        el('button', { class: 'ghost', onclick: () => { it.yaw -= Math.PI / 12; it.obj.rotation.y = it.yaw; saveSandbox(); map.triggerRepaint(); } }, '⟳ 15°'),
        el('button', { class: 'ghost', onclick: () => { actorGroup.remove(it.obj); S.sandbox.splice(S.sandbox.indexOf(it), 1); S.selected = null; saveSandbox(); renderSandbox(); map.triggerRepaint(); } }, 'Remove'),
        el('button', { class: 'ghost', onclick: () => { S.selected = null; renderSandbox(); } }, 'Deselect')));
    const kinds = new Set(a.joints.map(j => j.kind));
    for (const [k, lo, hi] of [['slew', -3.14, 3.14], ['boom', -0.6, 0.9], ['stick', -0.8, 1.2], ['bucket', -1.2, 1.6]]) {
      if (!kinds.has(k)) continue;
      box.append(el('label', { class: 'slider' }, k[0].toUpperCase() + k.slice(1), el('input', { type: 'range', min: lo, max: hi, step: 0.01, value: it.pose[k] || 0, oninput: e => { it.pose[k] = +e.target.value; poseMachine(it.obj, it.pose, it.rolled); saveSandbox(); map.triggerRepaint(); } })));
    }
  }
  box.append(el('div', { class: 'row' },
    el('button', { class: 'ghost', onclick: () => { for (const x of S.sandbox) actorGroup.remove(x.obj); S.sandbox = []; S.selected = null; saveSandbox(); renderSandbox(); map.triggerRepaint(); } }, 'Clear area'),
    el('button', { class: 'ghost', onclick: () => { const b = new Blob([JSON.stringify({ area: S.area.id, items: S.sandbox.map(({ id, e, n, yaw, pose }) => ({ id, e, n, yaw, pose })) }, null, 1)], { type: 'application/json' }); const u = URL.createObjectURL(b); el('a', { href: u, download: `work-site-${S.area.id}.json` }).click(); } }, 'Download layout')));
}
let drive = null;
map.on('click', async e => {
  if (S.mode !== 'sandbox' || !S.area) return;
  const p = toLocal(e.lngLat.toArray());
  if (S.placing) { const it = await addSandbox(S.placing, p.e, p.n, 0); S.selected = it; S.placing = null; saveSandbox(); renderSandbox(); return; }
  // select the nearest machine within its own half-length, else drive the selected one there
  let best = null, bd = 1e9;
  for (const it of S.sandbox) { const d = Math.hypot(it.e - p.e, it.n - p.n), r = Math.max(1.2, ASSET[it.id].size[0] / 2); if (d < r && d < bd) { best = it; bd = d; } }
  if (best) { S.selected = best; renderSandbox(); return; }
  if (S.selected) {
    const it = S.selected, d = Math.hypot(p.e - it.e, p.n - it.n), yaw = Math.atan2(p.n - it.n, p.e - it.e);
    drive = { it, e0: it.e, n0: it.n, e1: p.e, n1: p.n, y0: it.yaw, y1: yaw, d, t: 0, dur: Math.max(1.5, d / 4) };
  }
});
(function driveLoop() {
  if (drive) {
    drive.t += 1 / 60; const f = clamp(drive.t / drive.dur, 0, 1), it = drive.it;
    const ft = clamp(f * 4, 0, 1);
    it.yaw = lerpAngle(drive.y0, drive.y1, smooth(ft));
    const fm = smoothMove(f);
    it.e = lerp(drive.e0, drive.e1, fm); it.n = lerp(drive.n0, drive.n1, fm); it.rolled = (it.rolled0 ??= 0) + drive.d * fm;
    it.obj.position.set(it.e, 0, -it.n); it.obj.rotation.y = it.yaw; poseMachine(it.obj, it.pose, it.rolled);
    map.triggerRepaint();
    if (f >= 1) { it.rolled0 = it.rolled; drive = null; saveSandbox(); }
  }
  requestAnimationFrame(driveLoop);
})();

/* ---------- tabs ---------- */
function selectTab(name) {
  S.mode = name;
  document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === name));
  for (const n of ['scenarios', 'sandbox', 'coverage']) $('#tab-' + n).hidden = n !== name;
  $('#views').hidden = name === 'sandbox';
  if (name === 'sandbox') { for (const a of S.actors) actorGroup.remove(a.obj); openSandbox(S.area?.id || AREAS.areas[0].id); }
  if (name === 'coverage') renderCoverage();
  if (name === 'scenarios') { for (const it of S.sandbox) actorGroup.remove(it.obj); S.sandbox = []; if (S.scenario) openScenario(S.scenario); else renderList(); }
}
document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => selectTab(b.dataset.tab));

renderList();
const first = new URLSearchParams(location.search).get('scenario');
await openScenario(SCN.find(s => s.id === first) || SCN[0]);
if (new URLSearchParams(location.search).has('t')) update(+new URLSearchParams(location.search).get('t'));
window.__ws3d = { S, update, setView, map, openScenario, SCN };
document.title = document.title;   // ready
document.body.dataset.ready = '1';
