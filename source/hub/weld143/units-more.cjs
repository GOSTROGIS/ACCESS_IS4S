'use strict';
/* Welder Foundation Intake 143 math units 2, 3, 4, 6, 8, 9, 10 and 12. Loaded by build-math-units.cjs, which passes
   its helpers in: every key sequence given to calc() is played on the TI-30Xa engine and must show the answer. */
module.exports = function (h) {
  const { calc, steps, tab, practice, r, D, OUTLINE } = h;
  const STEEL = 7850;
  const CISC = ['Procut Steel: structural steel size and weight chart (masses from the CISC section tables)', 'https://procutsteel.com/blog/structural-steel-size-weight-chart/', 'W200x27 26.6, HSS 102x102x6.4 18.2, C200x17 17.1, L102x102x9.5 14.6 kg/m; 7.85 kg/m² per mm of plate; kg/m × 0.672 = lb/ft'];
  const outline = c => ['SkilledTradesBC Welder Foundation Program Outline, April 2020', OUTLINE, 'competency ' + c];
  const frac16 = x => { const n = Math.round(x * 16); const g = (a, b) => b ? g(b, a % b) : a; const k = g(n, 16); return (n / k) + '/' + (16 / k); };

  /* ===================== Unit 2 ===================== */
  const amps = [182, 178, 185, 180, 175], avg = amps.reduce((a, b) => a + b) / amps.length;
  const u2 = {
    file: 'unit-02-decimals-percent-average.html', n: 2, title: 'Decimals, percentages and averages',
    goal: 'Move between fractions, decimals and percentages, work out a percentage of an amount, and average a set of readings.',
    refs: 'Outline competency A3 task 1: decimals and decimal fractions; convert fractions and decimals to percentages; calculate averages.',
    sections: [
      ['fd', 'Fractions and decimals',
        '<p>A fraction is a division: the top divided by the bottom. 3/8 means 3 ÷ 8.</p>' +
        steps([['Fraction to decimal', '3/8 = 3 ÷ 8 = <strong>0.375</strong>', '3 ÷ 8 =', 0.375],
          ['Decimal to sixteenths', '0.6875 × 16 = 11, so 0.6875 = <strong>11/16</strong>. Round to the nearest whole sixteenth when it does not come out even.', '.6875 × 16 =', 11],
          ['Mixed number', '2 5/16 = 2 + 5 ÷ 16 = <strong>2.3125</strong>', '2 + 5 ÷ 16 =', 2.3125]])],
      ['pct', 'Percentages',
        '<p>Per cent means "out of 100". To change a decimal to a percentage, multiply by 100. To find a percentage of an amount, multiply by the percentage and divide by 100. To find what percentage one amount is of another, divide and multiply by 100.</p>' +
        steps([['Decimal to percent', '0.375 × 100 = <strong>37.5%</strong>', '.375 × 100 =', 37.5],
          ['What percent is the scrap?', '12 kg of offcuts from a 240 kg order: 12 ÷ 240 × 100 = <strong>5%</strong> scrap', '12 ÷ 240 × 100 =', 5],
          ['A percentage of an amount', 'A 75/25 argon and CO₂ mix in a cylinder holding 2265 L of gas: the CO₂ is 25% of 2265 = <strong>566.25 L</strong>', '2265 × 25 ÷ 100 =', 566.25],
          ['Percent change', 'Steel goes from $1.85 to $2.05 a kilogram: (2.05 − 1.85) ÷ 1.85 × 100 = <strong>' + r((0.2 / 1.85) * 100, 1) + '%</strong> increase', '( 2.05 − 1.85 ) ÷ 1.85 × 100 =', 0.2 / 1.85 * 100]])],
      ['avg', 'Averages',
        '<p>The average (the mean) of a set of readings is the total divided by how many readings there are. The tong meter wanders on an arc, so a procedure check takes several readings and averages them.</p>' +
        steps([['Average amps', 'Readings ' + amps.join(', ') + ' A. Total ÷ 5 = <strong>' + avg + ' A</strong>', '( ' + amps.join(' + ') + ' ) ÷ 5 =', avg]]) +
        '<p>An average is only as good as the readings. One reading taken while the arc was breaking can pull the average a long way; take it again rather than averaging it in.</p>'],
      ['try', 'Work it yourself',
        '<div class="wm-live"><div class="wm-in"><label>Readings, separated by commas <input type="text" id="avIn" value="' + amps.join(', ') + '"></label></div><p id="avOut" class="wm-ans" aria-live="polite"></p></div>' +
        practice([
          ['Change 7/16 to a decimal and to a percentage.', '7 ÷ 16 = <strong>0.4375</strong> = <strong>43.75%</strong>' + calc('7/16', '7 ÷ 16 × 100 =', 43.75)],
          ['A job uses 18 kg of a 25 kg box of rods. What percentage is used?', '18 ÷ 25 × 100 = <strong>72%</strong>' + calc('Percent', '18 ÷ 25 × 100 =', 72)],
          ['Five bend-test coupons measured 9.6, 9.8, 9.5, 9.7 and 9.9 mm thick. What is the average?', '48.5 ÷ 5 = <strong>9.7 mm</strong>' + calc('Average', '( 9.6 + 9.8 + 9.5 + 9.7 + 9.9 ) ÷ 5 =', 9.7)],
          ['Change 0.8125 to sixteenths.', '0.8125 × 16 = 13, so <strong>13/16</strong>' + calc('Sixteenths', '.8125 × 16 =', 13)]])]
    ],
    sources: [outline('A3')],
    script: `(function(){var i=document.getElementById('avIn'),o=document.getElementById('avOut');function go(){var a=i.value.split(/[,\\s]+/).filter(Boolean).map(Number).filter(function(x){return isFinite(x)});if(!a.length){o.textContent='Type some readings.';return}var t=a.reduce(function(x,y){return x+y},0);o.textContent=a.length+' readings, total '+(+t.toFixed(4))+', average '+(+(t/a.length).toFixed(4))}i.addEventListener('input',go);go()})();`
  };

  /* ===================== Unit 3 ===================== */
  const cfh = 20, lpm = cfh * 0.4719, cyl = 80 * 28.317;
  const u3 = {
    file: 'unit-03-units-and-conversions.html', n: 3, title: 'Units: feet and inches, metric and imperial, volume and gas flow',
    goal: 'Convert lengths between feet, inches and millimetres, and volumes and gas flows between litres, cubic feet and cubic metres.',
    refs: 'Outline competency A3 task 1: convert decimals to feet and inches; metric and imperial, linear and volumetric. I3 task 5: SI and imperial units on drawings, dual dimensioning.',
    sections: [
      ['ftin', 'Feet, inches and decimals of a foot',
        steps([['Decimal feet to feet and inches', '7.35 ft: keep the 7 ft. 0.35 × 12 = 4.2 in. 0.2 × 16 = 3.2, about 3/16. So 7.35 ft ≈ <strong>7′-4 3/16″</strong>', '.35 × 12 =', 4.2],
          ['Feet and inches to decimal feet', '5′-7 1/2″ = 5 + 7.5 ÷ 12 = <strong>5.625 ft</strong>', '5 + 7.5 ÷ 12 =', 5.625]])],
      ['mmin', 'Millimetres and inches',
        '<p>One inch is exactly <strong>25.4 mm</strong>, and one foot is exactly 0.3048 m. Multiply inches by 25.4 to get millimetres; divide millimetres by 25.4 to get inches.</p>' +
        steps([['Inches to mm', '3/8″ = 3 ÷ 8 × 25.4 = <strong>9.525 mm</strong>', '3 ÷ 8 × 25.4 =', 9.525],
          ['mm to inches', '150 mm ÷ 25.4 = ' + r(150 / 25.4, 4) + '″, and 0.9055 × 16 ≈ 14.5, so about <strong>5 29/32″</strong>, just under 5 15/16″', '150 ÷ 25.4 =', 150 / 25.4],
          ['Feet to metres', '20 ft × 0.3048 = <strong>6.096 m</strong>', '20 × .3048 =', 6.096]]) +
        '<p>A dual-dimensioned drawing gives both, often the metric size with the inch size beside or under it in brackets. Work in the system the drawing calls primary and use the other only as a check.</p>'],
      ['vol', 'Volume',
        tab(['From', 'To', 'Multiply by'], [['cubic metres', 'litres', '1000'], ['cubic feet', 'litres', '28.317'], ['litres', 'cubic feet', '÷ 28.317'], ['US gallons', 'litres', '3.785']]) +
        steps([['Cylinder contents', 'A cylinder sold as 80 ft³ of gas: 80 × 28.317 = <strong>' + r(cyl, 0) + ' L</strong>', '80 × 28.317 =', cyl],
          ['A tank in litres', 'A tank 1.2 × 0.8 × 0.6 m holds 0.576 m³ = <strong>576 L</strong>', '1.2 × .8 × .6 × 1000 =', 576]])],
      ['gas', 'Shielding gas flow',
        '<p>Flowmeters read in cubic feet per hour (CFH) or litres per minute (L/min). <strong>1 CFH = 0.4719 L/min</strong>; 1 L/min = 2.119 CFH.</p>' +
        steps([['CFH to L/min', cfh + ' CFH × 0.4719 = <strong>' + r(lpm, 2) + ' L/min</strong>', '20 × .4719 =', lpm],
          ['L/min to CFH', '12 L/min ÷ 0.4719 = <strong>' + r(12 / 0.4719, 1) + ' CFH</strong>', '12 ÷ .4719 =', 12 / 0.4719],
          ['How long a cylinder lasts', r(cyl, 0) + ' L ÷ ' + r(lpm, 2) + ' L/min = ' + r(cyl / lpm, 0) + ' minutes of arc time, about 4 hours. In feet it is simpler: 80 ft³ ÷ 20 CFH = 4 h.', '80 × 28.317 ÷ ( 20 × .4719 ) =', cyl / lpm]]) +
        '<p class="note">That is arc-on time at a steady flow. Pre-flow, post-flow and leaks use gas too, so a real cylinder runs out sooner.</p>'],
      ['try', 'Work it yourself',
        '<div class="wm-live"><div class="wm-in"><label>Value <input type="number" id="cvV" value="20" step="any"></label><label>Convert <select id="cvK"><option value="cfh">CFH to L/min</option><option value="lpm">L/min to CFH</option><option value="in">inches to mm</option><option value="mm">mm to inches</option><option value="ft3">ft³ to litres</option><option value="ft">decimal feet to feet-inches</option></select></label></div><p id="cvOut" class="wm-ans" aria-live="polite"></p></div>' +
        practice([
          ['Change 12.6 ft to feet and inches, to the nearest 1/16″.', '0.6 × 12 = 7.2 in; 0.2 × 16 = 3.2, about 3/16. <strong>12′-7 3/16″</strong>' + calc('Inches', '.6 × 12 =', 7.2)],
          ['A plate is 1/2″ thick. How many millimetres?', '0.5 × 25.4 = <strong>12.7 mm</strong>' + calc('mm', '.5 × 25.4 =', 12.7)],
          ['The WPS says 15 to 20 L/min. Your meter reads in CFH. What range do you set?', '15 ÷ 0.4719 = ' + r(15 / 0.4719, 1) + ' and 20 ÷ 0.4719 = ' + r(20 / 0.4719, 1) + ', so about <strong>32 to 42 CFH</strong>' + calc('Top of range', '20 ÷ .4719 =', 20 / 0.4719)],
          ['A 125 ft³ cylinder at 25 CFH: how many hours of arc time?', '125 ÷ 25 = <strong>5 h</strong>' + calc('Hours', '125 ÷ 25 =', 5)]])]
    ],
    sources: [['CalculatorLib: welding gas consumption (flow and volume conversions)', 'https://calculatorlib.com/welding-gas-consumption-calculator', '1 CFH = 0.4719 L/min, 1 L/min = 2.119 CFH, 1 ft³ = 28.317 L'], outline('A3 and I3')],
    script: `(function(){var $=function(i){return document.getElementById(i)};function go(){var v=+$('cvV').value,k=$('cvK').value,s;if(!isFinite(v)){$('cvOut').textContent='Type a number.';return}
if(k==='cfh')s=v+' CFH = '+(v*.4719).toFixed(2)+' L/min';else if(k==='lpm')s=v+' L/min = '+(v/.4719).toFixed(1)+' CFH';else if(k==='in')s=v+' in = '+(v*25.4).toFixed(3)+' mm';else if(k==='mm')s=v+' mm = '+(v/25.4).toFixed(4)+' in';else if(k==='ft3')s=v+' ft³ = '+(v*28.317).toFixed(1)+' L';else{var f=Math.floor(v),i=(v-f)*12,w=Math.floor(i),n=Math.round((i-w)*16);if(n===16){w++;n=0}if(w===12){f++;w=0}var g=function(a,b){return b?g(b,a%b):a},q=n?' '+n/g(n,16)+'/'+16/g(n,16):'';s=v+' ft ≈ '+f+"′-"+w+q+'″'}$('cvOut').textContent=s}['cvV','cvK'].forEach(function(i){$(i).addEventListener('input',go)});go()})();`
  };

  /* ===================== Unit 4 ===================== */
  const u4 = {
    file: 'unit-04-ratio-and-proportion.html', n: 4, title: 'Ratio and proportion',
    goal: 'Write and simplify a ratio, scale a size up or down, and read a scale drawing.',
    refs: 'Outline competency A3 task 1: ratio and proportion. I3 task 3: sketching to approximate scale, scale rule.',
    sections: [
      ['ratio', 'Ratios',
        '<p>A ratio compares two amounts of the same kind. A 75/25 argon and CO₂ mix is a ratio of 75 : 25. Divide both sides by the same number to simplify it: 75 : 25 = 3 : 1, three parts argon to one part CO₂.</p>' +
        steps([['Share by a ratio', '120 kg of steel cut into two parts in the ratio 3 : 1. There are 3 + 1 = 4 parts; one part is 120 ÷ 4 = 30 kg. So <strong>90 kg and 30 kg</strong>.', '120 ÷ 4 × 3 =', 90]])],
      ['prop', 'Proportion',
        '<p>Two amounts are in direct proportion when doubling one doubles the other. Set it up so the same units are on top: a/b = c/d, then cross-multiply.</p>' +
        steps([['Direct', '12 rods weld 1.5 m of joint. How many rods for 4 m? 12 ÷ 1.5 × 4 = <strong>32 rods</strong>', '12 ÷ 1.5 × 4 =', 32],
          ['Inverse', 'Three welders take 16 hours. Four welders, working at the same rate: 3 × 16 ÷ 4 = <strong>12 hours</strong>. More welders, less time: that is inverse proportion, so multiply first, then divide.', '3 × 16 ÷ 4 =', 12]])],
      ['scale', 'Scale drawings',
        '<p>A scale says how many real units one drawing unit stands for. At 1 : 10, 1 mm on the drawing is 10 mm on the part. Imperial drawings often use 1/4″ = 1′-0″, which is 1 : 48.</p>' +
        steps([['Metric scale', 'At 1 : 10 a line measures 45 mm: 45 × 10 = <strong>450 mm</strong>', '45 × 10 =', 450],
          ['Imperial scale', 'At 1/4″ = 1′-0″ a line measures 2 3/8″: 2.375 × 48 = 114″ = <strong>9′-6″</strong>', '2.375 × 48 =', 114],
          ['Find the scale', 'A 1200 mm part is drawn 60 mm long: 1200 ÷ 60 = 20, so the scale is <strong>1 : 20</strong>', '1200 ÷ 60 =', 20]]) +
        '<p class="note">Always take sizes from the dimensions written on a drawing. Scale only to check, or when no dimension is given; prints shrink and stretch.</p>'],
      ['try', 'Work it yourself', practice([
        ['Simplify the ratio 90 : 10 for a 90/10 argon and CO₂ mix.', 'Divide both by 10: <strong>9 : 1</strong>' + calc('Ratio', '90 ÷ 10 =', 9)],
        ['A drawing at 1 : 5 shows a gusset 64 mm wide. What is the real width?', '64 × 5 = <strong>320 mm</strong>' + calc('Width', '64 × 5 =', 320)],
        ['A 7 kg spool welds 21 brackets. How many brackets from a 15 kg spool?', '21 ÷ 7 × 15 = <strong>45 brackets</strong>' + calc('Brackets', '21 ÷ 7 × 15 =', 45)],
        ['Two fitters take 9 hours to fit up a frame. How long would three take?', '2 × 9 ÷ 3 = <strong>6 hours</strong>' + calc('Hours', '2 × 9 ÷ 3 =', 6)]])]
    ],
    sources: [outline('A3 and I3')], script: ''
  };

  /* ===================== Unit 6 ===================== */
  const sh = [['W200x27', 'W shape, 200 mm nominal depth, 27 kg/m', 26.6], ['HSS 102x102x6.4', 'square tube, 102 × 102 mm, 6.4 mm wall', 18.2], ['C200x17', 'channel, 200 mm deep, 17 kg/m', 17.1], ['L102x102x9.5', 'equal angle, 102 mm legs, 9.5 mm thick', 14.6]];
  const u6 = {
    file: 'unit-06-weight-of-steel.html', n: 6, title: 'Weight of plate, bar, shapes and pipe',
    goal: 'Write a steel size the way the shop orders it, and work out the weight of plate, bar, structural shapes and pipe.',
    refs: 'Outline competency A3 task 2: weight of a solid. A7 task 1: sheet and plate; bars; W, S and M shapes; angles; channel; HSS; pipe. A8 task 8: load weight calculations.',
    sections: [
      ['names', 'How steel is named and ordered',
        tab(['Designation', 'What it means', 'Mass, kg/m (CISC table)'], sh.map(s => [s[0], s[1], String(s[2])])) +
        '<p>W, S, HP and C shapes give the depth and the mass: the second number is the kg per metre, rounded. HSS and angles give their sizes, so the mass comes from the table. Plate is written thickness × width × length, for example PL 12 × 200 × 450. Pipe is ordered by nominal pipe size and schedule, for example NPS 6 Sch 40.</p>'],
      ['plate', 'Plate and bar',
        '<p>Steel weighs 7850 kg/m³, which is <strong>7.85 kg per square metre for each millimetre of thickness</strong>.</p>' +
        steps([['Plate', 'PL 12 × 200 × 450: 0.2 × 0.45 m = 0.09 m², × 12 mm × 7.85 = <strong>' + r(0.09 * 12 * 7.85, 3) + ' kg</strong>', '.2 × .45 × 12 × 7.85 =', 0.09 * 12 * 7.85],
          ['Round bar', 'kg/m = 0.006165 × D² (D in mm), the same as D² ÷ 162. A 25 mm bar: 0.006165 × 625 = ' + r(0.006165 * 625, 2) + ' kg/m; 6 m weighs <strong>' + r(0.006165 * 625 * 6, 1) + ' kg</strong>', '25 x² × .006165 × 6 =', 0.006165 * 625 * 6],
          ['Square or flat bar', 'Width × thickness × length × 7850. A 50 × 10 flat bar 3 m long: 0.05 × 0.01 × 3 × 7850 = <strong>' + r(0.05 * 0.01 * 3 * STEEL, 3) + ' kg</strong>', '.05 × .01 × 3 × 7850 =', 0.05 * 0.01 * 3 * STEEL]])],
      ['shapes', 'Shapes and pipe',
        steps([['HSS', 'Four lengths of HSS 102x102x6.4, 3.2 m each: 4 × 3.2 × 18.2 = <strong>' + r(4 * 3.2 * 18.2, 2) + ' kg</strong>', '4 × 3.2 × 18.2 =', 4 * 3.2 * 18.2],
          ['Angle', 'L102x102x9.5, 2.4 m: 2.4 × 14.6 = <strong>' + r(2.4 * 14.6, 2) + ' kg</strong>', '2.4 × 14.6 =', 2.4 * 14.6],
          ['Channel', 'C200x17, 5 m: 5 × 17.1 = <strong>85.5 kg</strong>', '5 × 17.1 =', 85.5],
          ['Pipe', 'kg/m = 0.02466 × t × (OD − t). NPS 6 Sch 40 (168.3 × 7.11): ' + r(0.02466 * 7.11 * 161.19, 2) + ' kg/m', '.02466 × 7.11 × ( 168.3 − 7.11 ) =', 0.02466 * 7.11 * 161.19],
          ['kg/m to lb/ft', 'Multiply by 0.672: 26.6 × 0.672 = <strong>' + r(26.6 * 0.672, 1) + ' lb/ft</strong> for a W200x27 (the W8x18)', '26.6 × .672 =', 26.6 * 0.672]]) +
        '<p class="note">Table masses are for the bare section. Add plates, clips and weld for the finished piece, and round up for lifting.</p>'],
      ['try', 'Work it yourself', practice([
        ['PL 20 × 300 × 300 base plate. Weight?', '0.3 × 0.3 × 20 × 7.85 = <strong>14.13 kg</strong>' + calc('Plate', '.3 × .3 × 20 × 7.85 =', 14.13)],
        ['Six lengths of C200x17, 4.5 m each. Weight?', '6 × 4.5 × 17.1 = <strong>' + r(6 * 4.5 * 17.1, 1) + ' kg</strong>' + calc('Channel', '6 × 4.5 × 17.1 =', 6 * 4.5 * 17.1)],
        ['A 20 mm round bar, 1.5 m. Weight?', '0.006165 × 400 × 1.5 = <strong>' + r(0.006165 * 400 * 1.5, 2) + ' kg</strong>' + calc('Bar', '20 x² × .006165 × 1.5 =', 0.006165 * 400 * 1.5)],
        ['Pipe 60.3 mm OD, 3.9 mm wall, 6 m. Weight?', '0.02466 × 3.9 × 56.4 × 6 = <strong>' + r(0.02466 * 3.9 * 56.4 * 6, 1) + ' kg</strong>' + calc('Pipe', '.02466 × 3.9 × ( 60.3 − 3.9 ) × 6 =', 0.02466 * 3.9 * 56.4 * 6)]])]
    ],
    sources: [CISC, ['CISC: Readily available W-shapes', 'https://www.cisc-icca.ca/wp-content/uploads/2018/08/ReadilyAvailable-W.pdf'],
      ['ASME B36.10: Welded and Seamless Wrought Steel Pipe', 'https://www.botopsteelpipes.com/wp-content/uploads/2024/08/ASME-B36.10-2022.pdf', 'plain-end mass 0.02466 (D − t) t'],
      ['Aienginear: metal weight formulas', 'https://aienginear.com/metal-profiles-weight-calculator/', 'round bar 0.006165 × D² kg/m'], outline('A3, A7 and A8')],
    script: ''
  };

  /* ===================== Unit 10 ===================== */
  const bw = 10 * Math.tan(30 * D);
  const u8 = {
    file: 'unit-10-angles-and-bevels.html', n: 10, title: 'Angles, protractors and bevels',
    goal: 'Use the angle rules to find a missing angle, read degrees and minutes, and work out bevel and groove angles and bevel widths.',
    refs: 'Outline competency I4 task 1: angles and angle terms, basic theorems, read a protractor, calculate angles. B4: cut square (90°) or bevelled (37.5° or 30°).',
    sections: [
      ['rules', 'The angle rules',
        tab(['Rule', 'Adds to'], [['Angles on a straight line', '180°'], ['Angles around a point', '360°'], ['Angles in a triangle', '180°'], ['Complementary angles (a right angle split in two)', '90°'], ['Opposite (vertical) angles where two lines cross', 'are equal'], ['Corresponding angles on parallel lines', 'are equal']]) +
        steps([['Missing angle in a triangle', 'A gusset has angles of 90° and 38°. The third is 180 − 90 − 38 = <strong>52°</strong>', '180 − 90 − 38 =', 52],
          ['Degrees and minutes', '60 minutes make a degree. 37° 30′ = 37 + 30 ÷ 60 = <strong>37.5°</strong>', '37 + 30 ÷ 60 =', 37.5]])],
      ['groove', 'Bevel angle and groove angle',
        '<p>The <strong>bevel angle</strong> is cut on one piece. The <strong>groove angle</strong> (the included angle) is the whole opening between the pieces once they are fitted.</p>' +
        tab(['Joint', 'Pieces bevelled', 'Groove angle'], [['Single bevel groove', 'one', '= the bevel angle'], ['Single V groove', 'both', '= 2 × the bevel angle']]) +
        steps([['V groove from 30° bevels', '2 × 30° = <strong>60° included</strong>', '2 × 30 =', 60],
          ['Pipe bevelled 37.5°', '2 × 37.5° = <strong>75° included</strong> when both ends are bevelled', '2 × 37.5 =', 75],
          ['Bevel needed for a 70° V groove', '70 ÷ 2 = <strong>35° on each piece</strong>', '70 ÷ 2 =', 35]]) +
        '<p class="note">A common drawing error is cutting the full included angle on each plate. A 60° V needs 30° on each side, not 60°.</p>'],
      ['width', 'How wide is the bevel?',
        '<p>The bevel face is the long side of a right triangle. Its height is the plate thickness less the root face (land); its width across the top is that height × tan (bevel angle).</p>' +
        steps([['Bevel width', '12 mm plate, 2 mm land, 30° bevel: (12 − 2) × tan 30° = <strong>' + r(bw, 2) + ' mm</strong>', '( 12 − 2 ) × 30 tan =', bw],
          ['Width of the V across the top', 'With a 3 mm root opening and both plates bevelled: 3 + 2 × ' + r(bw, 2) + ' = <strong>' + r(3 + 2 * bw, 2) + ' mm</strong>', '3 + 2 × 10 × 30 tan =', 3 + 2 * bw]])],
      ['try', 'Work it yourself', practice([
        ['Two angles on a straight line; one is 127°. The other?', '180 − 127 = <strong>53°</strong>' + calc('Angle', '180 − 127 =', 53)],
        ['Change 22° 45′ to decimal degrees.', '22 + 45 ÷ 60 = <strong>22.75°</strong>' + calc('Degrees', '22 + 45 ÷ 60 =', 22.75)],
        ['A single bevel groove is cut at 45°. What is the groove angle?', 'One piece is bevelled, so <strong>45°</strong>.'],
        ['10 mm plate, 1.5 mm land, 37.5° bevel. How wide is the bevel face across the top?', '(10 − 1.5) × tan 37.5° = <strong>' + r(8.5 * Math.tan(37.5 * D), 2) + ' mm</strong>' + calc('Width', '( 10 − 1.5 ) × 37.5 tan =', 8.5 * Math.tan(37.5 * D))]])]
    ],
    sources: [['Introduction to Welding (WA Open ProfTech): 15.2 Groove welds', 'https://oer.pressbooks.pub/welding1/chapter/wa15-2/', 'bevel angle, groove angle, root face'],
      ['TFON: bevel weld and groove types', 'https://tfon.com.tr/en/knowledge-base/weld-bevel-and-groove-types', 'groove angle = 2 × bevel on a symmetrical V; = bevel on a single bevel'], outline('I4 and B4')],
    script: ''
  };

  /* ===================== Unit 11 ===================== */
  const u9 = {
    file: 'unit-11-triangles-construction-exponents.html', n: 11, title: 'Right triangles, geometric construction, exponents and fillet throat',
    goal: 'Use Pythagoras and trig on right triangles, lay out the basic constructions, work with powers, and find the throat of a fillet weld.',
    refs: 'Outline competency I4 task 1: right angle triangles; apply geometric constructions; exponents.',
    sections: [
      ['pyth', 'Pythagoras and squaring a frame',
        '<p>In a right triangle, c² = a² + b², where c is the long side opposite the right angle. A frame is square when its two diagonals are equal.</p>' +
        steps([['The 3-4-5 check', 'Mark 1.2 m on one side and 1.6 m on the other. The diagonal must be √(1.2² + 1.6²) = <strong>2.0 m</strong>', '1.2 x² + 1.6 x² = √', 2],
          ['A missing side', 'A brace 2.5 m long spans 1.5 m across. How high does it reach? √(2.5² − 1.5²) = <strong>2.0 m</strong>', '2.5 x² − 1.5 x² = √', 2]])],
      ['trig', 'Sine, cosine and tangent',
        '<p>SOH CAH TOA: sin = opposite ÷ hypotenuse, cos = adjacent ÷ hypotenuse, tan = opposite ÷ adjacent. Set the calculator to DEG.</p>' +
        steps([['A side from an angle', 'A 45° brace rising 800 mm: length = 800 ÷ sin 45° = <strong>' + r(800 / Math.sin(45 * D), 1) + ' mm</strong>', '800 ÷ 45 sin =', 800 / Math.sin(45 * D)],
          ['An angle from two sides', 'A ramp rises 300 over 1200: angle = tan⁻¹(300 ÷ 1200) = <strong>' + r(Math.atan(0.25) / D, 2) + '°</strong>', '300 ÷ 1200 = TAN⁻¹', Math.atan(0.25) / D]])],
      ['fillet', 'Fillet weld throat',
        '<p>A fillet weld is sized by its <strong>leg</strong>, but its strength comes from its <strong>throat</strong>: the shortest distance from the root to the face. On an equal-leg fillet in a 90° joint the throat is the leg × cos 45° = <strong>0.707 × leg</strong>.</p>' +
        steps([['6 mm fillet', '0.707 × 6 = <strong>' + r(6 * Math.cos(45 * D), 2) + ' mm</strong> throat (6 × cos 45°)', '6 × 45 cos =', 6 * Math.cos(45 * D)],
          ['3/8″ fillet', '0.375 × 0.707 = <strong>' + r(0.375 * Math.cos(45 * D), 3) + '″</strong>', '.375 × 45 cos =', 0.375 * Math.cos(45 * D)],
          ['Unequal legs', 'Legs 6 and 8 mm: throat = a × b ÷ √(a² + b²) = 48 ÷ 10 = <strong>4.8 mm</strong>', '6 × 8 ÷ ( 6 x² + 8 x² ) √ =', 4.8]]) +
        '<p class="note">A concave weld has a smaller throat than its legs suggest; a convex face adds nothing to the throat.</p>'],
      ['exp', 'Exponents and powers of ten',
        '<p>An exponent says how many times to multiply a number by itself: 6² = 36, 3³ = 27. Areas are squared units and volumes are cubed units, so the conversions are squared and cubed too.</p>' +
        steps([['Square', '1 m = 1000 mm, so 1 m² = 1000² = <strong>1 000 000 mm²</strong> (10⁶)', '1000 x²', 1e6],
          ['Cube', '1 m³ = 1000³ mm³ = 10⁹ mm³', '10 ^ 9 =', 1e9],
          ['Scientific notation', '1.5 × 10³ = 1500. Key it with EE', '1.5 EE 3 =', 1500]])],
      ['cons', 'Geometric constructions (with dividers and a square)',
        '<ol><li><strong>Bisect a line.</strong> Set the dividers to more than half the line. Swing an arc from each end, above and below. A line through the two crossings cuts the line in half at 90°.</li>' +
        '<li><strong>Bisect an angle.</strong> From the corner, swing an arc crossing both arms. From each crossing, swing equal arcs that meet. A line from the corner through that point halves the angle.</li>' +
        '<li><strong>A perpendicular from a point on a line.</strong> Swing equal arcs from the point to mark the line on each side, then bisect between those two marks.</li>' +
        '<li><strong>Square a corner with 3-4-5.</strong> Mark 3 units on one edge, 4 on the other; the corner is square when the marks are 5 apart.</li></ol>'],
      ['try', 'Work it yourself', practice([
        ['A frame is 2.4 × 1.8 m. What should each diagonal measure?', '√(2.4² + 1.8²) = <strong>3.0 m</strong>' + calc('Diagonal', '2.4 x² + 1.8 x² = √', 3)],
        ['What is the throat of an 8 mm fillet?', '8 × 0.707 = <strong>' + r(8 * Math.cos(45 * D), 2) + ' mm</strong>' + calc('Throat', '8 × 45 cos =', 8 * Math.cos(45 * D))],
        ['A 30° brace must rise 600 mm. How long is it?', '600 ÷ sin 30° = <strong>1200 mm</strong>' + calc('Brace', '600 ÷ 30 sin =', 1200)],
        ['How many mm² in 0.25 m²?', '0.25 × 10⁶ = <strong>250 000 mm²</strong>' + calc('mm²', '.25 × 10 ^ 6 =', 250000)]])]
    ],
    sources: [['AISC Design Guide 21: Welded Connections, a Primer for Engineers', 'https://pardis-elm.ir/wp-content/uploads/2022/05/AISC_Design_Guide_21_Welded_Connections_A_Primer_for_Engineers_Second.pdf', 'throat of an equal-leg 90° fillet = 0.707 × leg'],
      ['AISC: Fillet and PJP welds final report', 'https://www.aisc.org/media/rp2pj0bm/fillet-and-pjp-welds-final-report-rev1.pdf', 'unequal-leg throat = w₁w₂ ÷ √(w₁² + w₂²)'], outline('I4')],
    script: ''
  };

  /* ===================== Unit 8 ===================== */
  const u10 = {
    file: 'unit-08-drawings-layout-tolerances.html', n: 8, title: 'Drawings, layout and tolerances',
    goal: 'Find a missing dimension, work out the limits a tolerance allows, and lay out a pan and a bevel gauge full size.',
    refs: 'Outline competency I3 task 6: types of dimensions, tolerance dimensions. I5 task 5: templates, dimensional tolerances, checking layout. A4 achievement: fabricate a welding bevel/drill point gauge; lay out a full-size pan.',
    sections: [
      ['dims', 'Chain and datum dimensions',
        '<p><strong>Chain</strong> dimensions run end to end; <strong>datum</strong> (baseline) dimensions all start from one edge. A missing chain dimension is the overall less the others.</p>' +
        steps([['Missing chain dimension', 'Overall 1200; the chain reads 150, ?, 300, 150. The missing one is 1200 − 150 − 300 − 150 = <strong>600 mm</strong>', '1200 − 150 − 300 − 150 =', 600],
          ['Spacing from datum dimensions', 'Holes at 50, 175 and 320 from the datum edge. The gap between the last two is 320 − 175 = <strong>145 mm</strong>', '320 − 175 =', 145]])],
      ['tol', 'Tolerances',
        '<p>A tolerance is how far a size may be off and still be right. 250 ± 1.5 means anything from 248.5 to 251.5 passes.</p>' +
        steps([['Limits', 'Upper limit 250 + 1.5 = 251.5; lower limit 250 − 1.5 = <strong>248.5</strong>', '250 − 1.5 =', 248.5],
          ['Unilateral', '600 +0 / −2 allows 598 to 600, never over.', '600 − 2 =', 598],
          ['Stacking', 'Four chain dimensions each ± 1 mm can add up to ± 4 mm on the overall. That is why critical sizes are given from a datum.', '4 × 1 =', 4]]) +
        '<div class="wm-live"><div class="wm-in"><label>Size <input type="number" id="tlS" value="250" step="any"></label><label>+ tolerance <input type="number" id="tlP" value="1.5" step="any" min="0"></label><label>− tolerance <input type="number" id="tlM" value="1.5" step="any" min="0"></label><label>Measured <input type="number" id="tlX" value="249.2" step="any"></label></div><p id="tlOut" class="wm-ans" aria-live="polite"></p></div>'],
      ['pan', 'Laying out a pan',
        '<p>A pan is a flat base with its sides folded up. On thin sheet the bend allowance is small enough to leave out for this exercise. The blank is the base plus a side on each edge, with a square notch cut from each corner so the sides fold up without overlapping.</p>' +
        steps([['Blank length', 'Base 300 × 200, sides 50 deep: 300 + 2 × 50 = <strong>400 mm</strong>', '300 + 2 × 50 =', 400],
          ['Blank width', '200 + 2 × 50 = <strong>300 mm</strong>', '200 + 2 × 50 =', 300],
          ['Corner notches', 'Four notches, each 50 × 50. Sheet left after notching: 400 × 300 − 4 × 50 × 50 = <strong>110 000 mm²</strong>', '400 × 300 − 4 × 50 x² =', 110000]]) +
        '<p>Scribe the bend lines 50 in from every edge; where they cross are the inside corners of the notches. Check the blank by its diagonals before cutting: √(400² + 300²) = 500 mm each way.</p>' +
        calc('Diagonal', '400 x² + 300 x² = √', 500)],
      ['gauge', 'A bevel and drill point gauge',
        '<p>The gauge is a template: angles cut into a small plate to check a bevel or a drill point. Mark each angle from a square edge with a protractor and check it against its partner.</p>' +
        steps([['Pipe bevel', 'A notch for a 37.5° bevel is 90 − 37.5 = <strong>52.5°</strong> from the face it rests on', '90 − 37.5 =', 52.5],
          ['Drill point', 'A general-purpose drill point is 118° included, so each lip is 118 ÷ 2 = <strong>59°</strong> from the drill axis', '118 ÷ 2 =', 59]])],
      ['try', 'Work it yourself', practice([
        ['Overall 2400; chain 600, 600, ?, 450. Missing dimension?', '2400 − 600 − 600 − 450 = <strong>750</strong>' + calc('Missing', '2400 − 600 − 600 − 450 =', 750)],
        ['A size is 1500 ± 3. Is 1496.5 acceptable?', 'Lower limit 1497. 1496.5 is under it: <strong>reject</strong>.' + calc('Lower limit', '1500 − 3 =', 1497)],
        ['A pan 500 × 250 base, 40 deep. Blank size?', '580 × 330 mm' + calc('Length', '500 + 2 × 40 =', 580)]])]
    ],
    sources: [outline('I3, I5 and A4')],
    script: `(function(){var $=function(i){return document.getElementById(i)};function go(){var s=+$('tlS').value,p=+$('tlP').value,m=+$('tlM').value,x=+$('tlX').value;var hi=s+p,lo=s-m;$('tlOut').textContent='Limits '+(+lo.toFixed(4))+' to '+(+hi.toFixed(4))+'. '+(x>=lo-1e-9&&x<=hi+1e-9?'Measured '+x+': accept.':'Measured '+x+': reject, '+(x<lo?'under by '+(+(lo-x).toFixed(4)):'over by '+(+(x-hi).toFixed(4)))+'.')}['tlS','tlP','tlM','tlX'].forEach(function(i){$(i).addEventListener('input',go)});go()})();`
  };

  /* ===================== Unit 13 ===================== */
  const col = 3 * 3.0 * 26.6, bpl = 3 * 0.3 * 0.3 * 0.02 * STEEL, wt = col + bpl, waste = wt * 1.10;
  const mat = waste * 2.0, lab = 3 * 2.5 * 65, cons = 3 * 1.2 * 9, ship = 150, total = mat + lab + cons + ship;
  const u12 = {
    file: 'unit-13-costing-three-columns.html', n: 13, title: 'Costing and estimating: three columns with base plates',
    goal: 'Take off the steel for a small job, find its weight, allow for wastage, and price the material, labour, consumables and shipping into a total.',
    refs: 'Outline competency I7: identify project costs (materials by weight and wastage, labour, consumables, transportation, lead time); calculate the cost of a simple fabrication; achievement: cost 3 structural columns complete with base plates, given project specifications and fixed costs.',
    sections: [
      ['spec', 'The job and the given costs',
        '<p>Three columns, each a W200x27 3.0 m long with a base plate PL 20 × 300 × 300 welded on one end. The rates below are <strong>practice figures for this exercise</strong>, standing in for the ones your instructor or the shop gives you; they are not current prices.</p>' +
        tab(['Item', 'Given'], [['Steel, supplied', '$2.00 per kg'], ['Wastage allowance', '10%'], ['Labour', '2.5 h per column at $65.00/h'], ['Consumables (rods, wire, gas, discs)', '1.2 kg per column at $9.00/kg'], ['Transportation', '$150.00 flat']])],
      ['take', 'Step 1: take off the steel',
        steps([['Columns', '3 × 3.0 m × 26.6 kg/m = ' + r(col, 1) + ' kg', '3 × 3 × 26.6 =', col],
          ['Base plates', '3 × 0.3 × 0.3 × 0.02 × 7850 = ' + r(bpl, 2) + ' kg', '3 × .3 × .3 × .02 × 7850 =', bpl],
          ['Total weight', r(col, 1) + ' + ' + r(bpl, 2) + ' = <strong>' + r(wt, 2) + ' kg</strong>', '3 × 3 × 26.6 + 3 × .3 × .3 × .02 × 7850 =', wt],
          ['With 10% wastage', r(wt, 2) + ' × 1.10 = <strong>' + r(waste, 2) + ' kg</strong> to buy', '281.79 × 1.1 =', waste]])],
      ['price', 'Step 2: price it',
        steps([['Material', r(waste, 2) + ' kg × $2.00 = $' + r(mat, 2).toFixed(2), '281.79 × 1.1 × 2 =', mat],
          ['Labour', '3 × 2.5 h × $65 = $' + r(lab, 2).toFixed(2), '3 × 2.5 × 65 =', lab],
          ['Consumables', '3 × 1.2 kg × $9 = $' + r(cons, 2).toFixed(2), '3 × 1.2 × 9 =', cons],
          ['Transportation', '$' + ship.toFixed(2), '', 0],
          ['Total', '$' + r(mat, 2).toFixed(2) + ' + $' + lab.toFixed(2) + ' + $' + cons.toFixed(2) + ' + $' + ship.toFixed(2) + ' = <strong>$' + r(total, 2).toFixed(2) + '</strong>', '619.938 + 487.5 + 32.4 + 150 =', total]]) +
        '<p>Lead time is not a cost on the sheet, but it goes on the quote: how long until the steel arrives and how long the work takes once it does.</p>'],
      ['try', 'Price it with your own rates',
        '<div class="wm-live"><div class="wm-in"><label>Columns <input type="number" id="cCn" value="3" min="1" step="1"></label><label>Column length, m <input type="number" id="cCl" value="3" step="any"></label><label>Column kg/m <input type="number" id="cCk" value="26.6" step="any"></label><label>Base plate, mm (t × w × l) <input type="text" id="cBp" value="20 x 300 x 300"></label><label>Wastage % <input type="number" id="cWa" value="10" step="any"></label><label>$/kg steel <input type="number" id="cPr" value="2" step="any"></label><label>Hours per column <input type="number" id="cHr" value="2.5" step="any"></label><label>$/h <input type="number" id="cRt" value="65" step="any"></label><label>Consumables, kg per column <input type="number" id="cCo" value="1.2" step="any"></label><label>$/kg consumables <input type="number" id="cCp" value="9" step="any"></label><label>Transportation $ <input type="number" id="cTr" value="150" step="any"></label></div><p id="cOut" class="wm-ans" aria-live="polite"></p></div>' +
        practice([['Same job, but four columns 3.6 m long. What does the steel weigh before wastage?', '4 × 3.6 × 26.6 + 4 × 14.13 = <strong>' + r(4 * 3.6 * 26.6 + 4 * 14.13, 2) + ' kg</strong>' + calc('Weight', '4 × 3.6 × 26.6 + 4 × 14.13 =', 4 * 3.6 * 26.6 + 4 * 14.13)]])]
    ],
    sources: [CISC, outline('I7')],
    script: `(function(){var $=function(i){return document.getElementById(i)},ids=['cCn','cCl','cCk','cBp','cWa','cPr','cHr','cRt','cCo','cCp','cTr'];function go(){var n=+$('cCn').value,b=$('cBp').value.split(/[x×*\\s]+/).filter(Boolean).map(Number);if(b.length!==3||b.some(function(x){return!(x>0)})||!(n>0)){$('cOut').textContent='Enter the columns and the plate as t x w x l in mm.';return}
var w=n*+$('cCl').value*+$('cCk').value+n*b[0]*b[1]*b[2]/1e9*7850,buy=w*(1+ +$('cWa').value/100),m=buy*+$('cPr').value,l=n*+$('cHr').value*+$('cRt').value,c=n*+$('cCo').value*+$('cCp').value,t=+$('cTr').value,T=m+l+c+t;
$('cOut').textContent='Steel '+w.toFixed(2)+' kg, buy '+buy.toFixed(2)+' kg · material $'+m.toFixed(2)+' · labour $'+l.toFixed(2)+' · consumables $'+c.toFixed(2)+' · transport $'+t.toFixed(2)+' · total $'+T.toFixed(2)}ids.forEach(function(i){$(i).addEventListener('input',go)});go()})();`
  };

  return [u2, u3, u4, u6, u8, u9, u10, u12];
};
