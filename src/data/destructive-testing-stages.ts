// Extracted from the English SOP page for reuse by localized routes.
export const stage1 = [
  {
    name: 'Coating 180° Peel & Base Fabric Tear',
    method:
      '20 strips (250 × 50 mm) are cut from wall and floor, ≥50 mm away from any weld seam — 5 warp + 5 weft each. The airtight coating is pre-peeled 50 mm, clamped at 100 mm grip separation, and pulled at 100 mm/min over a 150 mm stroke. The mean peel force is taken from the middle 100 mm steady-state zone of the force curve.',
    criteria:
      'Mean peel strength ≥120 N/5 cm with a minimum valley ≥100 N/5 cm, and a cohesive failure interface: the base fabric must tear/frac rather than separate cleanly. A smooth sheet-like peel that leaves bare fabric is rejected as a fabric calendering or lamination defect.',
  },
  {
    name: 'Pressurized Single-Point Burst & Puncture Propagation',
    method:
      'Three 250 × 250 mm composite specimens are clamped in a Ø150 mm annular fixture and inflated to the model’s rated working pressure (Pw, per nameplate), held for 3 minutes with ≤0.1 PSI pressure drop. A hardened steel pin with a 1.0 mm hemispherical tip (simulating sharp gravel under a pool floor) is driven down at 50 mm/min until penetration.',
    criteria:
      'Peak puncture force ≥350 N, and total tear propagation along warp and weft ≤30 mm after puncture. Catastrophic bursting on first contact with tears across the fixture is rejected as insufficient high-tenacity yarn weight or a weave defect.',
  },
  {
    name: 'Low-Temperature Fold Cracking (-18°C)',
    method:
      'Three main-panel and three seam-corner specimens are soaked 4 hours at -18°C ± 2°C, folded 180° under a pre-cooled 5 kg weight for 60 seconds per direction (cross-fold), then conditioned at room temperature for 30 minutes, pressurized to 10 PSI and soap-solution checked at the crease intersection for 3 minutes.',
    criteria:
      'No stress-whitening crazing along the crease and zero air bubbles within 3 minutes. Cracks or micro-bubbles at the fold intersection are rejected as a substandard cold-resistant plasticizer formulation.',
  },
];

export const stage2 = [
  {
    name: '55°C / 1.5× Pw Creep & Yarn-Anchorage Endurance (48 h)',
    method:
      'A full finished unit is inflated to Pw at 23°C, marked with 10 crosshair thickness points (measured to 0.05 mm) and witness lines every 200 mm across all edge-binding seams, then placed in a 55°C ± 2°C environmental chamber and raised to 1.5× Pw (ramp ≤1.0 PSI/min) for 48 continuous hours. Pressure is logged every 4 hours; thickness and witness lines are re-checked every 12 hours.',
    criteria:
      'Wall-thickness expansion ≤10% at all points with no localized bulging, witness-line shift ≤1.0 mm, total pressure drop ≤8%, and zero seam leaks on a post-test soap check. Hemispherical bulges (>15% expansion) are diagnosed as poor drop-stitch dipping/coating anchorage; line slip >2.0 mm or lifted, leaking edge tape indicates insufficient welding temperature/speed or adhesive activation failure.',
  },
  {
    name: 'Step-Up Overpressure Burst Test',
    method:
      'The same unit, cooled back to 23°C, is placed inside an explosion-proof cage with all personnel ≥5 m behind blast shielding. Two high-speed cameras (≥240 fps) record the corner-seam and main-seam/valve zones. Pressure is raised to 1.5× Pw (held 5 min), then stepped up +2.0 PSI per stage with a 3-minute hold per step until structural rupture. Burst is recorded on a peak-hold gauge and the first failure point is located frame by frame from the footage.',
    criteria:
      'Ultimate burst pressure ≥2.5× Pw (≥3.0× Pw for premium models). Fracture forensics classify the cause: a seam that peels open cleanly with no fiber residue indicates a cold/weak weld; a clean brittle shear 1–2 mm along the weld edge indicates over-welding thermal damage; a center-panel rupture with mass fiber breakage confirms the fabric pressure limit was reached by design.',
  },
];

