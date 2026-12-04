'use strict';
/* Welder Foundation Intake 143 math, Unit 9: welding symbols. Loaded by build-math-units.cjs, which passes its helpers in:
   every key sequence given to calc() is played on the TI-30Xa engine and must show the answer the text gives.
   Symbol conventions follow AWS A2.4:2020 as summarized in the sources listed at the bottom of the page. */
module.exports = function (h) {
  const { calc, steps, tab, practice, r, D, OUTLINE, fig, num, sel } = h;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const txt = (k, label, v) => '<label>' + esc(label) + ' <input type="text" data-k="' + k + '" value="' + esc(v) + '" size="6"></label>';
  const yn = (k, label, v) => sel(k, label, [['0', 'No'], ['1', 'Yes']], v);
  const outline = c => ['SkilledTradesBC Welder Foundation Program Outline, April 2020', OUTLINE, 'competency ' + c];

  /* intermittent segments: one at each end, the rest at the pitch from the start (HSM University, WLD-220 lesson 6) */
  const segs = (L, l, p) => { const n = Math.floor((L - l) / p) + 1; return (n - 1) * p + l < L ? n + 1 : n; };
  const v60 = 3 * 12 + 10 * 10 * Math.tan(30 * D);
  const plugG = Math.PI * 10 * 10 * 10 * 0.00785;

  const symInputs = sel('type', 'Weld', [['fillet', 'Fillet'], ['square', 'Square groove'], ['V', 'V-groove'], ['bevel', 'Bevel groove'], ['U', 'U-groove'], ['J', 'J-groove'],
    ['flareV', 'Flare-V groove'], ['flareBevel', 'Flare-bevel groove'], ['plug', 'Plug or slot'], ['spot', 'Spot or projection'], ['seam', 'Seam'], ['stud', 'Stud'], ['surf', 'Surfacing']], 'fillet') +
    sel('side', 'Side', [['arrow', 'Arrow side (below)'], ['other', 'Other side (above)'], ['both', 'Both sides']], 'both') +
    txt('S', 'Size', '1/4') + txt('E', 'Groove weld size', '') + txt('R', 'Root opening', '') + txt('A', 'Groove angle', '') +
    txt('L', 'Length', '2') + txt('P', 'Pitch', '6') + txt('N', 'Number of welds', '') +
    yn('stag', 'Staggered', '0') + yn('around', 'All around', '0') + yn('field', 'Field weld', '0') + yn('melt', 'Melt-through', '0') +
    sel('cont', 'Contour', [['none', 'None'], ['flat', 'Flat or flush'], ['convex', 'Convex'], ['concave', 'Concave']], 'none') +
    sel('fin', 'Finish', [['', 'None'], ['C', 'C chip'], ['G', 'G grind'], ['H', 'H hammer'], ['M', 'M machine'], ['R', 'R roll'], ['P', 'P planish'], ['U', 'U unspecified']], '') +
    txt('tail', 'Tail', '');

  const u9 = {
    file: 'unit-09-welding-symbols.html', n: 9, title: 'Welding symbols',
    goal: 'Read every part of a welding symbol, and turn its numbers into weld sizes, weld lengths, segment counts and the weld metal a joint needs.',
    refs: 'Outline competency I1: identify standard and supplementary welding symbols; the dimensioning of fillet and groove welds (size, length, intermittent welds, groove depth, effective throat, root opening, groove angle); plug, slot, spot and seam welds; bolted connections and thread designations.',
    sections: [
      ['parts', 'The parts of a welding symbol',
        '<p>A welding symbol tells you what weld to make, where, how big and how long. It is built on a <strong>reference line</strong>, which is always drawn horizontal. The <strong>arrow</strong> points at the joint. The <strong>tail</strong> is optional: it holds the process, the WPS number or a note.</p>' +
        tab(['Where the weld symbol sits', 'Which side gets the weld'], [['Below the reference line', 'Arrow side: the side the arrow touches'], ['Above the reference line', 'Other side: the side away from the arrow'], ['On both sides of the line', 'Both sides'], ['Centred on the line (spot, seam)', 'No side: it goes through the joint']]) +
        '<p>It does not matter which end of the line the arrow leaves from, or which way it bends: below the line is always the arrow side. Fillet, bevel, J and flare-bevel symbols always keep their straight (perpendicular) leg on the left. On bevel and J grooves a broken (jogged) arrow points to the member that gets the preparation.</p>' +
        '<p>When there are several reference lines, the line nearest the arrow is the first operation, the next line out is the second.</p>' +
        '<h3>Build a symbol</h3><p>Pick a weld and fill in the boxes. The drawing follows, and the line under it reads the symbol out in words.</p>' +
        fig('wsym', 'A welding symbol drawn from your choices, read out in words underneath.', symInputs)],
      ['chart', 'Every weld symbol and supplementary symbol',
        fig('wschart', 'The weld symbols and supplementary symbols, drawn on the arrow side of a reference line. Melt-through, consumable insert and backing go on the side opposite a groove weld.', '') +
        tab(['Weld symbol', 'What it is', 'Its numbers'], [
          ['Fillet', 'A triangular weld in the corner of a T, lap or corner joint.', 'Leg size left; length and pitch right.'],
          ['Square, V, bevel, U and J groove', 'Butt and T joints, with square, V, single-bevel, U or J edge preparation.', 'Depth of preparation and (weld size) left; root opening inside; groove angle beyond the open end.'],
          ['Flare-V and flare-bevel groove', 'The groove between two rounded surfaces, or a rounded surface and a flat one (tube, bar, formed edge).', 'Weld size left; length and pitch right.'],
          ['Scarf', 'A sloped joint used for brazing (two slanted parallel lines).', 'Given on the drawing or in the tail.'],
          ['Plug or slot', 'A weld that fills a round hole (plug) or long hole (slot) in one member. The arrow side is the member with the hole.', 'Hole diameter (Ø) or slot width left; depth of fill inside; countersink angle beyond; pitch right; number in brackets.'],
          ['Spot or projection', 'Separate welds between lapped sheets, usually resistance welded.', 'Spot diameter left; pitch right; number of welds in brackets; process in the tail.'],
          ['Seam', 'A continuous line of overlapping spot welds between sheets.', 'Width left; length (and pitch) right.'],
          ['Stud', 'A stud welded to the surface. Arrow side only.', 'Stud diameter left; pitch right; number in brackets.'],
          ['Back or backing', 'A bead on the root side of a groove weld: a back weld goes in after the groove weld, a backing weld before. The tail or a second reference line says which.', 'Drawn opposite the groove weld; reinforcement height may be given.'],
          ['Surfacing', 'Weld metal laid on a surface: build-up, hardfacing, cladding. Arrow side only.', 'Minimum height of the deposit left; the area is shown on the drawing.'],
          ['Edge', 'A weld along the edges of two or more members laid together (flanged joints).', 'Size (depth) left; length right.']]) +
        tab(['Supplementary symbol', 'Meaning'], [['Weld all around: a circle at the bend of the arrow', 'Carry the weld all the way around the joint, such as a tube on a plate.'], ['Field weld: a flag at the bend of the arrow', 'Make this weld on site or at final assembly, not in the shop.'],
          ['Melt-through: a filled half circle opposite the groove', 'Full penetration from one side, with root reinforcement showing on the back.'], ['Consumable insert: a square opposite the groove', 'A pre-placed insert at the root, fused into the weld.'],
          ['Backing: a rectangle opposite the groove (R inside = remove it after welding)', 'A backing bar or strip behind the root.'], ['Spacer: a rectangle breaking the reference line', 'A spacer strip in the root of a double-sided groove.'],
          ['Contour: a straight line, or an arc that bows out (convex) or in (concave)', 'Finish the weld face flat (fillet) or flush (other welds), convex or concave.'],
          ['Finish letter over the contour', 'C chip, G grind, H hammer, M machine, R roll, P planish, U unspecified.']])],
      ['dims', 'Where the numbers go, and what they mean',
        tab(['Number', 'Where', 'Example'], [['Size', 'Left of the weld symbol, same side of the line', '1/4 fillet leg; 3/4 (5/8) groove: depth of preparation 3/4, groove weld size 5/8'],
          ['Length', 'Right of the weld symbol', '6 = a weld 6″ long; no length = the full length of the joint'], ['Pitch', 'After the length, with a dash', '2-6 = 2″ welds on 6″ centres'],
          ['Root opening', 'Inside the groove symbol', '1/8 gap between the parts'], ['Groove angle', 'Beyond the open end of the groove symbol', '60° included angle on a V'],
          ['Number of welds', 'In brackets by a spot, plug or stud symbol', '(6) = six welds'], ['Process, WPS, notes', 'In the tail', 'GMAW, a WPS number, a note']]) +
        '<p>Sizes on Canadian shop drawings may be in inches or millimetres: read the title block or the general notes. A fillet with no size takes the size in the general notes.</p>' +
        '<h3>Weld length from a symbol</h3>' +
        steps([['A 1/4″ fillet, weld all around a 4″ × 4″ tube', 'All around means the whole perimeter: 4 × 4 = <strong>16″ of weld</strong>', '4 × 4 =', 16],
          ['The same tube, in millimetres', '16 × 25.4 = <strong>406.4 mm</strong>', '16 × 25.4 =', 406.4],
          ['A 6 mm fillet on both sides of a 300 mm stiffener', 'Both sides: 2 × 300 = <strong>600 mm of weld</strong>', '2 × 300 =', 600],
          ['Weld all around a pipe, OD 168.3 mm, on a base plate', 'Circumference = π × 168.3 = <strong>' + r(Math.PI * 168.3, 1) + ' mm</strong>', 'π × 168.3 =', Math.PI * 168.3],
          ['A 5/16 fillet leg in millimetres', '5 ÷ 16 × 25.4 = <strong>' + r(5 / 16 * 25.4, 2) + ' mm</strong>', '5 ÷ 16 × 25.4 =', 5 / 16 * 25.4]])],
      ['intermittent', 'Intermittent welds: counting the segments',
        '<p>An intermittent (stitch) weld is a row of short welds along a joint. The symbol gives <strong>length-pitch</strong> to the right: 2-6 means 2″ segments on 6″ centres. The pitch is measured <strong>centre to centre</strong>, so the gap between segments is pitch − length: 6 − 2 = 4″.</p>' +
        '<p>On both sides of the joint, symbols lined up across the reference line are <strong>chain</strong> intermittent (segments opposite each other); symbols offset along the line are <strong>staggered</strong> (segments opposite the gaps, offset by half a pitch).</p>' +
        '<p class="wm-eq">Segments = (joint − length) ÷ pitch, rounded down, + 1. If the last one stops short of the end, add one more at the end.</p>' +
        '<p>Unless the drawing shows otherwise, a segment goes at each end of the joint. If the joint does not divide evenly, check how the drawing wants the remainder handled.</p>' +
        steps([['1/4 2-6 fillet on a 48″ joint, one side', '(48 − 2) ÷ 6 = ' + r(46 / 6, 2) + ', rounded down = 7, + 1 = 8 segments', '( 48 − 2 ) ÷ 6 =', 46 / 6],
          ['Does the last one reach the end?', 'It ends at 7 × 6 + 2 = 44″, short of 48″: add one at the end. <strong>9 segments</strong>', '7 × 6 + 2 =', 44],
          ['Weld laid down', '9 × 2 = <strong>18″</strong> of the 48″ joint, ' + r(18 / 48 * 100, 1) + '% of a continuous weld', '9 × 2 ÷ 48 × 100 =', 37.5]]) +
        fig('intermit', 'The segments laid out along the joint, a segment at each end. Change the numbers to see the count and the weld total.', num('L', 'Joint length', 48) + num('l', 'Segment length', 2) + num('p', 'Pitch', 6) + sel('both', 'Sides', [['0', 'One side'], ['1', 'Both sides']], '0') + sel('stag', 'Both sides as', [['0', 'Chain'], ['1', 'Staggered']], '0'))],
      ['spot', 'Spot, plug and stud welds',
        '<p>Spot, plug and stud symbols give the number of welds in brackets and the pitch to the right. With n welds there are n − 1 spaces between them.</p>' +
        steps([['Spot symbol (6) with a 40 mm pitch: first spot to last', '(6 − 1) × 40 = <strong>200 mm</strong>', '( 6 − 1 ) × 40 =', 200],
          ['Six 1/2″ studs on 4″ centres: first to last', '(6 − 1) × 4 = <strong>20″</strong>', '( 6 − 1 ) × 4 =', 20],
          ['A plug weld: Ø20 mm hole in 10 mm plate, filled flush. Weld metal?', 'Volume = π × 10² × 10 = ' + r(Math.PI * 1000, 1) + ' mm³; steel is 0.00785 g per mm³: <strong>' + r(plugG, 1) + ' g</strong> per plug', 'π × 10 x² × 10 × .00785 =', plugG]])],
      ['groove', 'Groove symbols and the weld metal in a V',
        '<p>A groove symbol carries three numbers. To the left: the <strong>depth of preparation</strong>, then the <strong>groove weld size</strong> (effective throat) in brackets. Inside the symbol: the <strong>root opening</strong>. Beyond the open end: the <strong>groove angle</strong>. On a V the groove angle is the included angle, so each plate is bevelled at half of it.</p>' +
        '<p>The area of a single-V groove, filled flush with no cap, is the gap strip plus the two bevel triangles. It uses the tangent from Unit 11.</p>' +
        '<p class="wm-eq">Area = root opening × plate thickness + (thickness − land)² × tan(bevel angle)</p>' +
        '<p>For a single bevel, only one triangle: use half the second term. Steel weighs 0.00785 kg for every mm² of cross-section per metre of weld.</p>' +
        steps([['12 mm plate, 60° V, 3 mm root opening, 2 mm land: bevel and depth', 'Bevel = 60 ÷ 2 = 30°; bevel depth = 12 − 2 = 10 mm', '60 ÷ 2 =', 30],
          ['Cross-section', '3 × 12 + 10² × tan 30° = <strong>' + r(v60, 1) + ' mm²</strong>', '3 × 12 + 10 x² × 30 tan =', v60],
          ['Weld metal per metre', r(v60, 1) + ' × 0.00785 = <strong>' + r(v60 * 0.00785, 3) + ' kg/m</strong>', '93.7 × .00785 =', 93.7 * 0.00785]]) +
        fig('groove', 'The joint in section, from the symbol\'s numbers: plate, land, root opening and bevel angle (mm).', num('t', 'Plate thickness', 12) + num('land', 'Land (root face)', 2) + num('gap', 'Root opening', 3) + num('ang', 'Bevel angle, °', 30) + sel('type', 'Groove', [['V', 'Single V'], ['bevel', 'Single bevel']], 'V'))],
      ['threads', 'Bolted connections and thread sizes',
        '<p>Competency I1 also covers the bolts on a drawing. An inch thread reads <strong>diameter - threads per inch</strong> and the series: 1/2-13 UNC is a 1/2″ bolt with 13 threads per inch, coarse. The pitch is one thread: 1 ÷ 13. A metric thread reads <strong>M diameter × pitch</strong> in millimetres: M12 × 1.75 is a 12 mm bolt with 1.75 mm from thread to thread.</p>' +
        steps([['Pitch of 1/2-13 UNC', '1 ÷ 13 = <strong>' + r(1 / 13, 4) + '″</strong>', '13 1/x', 1 / 13],
          ['The same pitch in mm', '1 ÷ 13 × 25.4 = <strong>' + r(25.4 / 13, 2) + ' mm</strong>, close to the 1.75 mm of an M12', '1 ÷ 13 × 25.4 =', 25.4 / 13],
          ['1/2″ in mm, to compare with M12', '0.5 × 25.4 = <strong>12.7 mm</strong>', '.5 × 25.4 =', 12.7]])],
      ['try', 'Practice',
        practice([
          ['A fillet symbol sits above the reference line with 5/16 on its left. Which side, and what leg in mm?', 'Other side (away from the arrow); 5/16 × 25.4 = <strong>' + r(5 / 16 * 25.4, 2) + ' mm</strong>' + calc('Leg', '5 ÷ 16 × 25.4 =', 5 / 16 * 25.4)],
          ['3/8 fillet, field weld, all around a 6″ × 4″ tube. Weld length?', '2 × (6 + 4) = <strong>20″</strong>' + calc('Perimeter', '2 × ( 6 + 4 ) =', 20)],
          ['A 50-150 intermittent fillet on a 1200 mm joint, one side. Segments and weld?', '(1200 − 50) ÷ 150 = ' + r(1150 / 150, 2) + ' → 7 + 1 = 8; the last ends at 1100, so add one: <strong>' + segs(1200, 50, 150) + ' segments, ' + segs(1200, 50, 150) * 50 + ' mm</strong>' + calc('Count', '( 1200 − 50 ) ÷ 150 =', 1150 / 150)],
          ['A 3-8 intermittent fillet on a 48″ joint, one side. Segments?', '(48 − 3) ÷ 8 = 5.625 → 5 + 1 = 6; the last ends at 43″: add one, <strong>' + segs(48, 3, 8) + '</strong>' + calc('Count', '( 48 − 3 ) ÷ 8 =', 45 / 8)],
          ['75 mm segments at 250 mm pitch. Gap?', '250 − 75 = <strong>175 mm</strong>' + calc('Gap', '250 − 75 =', 175)],
          ['A V-groove symbol shows 70°. Bevel on each plate?', '70 ÷ 2 = <strong>35°</strong>' + calc('Bevel', '70 ÷ 2 =', 35)],
          ['60° V, 10 mm plate, no land, no root opening. Cross-section?', '10² × tan 30° = <strong>' + r(100 * Math.tan(30 * D), 1) + ' mm²</strong>' + calc('Area', '10 x² × 30 tan =', 100 * Math.tan(30 * D))],
          ['Single bevel 45°, 10 mm plate, no land, 2 mm root opening. Cross-section?', '2 × 10 + 10² × tan 45° ÷ 2 = <strong>70 mm²</strong>' + calc('Area', '2 × 10 + 10 x² × 45 tan ÷ 2 =', 70)],
          ['Pitch of 3/4-10 UNC, in inches?', '1 ÷ 10 = <strong>0.1″</strong>' + calc('Pitch', '10 1/x', 0.1)]])]
    ],
    sources: [['AWS A2.4:2020 Standard Symbols for Welding, Brazing, and Nondestructive Examination (preview)', 'https://pubs.aws.org/Download_PDFS/2__A2_4_2020_PV.pdf', 'scope; 2020 changes to plug, contour and spot/seam symbols'],
      ['ANSI blog: Standard welding symbols, changes to AWS A2.4:2020', 'https://blog.ansi.org/ansi/standard-welding-symbol-change-aws-a2-4-2020/', 'arrow side and other side; flat contour for fillets, flush for other welds'],
      ['NORAMARK: Welding symbols chart (AWS A2.4)', 'https://www.noramark.com/resources/charts/welding-symbols/', 'every weld and supplementary symbol and where its numbers go; finish letters'],
      ['Open Oregon: Interpretation of Metal Fab Drawings', 'https://openoregon.pressbooks.pub/weldsymbols/', 'back and backing, surfacing, spot, seam, stud and edge welds'],
      ['Open Washington: Introduction to Welding, 16.7 Dimensions in weld symbols', 'https://openwa.pressbooks.pub/welding1/chapter/wa16-7/', 'size left, length and pitch right; chain and staggered'],
      ['HSM University WLD-220, lesson 6: Fillet weld symbols', 'https://hsmuniversity.org/us/course/wld-220-drawings-and-weld-symbols/lesson-6-fillet-weld-symbols', 'counting intermittent segments with one at each end; 2-6 and 3-8 on a 48 in joint'],
      outline('I1')],
    script: ''
  };
  return [u9];
};
