// Extracted from the English lab evidence page for reuse by localized routes.
export const tests = [
  {
    id: 'tensile-tear',
    tag: 'Incoming Material Lot · IQC',
    title: 'Tensile & Tear Resistance Test',
    reportNo: 'No. FL-TRT01',
    date: '2026-10-20',
    intro:
      'Incoming-lot verification of the 2700 g/m² double-layer drop-stitch fabric (15 cm wall, 1000D, 0.9 mm outer PVC) on the 5 kN universal testing machine at a constant 100 mm/min crosshead speed (23.0 °C / 50 %RH). The suite simulates the circumferential hoop tension of several tons of water on the pool wall and quantifies three structural margins: warp/weft breaking strength of the coated wall fabric, the ultimate limit of the internal polyester drop-stitch yarns, and tear-propagation resistance of the outer PVC layer.',
    matrix: [
      {
        item: 'Wall PVC tensile — warp (hoop direction)',
        spec: '≥ 2500 N',
        measured: 'Avg 3212.9 N (min 3185.2 N); clean mid-gauge break, no jaw slip',
        result: 'PASS',
      },
      {
        item: 'Wall PVC tensile — weft (vertical)',
        spec: '≥ 2200 N',
        measured: 'Avg 2917.8 N (min 2890.6 N); scrim intact, no yarn pull-out',
        result: 'PASS',
      },
      {
        item: 'Drop-stitch core yarn breaking limit',
        spec: '≥ 700 N',
        measured: 'Avg 930.6 N (min 918.4 N); uniform yarn snap, PVC skin intact',
        result: 'PASS',
      },
      {
        item: 'Outer PVC trapezoid tear resistance (warp / weft)',
        spec: '≥ 300 / 280 N',
        measured: 'Avg 399.1 / 361.1 N (peak 451.2 / 412.1 N); scrim arrests tear, no rapid split',
        result: 'PASS',
      },
    ],
    video: {
      src: '/videos/quality/felizbay-tensile-tear-test.mp4',
      poster: '/files/quality/photos/felizbay-tensile-01.webp',
      label: 'Tensile and tear resistance test video of the 2700g double-layer drop-stitch fabric',
      caption:
        'High-density drop-stitch tensile and tear test. Simulating tons of water pressure, tens of thousands of polyester fibers lock tight — staying intact even at peak load.',
    },
    photos: [
      {
        src: '/files/quality/photos/felizbay-tensile-01.webp',
        alt: 'Universal tensile testing machine stretching a cross-section sample of high-density drop-stitch fabric with thousands of white polyester fibers pulled taut between two thick PVC layers',
        caption:
          'Hoop-load simulation: the tensile machine stretches a drop-stitch cross-section — the dense white polyester yarns stay locked between the two PVC layers to the limit.',
      },
      {
        src: '/files/quality/photos/felizbay-tensile-02.webp',
        alt: 'Video still of the full tensile and tear resistance test run on the universal testing machine',
        caption: 'Full-run video still of the tensile & tear test on the WDW-5 universal testing machine.',
      },
      {
        src: '/files/quality/photos/felizbay-tensile-03.webp',
        alt: 'Load-displacement curve and peak force display captured during the drop-stitch tensile test',
        caption: 'Load–displacement curve with peak-force display from the test run.',
      },
      {
        src: '/files/quality/photos/felizbay-tensile-04.webp',
        alt: 'Post-test specimen break and tear-edge detail showing torn polyester fibers and arrested tear propagation',
        caption:
          'Post-test specimens: the break surface shows uniform fiber rupture and the tear edge shows scrim-arrested propagation.',
      },
    ],
    pdf: {
      name: 'Tensile & Tear Resistance Test Report',
      href: '/files/quality/felizbay-tensile-tear-report-fl-trt01.pdf',
      size: '0.7 MB',
      pages: '5 pages',
    },
  },
  {
    id: 'seam-peel',
    tag: 'Production Seam Coupons · IPQC',
    title: 'Seam Peel Strength Test',
    reportNo: 'No. FL-PST01',
    date: '2026-10-25',
    intro:
      'Fifty-millimetre strips cut across the high-frequency (HF) welded seams and hot-air reinforced edge tapes of the production run, peeled at 180° (T-peel) on the calibrated WDW-5 universal testing machine (28 °C / 43 %RH). The golden acceptance criterion is "substrate failure with zero seam separation": under peel load the PVC base material itself must tear while the fused weld interface stays 100 % intact. Any clean interfacial peel-off or cold-weld separation is a FAIL.',
    matrix: [
      {
        item: 'High-frequency welded seam (3 specimens)',
        spec: 'Substrate failure, zero seam separation',
        measured: 'Avg 319.1 N (min 312.7 N); base PVC ruptured, weld 100% intact',
        result: 'PASS',
      },
      {
        item: 'Hot-air reinforced edge tape (3 specimens)',
        spec: 'Substrate failure, zero seam separation',
        measured: 'Avg 286.5 N (min 279.7 N); base PVC ruptured, edge bond intact',
        result: 'PASS',
      },
    ],
    video: {
      src: '/videos/quality/felizbay-peel-strength-test.mp4',
      poster: '/files/quality/photos/felizbay-peel-01.webp',
      label: 'Seam peel strength test video of high-frequency welded and hot-air seams',
      caption:
        'Peel testing high-frequency and hot-air seams at 90 and 180 degrees. The gold standard? The PVC base tears apart — the weld never fails.',
    },
    photos: [
      {
        src: '/files/quality/photos/felizbay-peel-01.webp',
        alt: 'Universal tensile testing machine clamps gripping a T-shaped grey PVC strip with a high-frequency welded seam for a 180-degree peel test',
        caption:
          '180° T-peel setup: metal grips hold the T-shaped HF-welded strip while the coating tears at the edge — the central weld stays fused.',
      },
      {
        src: '/files/quality/photos/felizbay-peel-02.webp',
        alt: 'Continuous peel test video still showing the welded seam under sustained tensile load',
        caption: 'Continuous peel run: the seam stays intact under sustained load.',
      },
      {
        src: '/files/quality/photos/felizbay-peel-03.webp',
        alt: 'Peak force display close-up on the digital force gauge during the seam peel test',
        caption: 'Peak-force reading captured at the moment of substrate failure.',
      },
    ],
    pdf: {
      name: 'Seam Peel Strength Test Report',
      href: '/files/quality/felizbay-peel-strength-report-fl-pst01.pdf',
      size: '0.6 MB',
      pages: '5 pages',
    },
  },
  {
    id: 'burst',
    tag: 'Finished Pool · Safety Redundancy',
    title: 'Burst Pressure Test',
    reportNo: 'No. FL-BPT01',
    date: '2026-10-26',
    intro:
      'A finished pool (serial FL-RS50301T15-001, rated working pressure P0 = 5.0 PSI / 0.34 bar) was pressurized in the safety isolation bay until structural rupture, with the pressure-relief valve temporarily sealed for the destructive run. Acceptance requires the ultimate burst pressure Pmax to reach at least 3.0 × P0 (safety factor K ≥ 3.0) with no seam separation, valve blowout or delamination before the threshold.',
    matrix: [
      {
        item: 'Stage 1 · working pressure hold',
        spec: '1.0 × P0',
        measured: '5.0 PSI / 0.34 bar — 30 min; walls rigid and flat, zero leakage',
        result: 'PASS',
      },
      {
        item: 'Stage 2 · proof load hold',
        spec: '1.5 × P0',
        measured: '7.5 PSI / 0.52 bar — 30 min; stable, zero bulging or seam creep',
        result: 'PASS',
      },
      {
        item: 'Stage 3 · high load hold',
        spec: '2.0 × P0',
        measured: '10.0 PSI / 0.69 bar — 30 min; seams and valve bases intact',
        result: 'PASS',
      },
      {
        item: 'Stage 4 · 3× safety threshold',
        spec: '3.0 × P0',
        measured: '15.0 PSI / 1.03 bar — 10 min; walls taut, no delamination or air loss',
        result: 'PASS',
      },
      {
        item: 'Stage 5 · ultimate burst peak (Pmax)',
        spec: '≥ 3.0 × P0',
        measured: '18.5 PSI / 1.28 bar = 3.70 × P0; wall-fiber rupture, all seams intact',
        result: 'PASS',
      },
    ],
    video: {
      src: '/videos/quality/felizbay-burst-pressure-test.mp4',
      poster: '',
      label: 'Burst pressure test video of the finished drop-stitch pool',
      caption:
        'Burst pressure test: continuously pressurizing until rupture to record peak strength. Built over three times working pressure — ensuring total safety even under extreme heat expansion.',
    },
    photos: [],
    pdf: {
      name: 'Burst Pressure Test Report',
      href: '/files/quality/felizbay-burst-pressure-report-fl-bpt01.pdf',
      size: '0.6 MB',
      pages: '4 pages',
    },
  },
  {
    id: 'full-water',
    tag: 'Full-Water Structural Record',
    title: 'Full-Water Static Load & Dynamic Impact Test',
    reportNo: 'Video record',
    date: '2026-10-26',
    intro:
      'The structural counterpart of SOP Stage 3, recorded on the same batch: the pool is filled for days and checked with a laser level for wall alignment and deformation, then loaded dynamically — adults sitting on the rim and kids jumping — to prove real-world stability under full hydrostatic load. Air pressure alone cannot reproduce this: only several tons of standing water plus live loads on the rim show how the 15 cm drop-stitch wall behaves in service.',
    matrix: [
      {
        item: 'Multi-day full-water static load',
        spec: 'Wall alignment & zero deformation',
        measured: 'Laser-level check over days of full fill — walls stay plumb with no bulging',
        result: 'PASS',
      },
      {
        item: 'Rim load — adult seating',
        spec: 'No collapse under seated load',
        measured: 'Adult testers seated on the wall top edge — no deformation or fold collapse',
        result: 'PASS',
      },
      {
        item: 'Dynamic impact — kids jumping',
        spec: 'Rock-solid stability under impact',
        measured: 'Repeated jumping against the filled wall — structure stays stable with no failure',
        result: 'PASS',
      },
    ],
    video: {
      src: '/videos/quality/felizbay-full-water-load-impact-test.mp4',
      poster: '/files/quality/photos/felizbay-fullwater-01.webp',
      label: 'Full-water static load and dynamic impact test video of the filled drop-stitch pool',
      caption:
        'Static load and dynamic impact test. Filled for days to check wall alignment and deformation — plus adults sitting and kids jumping, proving rock-solid stability.',
    },
    photos: [
      {
        src: '/files/quality/photos/felizbay-fullwater-01.webp',
        alt: 'Filled drop-stitch pool with a quality inspector holding a laser level against the 15 cm wall while an adult tester sits on the pool rim without deformation',
        caption:
          'Laser-level verticality check on the filled pool: the green line confirms zero wall bulging while an adult sits on the rim edge.',
      },
    ],
    pdf: null,
  },
];
