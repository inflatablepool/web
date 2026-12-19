// Extracted from the English results page for reuse by localized routes.
export const matrix = [
  {
    stage: 'Stage 1 · Material',
    test: '1.1 Coating 180° peel & base-fabric tear',
    unit: 'Unit #1',
    spec: 'Mean ≥120 / trough ≥100 N/5cm',
    measured: 'Mean 136.5–149.4 / min 115.4 N/5cm, 100% cohesive fiber tear',
    result: 'PASS',
  },
  {
    stage: 'Stage 1 · Material',
    test: '1.2 Pressurized single-point puncture',
    unit: 'Unit #1',
    spec: 'Force ≥350 N; tear ≤30 mm',
    measured: 'Force 406.2–425.0 N; tear ≤18.2 mm, no burst',
    result: 'PASS',
  },
  {
    stage: 'Stage 1 · Material',
    test: '1.3 -18°C cold folding + leak check',
    unit: 'Unit #1',
    spec: 'Zero cracking; 0 bubbles for 3 min',
    measured: 'All 6 panel & seam cuts: 0 bubbles, no whitening',
    result: 'PASS',
  },
  {
    stage: 'Stage 2 · Process',
    test: '2.1 55°C / 1.5× Pw 48-hour creep',
    unit: 'Unit #2',
    spec: 'Expansion ≤10%; slip ≤1.0 mm',
    measured: 'Max expansion 5.2%; max slip 0.42 mm; pressure drop 3.3%',
    result: 'PASS',
  },
  {
    stage: 'Stage 2 · Process',
    test: '2.2 Step-up overpressure burst',
    unit: 'Unit #2',
    spec: 'Burst ≥2.5× Pw (20.0 PSI)',
    measured: 'Burst 25.4 PSI = 3.18× Pw, parent-panel rupture, all seams intact',
    result: 'PASS',
  },
  {
    stage: 'Stage 3 · Structure',
    test: '3.1 110% overload water fill, 72 h',
    unit: 'Unit #3',
    spec: 'Tilt ≤10°; zero inner-seam peel',
    measured: 'Max tilt 5.6°; seams & triangular gusset intact',
    result: 'PASS',
  },
  {
    stage: 'Stage 3 · Structure',
    test: '3.2 150 kg rim load & 500 pendulum impacts',
    unit: 'Unit #3',
    spec: 'No buckling; post-impact 1.5× Pw 1 h zero leak',
    measured: '11.8 mm depression, no buckling; 0.0 PSI drop, 0 bubbles',
    result: 'PASS',
  },
  {
    stage: 'Stage 3 · Structure',
    test: '3.3 Valve torque & drain pull-out',
    unit: 'Unit #3',
    spec: 'Torque ≥25 N·m; pull-out ≥800 N',
    measured: 'Torque 31.9–36.4 N·m; pull-out 1,185 N (+48%)',
    result: 'PASS',
  },
];

export const reports = [
  {
    name: 'Final Conclusion Report',
    doc: 'RPT-FB-QC-20261113-FINAL',
    desc: 'Full-process summary: consolidated 8-item matrix, safety-margin assessment per dimension, and the batch-release approval signature.',
    href: '/files/quality/dsp400-final-report-rpt-fb-qc-20261113.pdf',
    pages: '2 pages',
  },
  {
    name: 'Stage 1 — Raw Material & Fabric',
    doc: 'RPT-FB-QC-20261113-S1',
    desc: '20 peel specimens with per-specimen values, 3 pressurized puncture runs, 6 cold-fold cuts, and the material release disposition.',
    href: '/files/quality/dsp400-stage1-material-report-rpt-fb-qc-20261113.pdf',
    pages: '3 pages',
  },
  {
    name: 'Stage 2 — Process Limits & Burst',
    doc: 'RPT-FB-QC-20261113-S2',
    desc: '48-hour creep table across 10 monitored zones with witness-line slip values, plus the 8-step burst ladder with high-speed-video observations.',
    href: '/files/quality/dsp400-stage2-process-burst-report-rpt-fb-qc-20261113.pdf',
    pages: '3 pages',
  },
  {
    name: 'Stage 3 — Structural Validation',
    doc: 'RPT-FB-QC-20261113-S3',
    desc: '72-hour hydrostatic deflection log, rim load and 500-cycle impact results, and destructive valve torque / drain pull-out data.',
    href: '/files/quality/dsp400-stage3-structural-report-rpt-fb-qc-20261113.pdf',
    pages: '3 pages',
  },
];

