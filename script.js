(function () {
  "use strict";

  /**
   * Generic illustrative backrest catalog for academic morphological comparison.
   * All dimensions are illustrative sample values only, not measured product specifications.
   * No patent ownership or legal protection is claimed or implied.
   */
  const BACKREST_FORMS = [
    {
      id: "traditional-wooden",
      code: "Form 01",
      name: "Traditional Wooden Backrest",
      category: "Framed Joinery Structure",
      shape:
        "Upright rectangular perimeter frame with a gently arched upper crest rail, straight vertical stiles, and a predominantly flat-to-shallow vertical profile.",
      shapeShort: "Framed upright & flat-to-shallow profile",
      dimensions: {
        heightMm: 460,
        widthMm: 420,
        thicknessMm: 24,
        contourDepthMm: 15,
        summary:
          "Height ~460 mm, Width ~420 mm, Frame Thickness ~24 mm, Arch/Contour Depth ~15 mm (Illustrative sample)"
      },
      material:
        "Solid hardwood or laminated timber members joined with mortise-and-tenon or dowel joints and sealed with clear finish.",
      materialShort: "Solid / laminated timber",
      pattern:
        "Evenly spaced vertical slats or spindles framed between top crest rail and lower horizontal rail, leaving open vertical gaps.",
      patternShort: "Vertical slatted / spindle array",
      visualCharacteristics:
        "Warm organic wood-grain texture, opaque solid structural members, exposed framing lines, and classical handcrafted proportion.",
      visualShort: "Opaque timber grain, framed geometry",
      supportBehavior:
        "Rigid structural support with negligible surface flex; posture relies on upright rail angle and solid slat spacing.",
      traits: {
        materialFamily: "natural-wood",
        contourProfile: "flat-upright",
        ventilation: "open-slats",
        surfaceContinuity: "slatted-framed",
        visualTransparency: "semi-open-gaps",
        flexBehavior: "rigid",
        heightTier: "mid-height"
      },
      svgMarkup: `
        <svg viewBox="0 0 280 220" role="img" aria-label="Illustrative diagram of a traditional wooden slatted backrest with upright side profile">
          <rect x="4" y="4" width="272" height="212" rx="6" fill="#fcfcfd" stroke="#e2e8f0" stroke-width="1"/>
          <!-- Dimension guides (illustrative) -->
          <line x1="28" y1="30" x2="28" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="24" y1="30" x2="32" y2="30" stroke="#64748b" stroke-width="1"/>
          <line x1="24" y1="178" x2="32" y2="178" stroke="#64748b" stroke-width="1"/>
          <text x="16" y="108" font-size="9" fill="#475569" text-anchor="middle" transform="rotate(-90 16 108)">H ~460</text>

          <line x1="48" y1="194" x2="172" y2="194" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="48" y1="190" x2="48" y2="198" stroke="#64748b" stroke-width="1"/>
          <line x1="172" y1="190" x2="172" y2="198" stroke="#64748b" stroke-width="1"/>
          <text x="110" y="206" font-size="9" fill="#475569" text-anchor="middle">W ~420 mm (Illustrative)</text>

          <!-- Wooden Backrest Front Elevation -->
          <!-- Left & Right Stiles -->
          <rect x="48" y="34" width="14" height="146" rx="2" fill="#c89d6c" stroke="#6b4423" stroke-width="1.5"/>
          <rect x="158" y="34" width="14" height="146" rx="2" fill="#c89d6c" stroke="#6b4423" stroke-width="1.5"/>
          <!-- Lower Rail -->
          <rect x="60" y="148" width="100" height="14" fill="#d4ab7c" stroke="#6b4423" stroke-width="1.5"/>
          <!-- Vertical Slats -->
          <rect x="74" y="48" width="12" height="100" fill="#deb98d" stroke="#6b4423" stroke-width="1.2"/>
          <rect x="94" y="46" width="12" height="102" fill="#deb98d" stroke="#6b4423" stroke-width="1.2"/>
          <rect x="114" y="46" width="12" height="102" fill="#deb98d" stroke="#6b4423" stroke-width="1.2"/>
          <rect x="134" y="48" width="12" height="100" fill="#deb98d" stroke="#6b4423" stroke-width="1.2"/>
          <!-- Subtle wood grain lines -->
          <line x1="80" y1="54" x2="80" y2="142" stroke="#9c6b3b" stroke-width="0.7" opacity="0.55"/>
          <line x1="100" y1="52" x2="100" y2="142" stroke="#9c6b3b" stroke-width="0.7" opacity="0.55"/>
          <line x1="120" y1="52" x2="120" y2="142" stroke="#9c6b3b" stroke-width="0.7" opacity="0.55"/>
          <line x1="140" y1="54" x2="140" y2="142" stroke="#9c6b3b" stroke-width="0.7" opacity="0.55"/>
          <!-- Arched Crest Rail -->
          <path d="M46,38 Q110,22 174,38 L174,52 Q110,40 46,52 Z" fill="#c89d6c" stroke="#6b4423" stroke-width="1.5"/>
          <!-- Joinery pegs -->
          <circle cx="55" cy="44" r="1.8" fill="#5a381b"/>
          <circle cx="165" cy="44" r="1.8" fill="#5a381b"/>
          <circle cx="55" cy="155" r="1.8" fill="#5a381b"/>
          <circle cx="165" cy="155" r="1.8" fill="#5a381b"/>

          <!-- Side Profile Inset -->
          <rect x="196" y="24" width="68" height="156" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="230" y="38" font-size="8.5" font-weight="700" fill="#334155" text-anchor="middle">PROFILE</text>
          <line x1="214" y1="50" x2="214" y2="165" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="2,2"/>
          <path d="M236,48 L232,162" stroke="#6b4423" stroke-width="6" stroke-linecap="round"/>
          <path d="M236,48 L232,162" stroke="#deb98d" stroke-width="3" stroke-linecap="round"/>
          <text x="230" y="175" font-size="8" fill="#475569" text-anchor="middle">Flat Upright</text>
        </svg>
      `
    },
    {
      id: "curved-ergonomic",
      code: "Form 02",
      name: "Curved Ergonomic Backrest",
      category: "Contoured Lumbar Shell",
      shape:
        "Anatomically contoured S-curve shell featuring a tapered upper thoracic zone, lateral wrap-around bolsters, and a pronounced convex lumbar projection.",
      shapeShort: "Anatomical S-curve lumbar shell",
      dimensions: {
        heightMm: 540,
        widthMm: 450,
        thicknessMm: 18,
        contourDepthMm: 55,
        summary:
          "Height ~540 mm, Width ~450 mm, Shell Thickness ~18 mm, Lumbar Contour Depth ~55 mm (Illustrative sample)"
      },
      material:
        "Molded polymer or layered composite internal shell faced with contoured foam cushioning and woven upholstery textile.",
      materialShort: "Molded shell + padded upholstery",
      pattern:
        "Continuous smooth contoured surface segmented by subtle horizontal lumbar relief seams and vertical side bolster stitching.",
      patternShort: "Continuous contoured surface with stitch lines",
      visualCharacteristics:
        "Sculpted organic silhouette, matte solid textile appearance, soft rounded perimeter edges, and full visual opacity.",
      visualShort: "Opaque sculpted matte contour",
      supportBehavior:
        "Targeted lumbar alignment with controlled upper-back shell flex and continuous full-surface pressure distribution.",
      traits: {
        materialFamily: "composite-upholstered",
        contourProfile: "s-curve-lumbar",
        ventilation: "closed-solid",
        surfaceContinuity: "continuous-shell",
        visualTransparency: "opaque",
        flexBehavior: "controlled-flex",
        heightTier: "high-back"
      },
      svgMarkup: `
        <svg viewBox="0 0 280 220" role="img" aria-label="Illustrative diagram of a curved ergonomic backrest with S-curve side profile">
          <rect x="4" y="4" width="272" height="212" rx="6" fill="#fcfcfd" stroke="#e2e8f0" stroke-width="1"/>
          <!-- Dimension guides (illustrative) -->
          <line x1="28" y1="22" x2="28" y2="180" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="24" y1="22" x2="32" y2="22" stroke="#64748b" stroke-width="1"/>
          <line x1="24" y1="180" x2="32" y2="180" stroke="#64748b" stroke-width="1"/>
          <text x="16" y="102" font-size="9" fill="#475569" text-anchor="middle" transform="rotate(-90 16 102)">H ~540</text>

          <line x1="44" y1="194" x2="176" y2="194" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="44" y1="190" x2="44" y2="198" stroke="#64748b" stroke-width="1"/>
          <line x1="176" y1="190" x2="176" y2="198" stroke="#64748b" stroke-width="1"/>
          <text x="110" y="206" font-size="9" fill="#475569" text-anchor="middle">W ~450 mm (Illustrative)</text>

          <!-- Ergonomic Shell Front Elevation -->
          <defs>
            <linearGradient id="ergoGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#355070"/>
              <stop offset="22%" stop-color="#4a6b8c"/>
              <stop offset="50%" stop-color="#5d81a4"/>
              <stop offset="78%" stop-color="#4a6b8c"/>
              <stop offset="100%" stop-color="#355070"/>
            </linearGradient>
          </defs>
          <path d="M68,24 Q110,18 152,24 C164,26 168,52 164,84 C160,112 174,132 174,154 C174,170 158,178 140,178 L80,178 C62,178 46,170 46,154 C46,132 60,112 56,84 C52,52 56,26 68,24 Z"
                fill="url(#ergoGrad)" stroke="#1e293b" stroke-width="1.5"/>
          <!-- Lumbar & bolster contour lines -->
          <path d="M74,36 C70,74 72,118 68,166" fill="none" stroke="#dbeafe" stroke-width="1.1" stroke-dasharray="4,2" opacity="0.8"/>
          <path d="M146,36 C150,74 148,118 152,166" fill="none" stroke="#dbeafe" stroke-width="1.1" stroke-dasharray="4,2" opacity="0.8"/>
          <path d="M60,126 Q110,114 160,126" fill="none" stroke="#1e293b" stroke-width="1.2" opacity="0.65"/>
          <path d="M54,146 Q110,136 166,146" fill="none" stroke="#dbeafe" stroke-width="1" opacity="0.7"/>
          <!-- Spine stem hint -->
          <rect x="103" y="178" width="14" height="10" fill="#475569" stroke="#1e293b" stroke-width="1"/>

          <!-- Side Profile Inset -->
          <rect x="196" y="24" width="68" height="156" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="230" y="38" font-size="8.5" font-weight="700" fill="#334155" text-anchor="middle">PROFILE</text>
          <line x1="216" y1="48" x2="216" y2="165" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="2,2"/>
          <!-- S-curve -->
          <path d="M236,48 C242,72 238,94 224,116 C214,132 222,150 232,162" fill="none" stroke="#1e293b" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M236,48 C242,72 238,94 224,116 C214,132 222,150 232,162" fill="none" stroke="#5d81a4" stroke-width="3.2" stroke-linecap="round"/>
          <text x="230" y="175" font-size="8" fill="#475569" text-anchor="middle">S-Curve</text>
        </svg>
      `
    },
    {
      id: "mesh-office",
      code: "Form 03",
      name: "Mesh Office Chair Backrest",
      category: "Tensioned Perimeter Suspension",
      shape:
        "Tapered structural outer frame supporting a tensioned suspension membrane with gentle concave upper cradle and integrated lumbar support band.",
      shapeShort: "Perimeter frame with tensioned curve",
      dimensions: {
        heightMm: 560,
        widthMm: 470,
        thicknessMm: 28,
        contourDepthMm: 45,
        summary:
          "Height ~560 mm, Width ~470 mm, Frame Thickness ~28 mm, Tension Arc Depth ~45 mm (Illustrative sample)"
      },
      material:
        "Elastomeric polyester/nylon woven mesh stretched under tension across a reinforced polymer or die-cast frame.",
      materialShort: "Elastomeric woven mesh + polymer frame",
      pattern:
        "Uniform fine interlaced micro-grid weave spanning the interior aperture, bordered by a continuous solid rim and horizontal lumbar strap.",
      patternShort: "Fine interlaced micro-grid weave",
      visualCharacteristics:
        "Semi-transparent breathable appearance, high visual lightness, crisp structural contrast between solid dark frame and porous woven center.",
      visualShort: "Semi-transparent grid, crisp outer frame",
      supportBehavior:
        "Adaptive tensioned membrane conforms dynamically to torso load while providing continuous high-rate airflow.",
      traits: {
        materialFamily: "polymer-elastomer",
        contourProfile: "tension-lumbar-arc",
        ventilation: "high-breathable-mesh",
        surfaceContinuity: "framed-membrane",
        visualTransparency: "semi-transparent",
        flexBehavior: "elastic-tension",
        heightTier: "high-back"
      },
      svgMarkup: `
        <svg viewBox="0 0 280 220" role="img" aria-label="Illustrative diagram of a mesh office chair backrest with tensioned arc side profile">
          <rect x="4" y="4" width="272" height="212" rx="6" fill="#fcfcfd" stroke="#e2e8f0" stroke-width="1"/>
          <defs>
            <pattern id="meshGridPattern" width="6" height="6" patternUnits="userSpaceOnUse">
              <rect width="6" height="6" fill="#eef4f6"/>
              <path d="M 6 0 L 0 0 0 6" fill="none" stroke="#5b7a8c" stroke-width="0.9"/>
              <path d="M 0 0 L 6 6" fill="none" stroke="#8aa3b2" stroke-width="0.45"/>
            </pattern>
          </defs>

          <!-- Dimension guides (illustrative) -->
          <line x1="28" y1="20" x2="28" y2="180" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="24" y1="20" x2="32" y2="20" stroke="#64748b" stroke-width="1"/>
          <line x1="24" y1="180" x2="32" y2="180" stroke="#64748b" stroke-width="1"/>
          <text x="16" y="100" font-size="9" fill="#475569" text-anchor="middle" transform="rotate(-90 16 100)">H ~560</text>

          <line x1="42" y1="194" x2="178" y2="194" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="42" y1="190" x2="42" y2="198" stroke="#64748b" stroke-width="1"/>
          <line x1="178" y1="190" x2="178" y2="198" stroke="#64748b" stroke-width="1"/>
          <text x="110" y="206" font-size="9" fill="#475569" text-anchor="middle">W ~470 mm (Illustrative)</text>

          <!-- Outer Perimeter Frame -->
          <path d="M62,22 Q110,16 158,22 C172,24 176,48 172,82 C169,112 174,140 168,164 C164,174 152,178 136,178 L84,178 C68,178 56,174 52,164 C46,140 51,112 48,82 C44,48 48,24 62,22 Z"
                fill="#2d3748" stroke="#1a202c" stroke-width="1.5"/>
          <!-- Inner Mesh Membrane -->
          <path d="M68,31 Q110,26 152,31 C162,33 165,54 162,84 C159,110 163,136 158,158 C155,166 146,169 134,169 L86,169 C74,169 65,166 62,158 C57,136 61,110 58,84 C55,54 58,33 68,31 Z"
                fill="url(#meshGridPattern)" stroke="#475569" stroke-width="1"/>
          <!-- Lumbar Support Cross Band -->
          <path d="M58,128 Q110,120 162,128 L161,140 Q110,132 59,140 Z"
                fill="#334155" fill-opacity="0.72" stroke="#1e293b" stroke-width="1"/>
          <!-- Frame stem -->
          <rect x="102" y="178" width="16" height="10" fill="#2d3748" stroke="#1a202c" stroke-width="1"/>

          <!-- Side Profile Inset -->
          <rect x="196" y="24" width="68" height="156" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="230" y="38" font-size="8.5" font-weight="700" fill="#334155" text-anchor="middle">PROFILE</text>
          <line x1="216" y1="48" x2="216" y2="165" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="2,2"/>
          <!-- Frame + tensioned arc -->
          <path d="M238,48 C242,76 236,104 226,128 C220,142 224,154 232,162" fill="none" stroke="#2d3748" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M235,52 Q226,106 230,158" fill="none" stroke="#5b7a8c" stroke-width="1.8" stroke-dasharray="2,2"/>
          <text x="230" y="175" font-size="8" fill="#475569" text-anchor="middle">Tension Arc</text>
        </svg>
      `
    },
    {
      id: "perforated-plastic",
      code: "Form 04",
      name: "Perforated Plastic Backrest",
      category: "Monolithic Molded Shell",
      shape:
        "Single-piece rounded shell with mild waist taper, gentle lateral wrap-around curvature, and a single-curve vertical flexion profile.",
      shapeShort: "Rounded monolithic single-curve shell",
      dimensions: {
        heightMm: 430,
        widthMm: 440,
        thicknessMm: 8,
        contourDepthMm: 35,
        summary:
          "Height ~430 mm, Width ~440 mm, Wall Thickness ~8 mm, Shell Curve Depth ~35 mm (Illustrative sample)"
      },
      material:
        "Injection-molded polypropylene (PP) or glass-reinforced thermoplastic polymer in a unified single-piece casting.",
      materialShort: "Injection-molded polypropylene",
      pattern:
        "Repeating geometric matrix of uniform circular perforations concentrated across the central thoracic and lumbar zone inside a solid rim.",
      patternShort: "Geometric circular perforation matrix",
      visualCharacteristics:
        "Clean monochromatic satin polymer finish, crisp repeating circular apertures, lightweight monolithic silhouette, and seamless edges.",
      visualShort: "Monochromatic satin shell with hole grid",
      supportBehavior:
        "Moderate elastic shell flexion under lean pressure paired with passive heat dissipation through molded perforations.",
      traits: {
        materialFamily: "polymer-elastomer",
        contourProfile: "single-curve-wrap",
        ventilation: "perforated-vents",
        surfaceContinuity: "perforated-monolith",
        visualTransparency: "semi-open-holes",
        flexBehavior: "controlled-flex",
        heightTier: "mid-height"
      },
      svgMarkup: `
        <svg viewBox="0 0 280 220" role="img" aria-label="Illustrative diagram of a perforated plastic backrest with single-curve side profile">
          <rect x="4" y="4" width="272" height="212" rx="6" fill="#fcfcfd" stroke="#e2e8f0" stroke-width="1"/>
          <!-- Dimension guides (illustrative) -->
          <line x1="28" y1="36" x2="28" y2="176" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="24" y1="36" x2="32" y2="36" stroke="#64748b" stroke-width="1"/>
          <line x1="24" y1="176" x2="32" y2="176" stroke="#64748b" stroke-width="1"/>
          <text x="16" y="106" font-size="9" fill="#475569" text-anchor="middle" transform="rotate(-90 16 106)">H ~430</text>

          <line x1="46" y1="194" x2="174" y2="194" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="46" y1="190" x2="46" y2="198" stroke="#64748b" stroke-width="1"/>
          <line x1="174" y1="190" x2="174" y2="198" stroke="#64748b" stroke-width="1"/>
          <text x="110" y="206" font-size="9" fill="#475569" text-anchor="middle">W ~440 mm (Illustrative)</text>

          <!-- Monolithic Molded Shell -->
          <path d="M62,36 Q110,30 158,36 C170,38 174,52 172,74 L166,148 C164,166 152,176 134,176 L86,176 C68,176 56,166 54,148 L48,74 C46,52 50,38 62,36 Z"
                fill="#528278" stroke="#234740" stroke-width="1.5"/>
          <!-- Subtle rim bevel -->
          <path d="M66,43 Q110,38 154,43 C162,45 164,55 163,74 L158,144 C156,158 148,167 132,167 L88,167 C72,167 64,158 62,144 L57,74 C56,55 58,45 66,43 Z"
                fill="none" stroke="#8cbab0" stroke-width="1" opacity="0.7"/>

          <!-- Perforation Matrix (7 rows x 7 cols) -->
          <g fill="#f8fafc" stroke="#234740" stroke-width="0.9">
            <!-- Row 1 -->
            <circle cx="74" cy="58" r="3.4"/><circle cx="86" cy="58" r="3.4"/><circle cx="98" cy="58" r="3.4"/><circle cx="110" cy="58" r="3.4"/><circle cx="122" cy="58" r="3.4"/><circle cx="134" cy="58" r="3.4"/><circle cx="146" cy="58" r="3.4"/>
            <!-- Row 2 -->
            <circle cx="74" cy="72" r="3.4"/><circle cx="86" cy="72" r="3.4"/><circle cx="98" cy="72" r="3.4"/><circle cx="110" cy="72" r="3.4"/><circle cx="122" cy="72" r="3.4"/><circle cx="134" cy="72" r="3.4"/><circle cx="146" cy="72" r="3.4"/>
            <!-- Row 3 -->
            <circle cx="74" cy="86" r="3.4"/><circle cx="86" cy="86" r="3.4"/><circle cx="98" cy="86" r="3.4"/><circle cx="110" cy="86" r="3.4"/><circle cx="122" cy="86" r="3.4"/><circle cx="134" cy="86" r="3.4"/><circle cx="146" cy="86" r="3.4"/>
            <!-- Row 4 -->
            <circle cx="74" cy="100" r="3.4"/><circle cx="86" cy="100" r="3.4"/><circle cx="98" cy="100" r="3.4"/><circle cx="110" cy="100" r="3.4"/><circle cx="122" cy="100" r="3.4"/><circle cx="134" cy="100" r="3.4"/><circle cx="146" cy="100" r="3.4"/>
            <!-- Row 5 -->
            <circle cx="74" cy="114" r="3.4"/><circle cx="86" cy="114" r="3.4"/><circle cx="98" cy="114" r="3.4"/><circle cx="110" cy="114" r="3.4"/><circle cx="122" cy="114" r="3.4"/><circle cx="134" cy="114" r="3.4"/><circle cx="146" cy="114" r="3.4"/>
            <!-- Row 6 -->
            <circle cx="74" cy="128" r="3.4"/><circle cx="86" cy="128" r="3.4"/><circle cx="98" cy="128" r="3.4"/><circle cx="110" cy="128" r="3.4"/><circle cx="122" cy="128" r="3.4"/><circle cx="134" cy="128" r="3.4"/><circle cx="146" cy="128" r="3.4"/>
            <!-- Row 7 -->
            <circle cx="86" cy="142" r="3.4"/><circle cx="98" cy="142" r="3.4"/><circle cx="110" cy="142" r="3.4"/><circle cx="122" cy="142" r="3.4"/><circle cx="134" cy="142" r="3.4"/>
          </g>

          <!-- Side Profile Inset -->
          <rect x="196" y="24" width="68" height="156" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="230" y="38" font-size="8.5" font-weight="700" fill="#334155" text-anchor="middle">PROFILE</text>
          <line x1="216" y1="48" x2="216" y2="165" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="2,2"/>
          <!-- Single gentle curve -->
          <path d="M236,56 Q224,110 232,160" fill="none" stroke="#234740" stroke-width="5" stroke-linecap="round"/>
          <path d="M236,56 Q224,110 232,160" fill="none" stroke="#528278" stroke-width="2.4" stroke-linecap="round"/>
          <text x="230" y="175" font-size="8" fill="#475569" text-anchor="middle">Single Curve</text>
        </svg>
      `
    }
  ];

  // Application state
  const state = {
    designAId: "",
    designBId: ""
  };

  // DOM references
  const selectDesignA = document.getElementById("select-design-a");
  const selectDesignB = document.getElementById("select-design-b");
  const swapBtn = document.getElementById("swap-btn");
  const compareBtn = document.getElementById("compare-btn");
  const resetBtn = document.getElementById("reset-btn");
  const summaryResetBtn = document.getElementById("summary-reset-btn");
  const selectionStatus = document.getElementById("selection-status");
  const backrestGrid = document.getElementById("backrest-grid");

  const emptyComparisonState = document.getElementById("empty-comparison-state");
  const comparisonWorkspace = document.getElementById("comparison-workspace");
  const sideBySideGrid = document.getElementById("side-by-side-grid");
  const thDesignA = document.getElementById("th-design-a");
  const thDesignB = document.getElementById("th-design-b");
  const comparisonTableBody = document.getElementById("comparison-table-body");
  const similaritiesList = document.getElementById("similarities-list");
  const differencesList = document.getElementById("differences-list");
  const summaryContent = document.getElementById("summary-content");

  function getFormById(id) {
    return BACKREST_FORMS.find((form) => form.id === id) || null;
  }

  function getScopedSvg(form, scope) {
    return form.svgMarkup
      .replace(/ergoGrad/g, `ergoGrad-${scope}`)
      .replace(/meshGridPattern/g, `meshGridPattern-${scope}`);
  }

  function populateDropdowns() {
    BACKREST_FORMS.forEach((form) => {
      const optA = document.createElement("option");
      optA.value = form.id;
      optA.textContent = form.name;
      selectDesignA.appendChild(optA);

      const optB = document.createElement("option");
      optB.value = form.id;
      optB.textContent = form.name;
      selectDesignB.appendChild(optB);
    });
  }

  function assignSlot(slot, formId) {
    if (slot === "A") {
      if (state.designAId === formId) {
        state.designAId = "";
      } else {
        if (state.designBId === formId) {
          state.designBId = state.designAId;
        }
        state.designAId = formId;
      }
    } else if (slot === "B") {
      if (state.designBId === formId) {
        state.designBId = "";
      } else {
        if (state.designAId === formId) {
          state.designAId = state.designBId;
        }
        state.designBId = formId;
      }
    }
    render();
  }

  function handleDropdownChange(slot, value) {
    if (slot === "A") {
      if (value && value === state.designBId) {
        state.designBId = state.designAId;
      }
      state.designAId = value;
    } else {
      if (value && value === state.designAId) {
        state.designAId = state.designBId;
      }
      state.designBId = value;
    }
    render();
  }

  function swapDesigns() {
    if (!state.designAId || !state.designBId) {
      return;
    }
    const prevA = state.designAId;
    state.designAId = state.designBId;
    state.designBId = prevA;
    render();
  }

  function resetAll(scrollToCatalog) {
    state.designAId = "";
    state.designBId = "";
    render();
    selectionStatus.textContent =
      "Selection reset. Choose any two backrest forms to compare (0 of 2 selected).";
    if (scrollToCatalog) {
      const catalogSection = document.getElementById("catalog-section");
      if (catalogSection) {
        catalogSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function renderCards() {
    backrestGrid.innerHTML = "";

    BACKREST_FORMS.forEach((form) => {
      const isA = state.designAId === form.id;
      const isB = state.designBId === form.id;

      const card = document.createElement("article");
      card.className = "backrest-card";
      card.setAttribute("role", "listitem");
      if (isA) card.classList.add("is-design-a");
      if (isB) card.classList.add("is-design-b");

      let badgeHtml = '<span class="slot-badge badge-none">Available</span>';
      if (isA) badgeHtml = '<span class="slot-badge badge-a">Selected: Design A</span>';
      if (isB) badgeHtml = '<span class="slot-badge badge-b">Selected: Design B</span>';

      card.innerHTML = `
        <div class="card-top-bar">
          <span class="form-code">${form.code}</span>
          ${badgeHtml}
        </div>
        <div class="card-illustration">${getScopedSvg(form, `card-${form.id}`)}</div>
        <h3 class="card-title">${form.name}</h3>
        <p class="card-category">${form.category}</p>
        <ul class="card-specs">
          <li><strong>Shape:</strong> ${form.shapeShort}</li>
          <li><strong>Material:</strong> ${form.materialShort}</li>
          <li><strong>Pattern:</strong> ${form.patternShort}</li>
          <li><strong>Sample Size*:</strong> ${form.dimensions.heightMm} &times; ${form.dimensions.widthMm} mm</li>
        </ul>
        <div class="card-actions">
          <button type="button" class="btn btn-secondary btn-sm btn-slot-a ${isA ? "is-active" : ""}" data-slot="A" data-id="${form.id}">
            ${isA ? "Remove A" : "Select as A"}
          </button>
          <button type="button" class="btn btn-secondary btn-sm btn-slot-b ${isB ? "is-active" : ""}" data-slot="B" data-id="${form.id}">
            ${isB ? "Remove B" : "Select as B"}
          </button>
        </div>
      `;

      backrestGrid.appendChild(card);
    });
  }

  function buildComparisonData(a, b) {
    const heightDiff = Math.abs(a.dimensions.heightMm - b.dimensions.heightMm);
    const widthDiff = Math.abs(a.dimensions.widthMm - b.dimensions.widthMm);
    const thicknessDiff = Math.abs(a.dimensions.thicknessMm - b.dimensions.thicknessMm);
    const depthDiff = Math.abs(a.dimensions.contourDepthMm - b.dimensions.contourDepthMm);

    // Table rows with status badges: similar | partial | distinct
    const shapeAlignment =
      a.traits.contourProfile === b.traits.contourProfile
        ? { label: "Similar", cls: "alignment-similar" }
        : a.traits.heightTier === b.traits.heightTier
        ? { label: "Partial", cls: "alignment-partial" }
        : { label: "Distinct", cls: "alignment-distinct" };

    const dimAlignment =
      heightDiff <= 35 && widthDiff <= 35
        ? { label: "Similar Envelope", cls: "alignment-similar" }
        : heightDiff <= 90 && widthDiff <= 45
        ? { label: "Moderate Delta", cls: "alignment-partial" }
        : { label: "Distinct Envelope", cls: "alignment-distinct" };

    const materialAlignment =
      a.traits.materialFamily === b.traits.materialFamily
        ? { label: "Shared Class", cls: "alignment-partial" }
        : { label: "Distinct", cls: "alignment-distinct" };

    const patternAlignment =
      (a.traits.ventilation !== "closed-solid" && b.traits.ventilation !== "closed-solid")
        ? { label: "Both Ventilated", cls: "alignment-partial" }
        : { label: "Distinct", cls: "alignment-distinct" };

    const visualAlignment =
      a.traits.visualTransparency === b.traits.visualTransparency
        ? { label: "Similar", cls: "alignment-similar" }
        : (a.traits.visualTransparency !== "opaque" && b.traits.visualTransparency !== "opaque")
        ? { label: "Both Open/Light", cls: "alignment-partial" }
        : { label: "Distinct", cls: "alignment-distinct" };

    const supportAlignment =
      a.traits.flexBehavior === b.traits.flexBehavior
        ? { label: "Similar Flex", cls: "alignment-similar" }
        : { label: "Distinct", cls: "alignment-distinct" };

    const tableRows = [
      {
        criterion: "Form Category",
        valA: a.category,
        valB: b.category,
        alignment:
          a.traits.surfaceContinuity === b.traits.surfaceContinuity
            ? { label: "Similar", cls: "alignment-similar" }
            : { label: "Distinct", cls: "alignment-distinct" }
      },
      {
        criterion: "Shape & Profile",
        valA: a.shape,
        valB: b.shape,
        alignment: shapeAlignment
      },
      {
        criterion: "Dimensions (Illustrative Sample)*",
        valA: a.dimensions.summary,
        valB: b.dimensions.summary,
        alignment: dimAlignment
      },
      {
        criterion: "Material",
        valA: a.material,
        valB: b.material,
        alignment: materialAlignment
      },
      {
        criterion: "Surface Pattern",
        valA: a.pattern,
        valB: b.pattern,
        alignment: patternAlignment
      },
      {
        criterion: "Visual Characteristics",
        valA: a.visualCharacteristics,
        valB: b.visualCharacteristics,
        alignment: visualAlignment
      },
      {
        criterion: "Support & Flexion",
        valA: a.supportBehavior,
        valB: b.supportBehavior,
        alignment: supportAlignment
      }
    ];

    // Similarities calculation
    const similarities = [];

    similarities.push(
      `<strong>Functional Envelope:</strong> Both backrests share a comparable illustrative width range (${a.dimensions.widthMm} mm vs. ${b.dimensions.widthMm} mm; difference of ${widthDiff} mm) tailored to average seated shoulder/torso breadth.`
    );

    if (a.traits.heightTier === b.traits.heightTier) {
      similarities.push(
        `<strong>Vertical Reach Tier:</strong> Both belong to the ${a.traits.heightTier === "high-back" ? "high-back thoracic" : "mid-back"} height class (${a.dimensions.heightMm} mm vs. ${b.dimensions.heightMm} mm illustrative height), addressing a similar spinal region.`
      );
    }

    if (a.traits.materialFamily === b.traits.materialFamily) {
      similarities.push(
        `<strong>Polymer Material Lineage:</strong> Both rely primarily on engineered synthetic polymers rather than natural timber, enabling consistent industrial molding or tensioned frame assembly.`
      );
    }

    if (a.traits.ventilation !== "closed-solid" && b.traits.ventilation !== "closed-solid") {
      similarities.push(
        `<strong>Passive Airflow Geometry:</strong> Both incorporate open apertures in their surface pattern (${a.patternShort.toLowerCase()} vs. ${b.patternShort.toLowerCase()}) that permit air circulation and reduce heat retention.`
      );
    }

    if (
      (a.id === "traditional-wooden" && b.id === "curved-ergonomic") ||
      (b.id === "traditional-wooden" && a.id === "curved-ergonomic")
    ) {
      similarities.push(
        `<strong>Solid Member Appearance:</strong> Both use predominantly opaque structural components (timber rails/slats vs. solid upholstered shell) rather than thin transparent mesh.`
      );
    }

    if (
      (a.id === "traditional-wooden" && b.id === "mesh-office") ||
      (b.id === "traditional-wooden" && a.id === "mesh-office")
    ) {
      similarities.push(
        `<strong>Perimeter-Framed Construction:</strong> Both separate the outer load-bearing perimeter frame from the interior support zone (framed wooden slats vs. perimeter-tensioned mesh).`
      );
    }

    if (a.traits.flexBehavior === b.traits.flexBehavior) {
      similarities.push(
        `<strong>Controlled Shell Flexion:</strong> Both exhibit controlled structural give under upper-body lean without relying on an elastic woven suspension membrane.`
      );
    }

    if (
      (a.id === "curved-ergonomic" && b.id === "perforated-plastic") ||
      (b.id === "curved-ergonomic" && a.id === "perforated-plastic")
    ) {
      similarities.push(
        `<strong>Continuous Shell Boundary:</strong> Both employ a unified curved shell silhouette with rounded edges and an absence of exposed multi-part joinery.`
      );
    }

    if (
      (a.id === "curved-ergonomic" && b.id === "mesh-office") ||
      (b.id === "curved-ergonomic" && a.id === "mesh-office")
    ) {
      similarities.push(
        `<strong>Dedicated Lumbar Shaping:</strong> Both explicitly integrate lower-back lumbar support curvature to promote neutral spinal alignment during prolonged desk work.`
      );
    }

    // Differences calculation
    const differences = [];

    differences.push(
      `<strong>Shape &amp; Side Profile:</strong> ${a.name} uses a <em>${a.shapeShort.toLowerCase()}</em> (contour depth ~${a.dimensions.contourDepthMm} mm), whereas ${b.name} adopts a <em>${b.shapeShort.toLowerCase()}</em> (contour depth ~${b.dimensions.contourDepthMm} mm).`
    );

    differences.push(
      `<strong>Illustrative Dimensional Delta:</strong> They differ by ${heightDiff} mm in illustrative height (${a.dimensions.heightMm} mm vs. ${b.dimensions.heightMm} mm) and ${thicknessDiff} mm in cross-sectional wall/frame thickness (${a.dimensions.thicknessMm} mm vs. ${b.dimensions.thicknessMm} mm), with a ${depthDiff} mm contrast in curvature depth.`
    );

    differences.push(
      `<strong>Material Composition:</strong> ${a.name} is constructed from ${a.materialShort.toLowerCase()}, while ${b.name} is fabricated using ${b.materialShort.toLowerCase()}.`
    );

    differences.push(
      `<strong>Surface Pattern Strategy:</strong> ${a.name} features a ${a.patternShort.toLowerCase()}, contrasting with the ${b.patternShort.toLowerCase()} of ${b.name}.`
    );

    differences.push(
      `<strong>Visual Characteristics:</strong> ${a.name} presents ${a.visualShort.toLowerCase()}, whereas ${b.name} conveys ${b.visualShort.toLowerCase()}.`
    );

    // Academic summary synthesis
    const summaryParagraph1 = `Comparing the <strong>${a.name}</strong> and the <strong>${b.name}</strong> highlights how backrest form evolves around material capability and structural intent. In terms of profile geometry, the ${a.name} exhibits a ${a.shapeShort.toLowerCase()}, while the ${b.name} relies on a ${b.shapeShort.toLowerCase()}, resulting in an illustrative contour depth difference of ${depthDiff} mm.`;

    const summaryParagraph2 = `Materially and visually, the comparison contrasts ${a.materialShort.toLowerCase()} (${a.patternShort.toLowerCase()}) against ${b.materialShort.toLowerCase()} (${b.patternShort.toLowerCase()}). ${
      a.traits.ventilation !== "closed-solid" && b.traits.ventilation !== "closed-solid"
        ? "Both designs introduce open surface geometry for airflow, though they achieve porosity through completely different fabrication patterns."
        : a.traits.ventilation === "closed-solid" && b.traits.ventilation !== "closed-solid"
        ? `Whereas the ${a.name} prioritizes continuous upholstered surface contact, the ${b.name} trades surface continuity for passive ventilation.`
        : b.traits.ventilation === "closed-solid" && a.traits.ventilation !== "closed-solid"
        ? `Whereas the ${b.name} prioritizes continuous upholstered surface contact, the ${a.name} trades surface continuity for passive ventilation.`
        : "Neither relies on micro-perforations, resulting in distinct structural rhythms."
    } All dimensional comparisons remain strictly illustrative for academic study under VTU BRMK557.`;

    return {
      tableRows,
      similarities,
      differences,
      summaryParagraph1,
      summaryParagraph2,
      metrics: {
        heightDelta: `${heightDiff} mm`,
        widthDelta: `${widthDiff} mm`,
        contourDelta: `${depthDiff} mm`
      }
    };
  }

  function renderComparison(a, b) {
    // 1. Side-by-side panels
    sideBySideGrid.innerHTML = `
      <article class="compare-panel panel-a">
        <div class="compare-panel-header">
          <h3>${a.name}</h3>
          <span class="slot-badge badge-a">Design A</span>
        </div>
        <div class="compare-svg-box">${getScopedSvg(a, "panel-a")}</div>
        <ul class="compare-meta-list">
          <li><strong>Category:</strong> ${a.category}</li>
          <li><strong>Shape:</strong> ${a.shape}</li>
          <li><strong>Dimensions*:</strong> ${a.dimensions.summary}</li>
          <li><strong>Material:</strong> ${a.material}</li>
          <li><strong>Pattern:</strong> ${a.pattern}</li>
          <li><strong>Visual Characteristics:</strong> ${a.visualCharacteristics}</li>
        </ul>
      </article>

      <article class="compare-panel panel-b">
        <div class="compare-panel-header">
          <h3>${b.name}</h3>
          <span class="slot-badge badge-b">Design B</span>
        </div>
        <div class="compare-svg-box">${getScopedSvg(b, "panel-b")}</div>
        <ul class="compare-meta-list">
          <li><strong>Category:</strong> ${b.category}</li>
          <li><strong>Shape:</strong> ${b.shape}</li>
          <li><strong>Dimensions*:</strong> ${b.dimensions.summary}</li>
          <li><strong>Material:</strong> ${b.material}</li>
          <li><strong>Pattern:</strong> ${b.pattern}</li>
          <li><strong>Visual Characteristics:</strong> ${b.visualCharacteristics}</li>
        </ul>
      </article>
    `;

    // 2. Table, Similarities, Differences, Summary
    const data = buildComparisonData(a, b);

    thDesignA.textContent = `Design A: ${a.name}`;
    thDesignB.textContent = `Design B: ${b.name}`;

    comparisonTableBody.innerHTML = data.tableRows
      .map(
        (row) => `
        <tr>
          <td data-label="Criterion">${row.criterion}</td>
          <td data-label="Design A: ${a.name}">${row.valA}</td>
          <td data-label="Design B: ${b.name}">${row.valB}</td>
          <td data-label="Form Alignment"><span class="alignment-pill ${row.alignment.cls}">${row.alignment.label}</span></td>
        </tr>
      `
      )
      .join("");

    similaritiesList.innerHTML = data.similarities.map((item) => `<li>${item}</li>`).join("");
    differencesList.innerHTML = data.differences.map((item) => `<li>${item}</li>`).join("");

    summaryContent.innerHTML = `
      <p>${data.summaryParagraph1}</p>
      <p>${data.summaryParagraph2}</p>
      <div class="summary-highlights">
        <div class="summary-stat">
          <span class="summary-stat-label">Illustrative Height Delta*</span>
          <span class="summary-stat-value">${data.metrics.heightDelta}</span>
        </div>
        <div class="summary-stat">
          <span class="summary-stat-label">Illustrative Width Delta*</span>
          <span class="summary-stat-value">${data.metrics.widthDelta}</span>
        </div>
        <div class="summary-stat">
          <span class="summary-stat-label">Contour Depth Delta*</span>
          <span class="summary-stat-value">${data.metrics.contourDelta}</span>
        </div>
      </div>
    `;
  }

  function render() {
    selectDesignA.value = state.designAId;
    selectDesignB.value = state.designBId;

    const formA = getFormById(state.designAId);
    const formB = getFormById(state.designBId);
    const selectedCount = (formA ? 1 : 0) + (formB ? 1 : 0);
    const ready = Boolean(formA && formB && formA.id !== formB.id);

    swapBtn.disabled = !ready;
    compareBtn.disabled = !ready;

    if (ready) {
      selectionStatus.textContent = `Comparing Design A (${formA.name}) with Design B (${formB.name}).`;
    } else if (selectedCount === 1) {
      const picked = formA ? `Design A (${formA.name})` : `Design B (${formB.name})`;
      selectionStatus.textContent = `${picked} selected. Choose 1 more design to start comparison (1 of 2 selected).`;
    } else {
      selectionStatus.textContent = "Select 2 designs to compare (0 of 2 selected).";
    }

    renderCards();

    if (ready) {
      emptyComparisonState.hidden = true;
      comparisonWorkspace.hidden = false;
      renderComparison(formA, formB);
    } else {
      comparisonWorkspace.hidden = true;
      emptyComparisonState.hidden = false;
    }
  }

  function bindEvents() {
    backrestGrid.addEventListener("click", (event) => {
      const btn = event.target.closest("button[data-slot][data-id]");
      if (!btn) return;
      assignSlot(btn.dataset.slot, btn.dataset.id);
    });

    selectDesignA.addEventListener("change", (event) => {
      handleDropdownChange("A", event.target.value);
    });

    selectDesignB.addEventListener("change", (event) => {
      handleDropdownChange("B", event.target.value);
    });

    swapBtn.addEventListener("click", swapDesigns);

    compareBtn.addEventListener("click", () => {
      if (!comparisonWorkspace.hidden) {
        const target = document.getElementById("side-by-side-section");
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });

    resetBtn.addEventListener("click", () => resetAll(false));
    summaryResetBtn.addEventListener("click", () => resetAll(true));

    // If user clicks a comparison nav link before 2 designs are chosen, guide them to the prompt
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");
        if (
          href &&
          href !== "#catalog-section" &&
          comparisonWorkspace.hidden
        ) {
          event.preventDefault();
          emptyComparisonState.scrollIntoView({ behavior: "smooth", block: "center" });
          selectionStatus.textContent =
            "Please select two distinct backrest forms first to view the comparison sections.";
        }
      });
    });
  }

  function init() {
    populateDropdowns();
    bindEvents();
    render();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