export const stage3 = [
  {
    name: '100% Overload Water Fill & 72-Hour Hydrostatic Deflection',
    method:
      'A brand-new unit is set on a level concrete floor with a 5 mm non-slip mat, inflated to Pw, and marked with 100 mm graduation lines on all four walls. A laser level records the initial top-edge position. The pool is filled to 100% of the maximum design waterline and left undisturbed for 72 hours, with air pressure re-trimmed morning and evening. Top-rim deflection and outward tilt angle are measured every 12 hours.',
    criteria:
      'Outward wall tilt ≤10° with no mid-wall buckling or overflow, and no stress whitening or delamination on the interior floor-to-wall seams after draining. Tilt >12° or overflow points to wall thickness that is too thin for the pool depth; interior seam whitening points to a missing internal triangular gusset.',
  },
  {
    name: '150 kg Rim Load & 500-Cycle Pendulum Wave Impact',
    method:
      'Refilled to the standard waterline at Pw, a 600 × 150 mm pad centered on the long wall carries three 50 kg ballast bags (150 kg, simulating two adults seated on the rim) for 60 minutes while depression depth and any fold buckling are monitored. Separately, a 50 kg cylindrical pendulum sandbag released from a 1.0 m horizontal offset strikes the interior wall 250 times at mid-wall and 250 times at a corner (15–20 cycles/min), then the unit — still filled — is held at 1.5× Pw for 60 minutes and soap-checked.',
    criteria:
      'No fold collapse under the 60-minute rim load; zero pressure drop and zero bubbles at corner joints with no binding separation after impact. A corner that leaks first is diagnosed as too small a corner radius (stress concentration) and triggers a tooling change to R ≥150 mm with double-layer corner reinforcement.',
  },
  {
    name: 'Valve & Drain Assembly Destructive Torque / Pull-Out',
    method:
      'With the unit inflated to Pw, a digital torque wrench and dedicated spline socket load the inflation-valve and drain-valve flanges clockwise and counterclockwise at ~5°/s until the flange peels, the housing fractures, or soap bubbles appear — peak torque is recorded. The drain assembly is then pulled vertically at 100 mm/min from a 400 × 400 mm clamped section until failure.',
    criteria:
      'Ultimate valve failure torque ≥25 N·m and axial drain pull-out ≥800 N. Early flange peel-off is traced to insufficient surface preparation (MEK wipe) or welding temperature between the rigid PVC fitting and the flexible fabric, or to a flange skirt that is too small (<25 mm).',
  },
];

export const matrix = [
  {
    failure: 'Localized hemispherical bulge; drop-stitch yarns pull out of the base fabric',
    owner: 'Material (IQC)',
    rootCause:
      'Low base-fabric weave density or insufficient calendering temperature/pressure preventing mechanical anchoring around the yarn roots.',
    capa: 'Fabric lot returned to the supplier with a single-yarn pull-out report required; base fabric density upgraded and resin impregnation optimized.',
  },
  {
    failure: 'Weld seam peels open cleanly with no fiber residue; witness-line slip >2 mm',
    owner: 'Process (IPQC)',
    rootCause:
      'Insufficient RF current or weld dwell time, low hot-air temperature with excessive travel speed, or adhesive applied outside its activation window.',
    capa: 'Machine temperature–pressure–speed window recalibrated and locked; first-article destructive seam peel (≥120 N/5 cm) required before mass production.',
  },
  {
    failure: 'Fabric fractures cleanly 1–2 mm along the weld edge with a brittle cross-section',
    owner: 'Process (IPQC)',
    rootCause:
      'Excessive RF output or insufficient cooling hold time, thermally degrading the edge PVC and the polyester yarns.',
    capa: 'RF output reduced and cooling hold extended; welding die edges inspected and radius-polished.',
  },
  {
    failure: 'Severe mid-wall outward bulge or overflow after 100% water fill (tilt >12°)',
    owner: 'Design (R&D)',
    rootCause: 'Wall thickness mismatched to water depth, leaving inadequate bending stiffness.',
    capa: 'Structural drawings revised to a thicker drop-stitch wall, or external strapping / frame support added for the same wall.',
  },
  {
    failure: '90° sharp corners burst or leak first under burst or impact testing',
    owner: 'Design (R&D)',
    rootCause:
      'Stress concentration at a right-angle vertex, with edge-binding tape prone to wrinkled weak welds at the bend.',
    capa: 'Cutting dies revised to generous rounded corners (R ≥150 mm) and curved double-layer reinforcement patches bonded inside and out.',
  },
  {
    failure: 'Interior floor-to-wall junction tears after hydrostatic loading',
    owner: 'Design (R&D)',
    rootCause:
      'Outward hydrostatic thrust plus floor friction create a peeling moment a single interior binding strip cannot sustain.',
    capa: 'A full-perimeter diagonal drop-stitch triangular gusset added to convert peel forces into axial fiber tension.',
  },
  {
    failure: 'Stress-whitening or bubbles at crease intersections after -18°C folding',
    owner: 'Material (IQC)',
    rootCause: 'PVC compound uses general-purpose plasticizers without sufficient low-temperature flexibility.',
    capa: 'Fabric mill reworks the plastisol with cold-resistant plasticizers, or the model moves to a cold-resistant TPU composite.',
  },
];

export const recordFields = [
  'Product model / specification',
  'Production lot / PO number',
  'Rated working pressure Pw',
  'Drop-stitch fabric supplier and roll number',
  'Coating and edge-tape lots, adhesive and hardener lots',
  'Welding machine ID / shift and operator badge',
  'Per-test measured values (peel force, puncture force, tear length, creep expansion, burst pressure, tilt angle, torque, pull-out)',
  'Per-item PASS/FAIL and overall lot disposition (release, or hold-and-CAPA)',
];