export const photos = [
  {
    src: '/files/quality/photos/dsp400-material-04.webp',
    alt: 'Technician marking 250 x 50 mm warp and weft peel coupons on a drop-stitch panel and pre-peeling the PVC coating with a heat gun',
    caption: 'Test 1.1 specimen preparation: 250 × 50 mm coupons cut ≥50 mm away from welds, coating pre-peeled 50 mm',
  },
  {
    src: '/files/quality/photos/dsp400-material-05.webp',
    alt: 'Instron 5982 universal testing machine pulling a drop-stitch peel specimen at 100 mm per minute',
    caption: 'Test 1.1 peel run on the 5 kN universal testing machine (100 mm/min, 150 mm stroke)',
  },
  {
    src: '/files/quality/photos/dsp400-final-01.webp',
    alt: 'Post-peel specimens showing torn white polyester fibers left on the PVC coating — cohesive failure — next to a digital caliper',
    caption:
      'Test 1.1 failure interface: dense fiber residue on the coating backing = cohesive tear, not adhesive separation',
  },
  {
    src: '/files/quality/photos/dsp400-material-06.webp',
    alt: 'Pressurized 150 mm annular ring fixture holding a drop-stitch specimen at 8.0 PSI with the R1.0 mm puncture stylus mounted above',
    caption: 'Test 1.2 pressurized puncture rig: Ø150 mm ring fixture held at 8.0 PSI (0.1 PSI max hold drop)',
  },
  {
    src: '/files/quality/photos/dsp400-process-07.webp',
    alt: 'Digital caliper measuring wall thickness at witness alignment line W.A.L. #4 across the welded edge band',
    caption: 'Test 2.1 creep monitoring: thickness re-checks at crosshair points and witness lines every 12 h',
  },
  {
    src: '/files/quality/photos/dsp400-final-02.webp',
    alt: 'Inflatable pool locked inside a steel blast-containment cage with a remote burst-test console and a high-speed camera on a tripod',
    caption: 'Test 2.2 burst setup: remote pressurization from beyond the 5 m line, ≥240 fps cameras on the seams',
  },
  {
    src: '/files/quality/photos/dsp400-final-03.webp',
    alt: 'Pool filled beyond its rated waterline in a structural test bay with sandbags on the rim and a gantry-suspended pendulum weight',
    caption: 'Tests 3.1 / 3.2: 110% overload water fill, 150 kg rim pad load and the gantry pendulum rig',
  },
  {
    src: '/files/quality/photos/dsp400-structural-08.webp',
    alt: 'QC technician applying a digital torque wrench to the inflation valve flange of an inflated drop-stitch pool',
    caption: 'Test 3.3 destructive valve torque: CW/CCW loading at 5°/s until flange peel or housing fracture',
  },
];

export const pdfSizes: Record<string, string> = {
  '/files/quality/dsp400-final-report-rpt-fb-qc-20261113.pdf': '1.0 MB',
  '/files/quality/dsp400-stage1-material-report-rpt-fb-qc-20261113.pdf': '1.1 MB',
  '/files/quality/dsp400-stage2-process-burst-report-rpt-fb-qc-20261113.pdf': '0.8 MB',
  '/files/quality/dsp400-stage3-structural-report-rpt-fb-qc-20261113.pdf': '0.8 MB',
};
