(function () {
  "use strict";

  /**
   * Chair Backrest Form Comparison System — Academic Reference Data
   * Contains the 4 foundational backrest forms and 21 distinct chair types.
   *
   * DATA ACCURACY NOTICE:
   * - All heights, widths, thicknesses, and contour depths are illustrative sample data
   *   intended strictly for academic morphological comparison.
   * - Measurements are NOT real-world or experimentally verified product specifications.
   * - No patent ownership, design registration, or legal protection is claimed or implied.
   */

  function getPlaceholderSvg(item) {
    const safeName = (item && item.name ? item.name : "Chair Form").replace(/[<>&"]/g, "");
    return `
      <svg viewBox="0 0 280 220" role="img" aria-label="Placeholder image for ${safeName}">
        <rect x="4" y="4" width="272" height="212" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="5,4"/>
        <rect x="85" y="48" width="110" height="84" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
        <path d="M105,112 L128,84 L146,102 L160,88 L178,112 Z" fill="#cbd5e1"/>
        <circle cx="118" cy="70" r="8" fill="#cbd5e1"/>
        <text x="140" y="156" font-size="11" font-weight="700" fill="#334155" text-anchor="middle">${safeName}</text>
        <text x="140" y="174" font-size="9.5" fill="#64748b" text-anchor="middle">Image Unavailable — Illustrative Placeholder</text>
      </svg>
    `;
  }

  /**
   * Generates clean, well-formed illustrative SVG diagrams for each of the 21 chair types.
   * Shows chair silhouette, backrest geometry, structural cues, and illustrative sample dimensions.
   */
  function buildChairSvg(cfg) {
    const {
      variant,
      heightMm,
      widthMm,
      primary = "#355070",
      secondary = "#5d81a4",
      stroke = "#1e293b",
      profileLabel = "Profile",
      ariaLabel
    } = cfg;

    let body = "";
    let profilePath = "";

    switch (variant) {
      case "ergonomic":
        body = `
          <rect x="103" y="138" width="14" height="30" fill="#475569" stroke="${stroke}" stroke-width="1"/>
          <path d="M72,174 L148,174 M110,166 L110,174 M72,174 L68,180 M148,174 L152,180" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
          <rect x="64" y="128" width="92" height="12" rx="4" fill="${primary}" stroke="${stroke}" stroke-width="1.3"/>
          <path d="M58,108 L58,128 M162,108 L162,128 M50,108 L68,108 M152,108 L170,108" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
          <path d="M72,42 Q110,36 148,42 C156,44 158,64 154,88 C151,106 160,114 158,124 L62,124 C60,114 69,106 66,88 C62,64 64,44 72,42 Z" fill="${secondary}" stroke="${stroke}" stroke-width="1.5"/>
          <path d="M70,104 Q110,94 150,104" fill="none" stroke="#e2e8f0" stroke-width="1.4"/>
          <rect x="88" y="24" width="44" height="12" rx="5" fill="${primary}" stroke="${stroke}" stroke-width="1.2"/>
          <line x1="110" y1="36" x2="110" y2="42" stroke="#334155" stroke-width="3"/>
        `;
        profilePath = `<path d="M236,36 C242,60 238,84 224,106 C216,118 222,134 232,146" fill="none" stroke="${stroke}" stroke-width="5.5" stroke-linecap="round"/>`;
        break;

      case "executive":
        body = `
          <rect x="102" y="142" width="16" height="28" fill="#334155" stroke="${stroke}" stroke-width="1"/>
          <path d="M68,176 L152,176 M110,168 L110,176" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
          <rect x="58" y="128" width="104" height="16" rx="5" fill="${primary}" stroke="${stroke}" stroke-width="1.4"/>
          <path d="M56,102 L56,128 M164,102 L164,128 M48,102 L68,102 M152,102 L172,102" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M66,24 Q110,18 154,24 C164,28 164,62 162,92 L160,126 L60,126 L58,92 C56,62 56,28 66,24 Z" fill="${secondary}" stroke="${stroke}" stroke-width="1.6"/>
          <path d="M74,40 L146,40 M72,68 L148,68 M70,98 L150,98" stroke="#cbd5e1" stroke-width="1.2" opacity="0.65"/>
        `;
        profilePath = `<path d="M238,34 C240,68 234,98 224,122 C220,134 224,144 234,152" fill="none" stroke="${stroke}" stroke-width="6.5" stroke-linecap="round"/>`;
        break;

      case "mesh-office":
        body = `
          <defs>
            <pattern id="chairMeshPat" width="5" height="5" patternUnits="userSpaceOnUse">
              <rect width="5" height="5" fill="#eef4f6"/>
              <path d="M 5 0 L 0 0 0 5" fill="none" stroke="#5b7a8c" stroke-width="0.8"/>
            </pattern>
          </defs>
          <rect x="103" y="140" width="14" height="28" fill="#475569" stroke="${stroke}" stroke-width="1"/>
          <path d="M70,174 L150,174" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
          <rect x="64" y="128" width="92" height="13" rx="4" fill="#334155" stroke="${stroke}" stroke-width="1.3"/>
          <path d="M60,108 L60,128 M160,108 L160,128 M52,108 L68,108 M152,108 L168,108" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
          <path d="M68,28 Q110,22 152,28 C162,32 162,72 158,122 L62,122 C58,72 58,32 68,28 Z" fill="#1e293b" stroke="${stroke}" stroke-width="1.4"/>
          <path d="M73,34 Q110,29 147,34 C154,38 154,72 151,115 L69,115 C66,72 66,38 73,34 Z" fill="url(#chairMeshPat)" stroke="#475569" stroke-width="1"/>
          <path d="M66,94 Q110,88 154,94 L153,103 Q110,97 67,103 Z" fill="#334155" opacity="0.75"/>
        `;
        profilePath = `<path d="M238,38 C240,66 234,94 226,120 C222,134 225,146 232,154" fill="none" stroke="${stroke}" stroke-width="5" stroke-linecap="round"/><path d="M235,44 Q226,94 230,146" fill="none" stroke="#5b7a8c" stroke-width="1.6" stroke-dasharray="2,2"/>`;
        break;

      case "task":
        body = `
          <rect x="104" y="140" width="12" height="30" fill="#475569" stroke="${stroke}" stroke-width="1"/>
          <path d="M74,174 L146,174" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
          <rect x="68" y="128" width="84" height="12" rx="4" fill="${primary}" stroke="${stroke}" stroke-width="1.3"/>
          <rect x="106" y="108" width="8" height="20" fill="#475569"/>
          <rect x="72" y="54" width="76" height="58" rx="14" fill="${secondary}" stroke="${stroke}" stroke-width="1.5"/>
          <path d="M82,84 Q110,78 138,84" fill="none" stroke="#e2e8f0" stroke-width="1.2"/>
        `;
        profilePath = `<path d="M234,62 Q226,90 232,126" fill="none" stroke="${stroke}" stroke-width="5" stroke-linecap="round"/>`;
        break;

      case "dining":
        body = `
          <line x1="72" y1="134" x2="72" y2="178" stroke="${stroke}" stroke-width="4" stroke-linecap="round"/>
          <line x1="148" y1="134" x2="148" y2="178" stroke="${stroke}" stroke-width="4" stroke-linecap="round"/>
          <rect x="66" y="124" width="88" height="11" rx="2" fill="${primary}" stroke="${stroke}" stroke-width="1.3"/>
          <rect x="70" y="38" width="9" height="86" fill="${primary}" stroke="${stroke}" stroke-width="1.2"/>
          <rect x="141" y="38" width="9" height="86" fill="${primary}" stroke="${stroke}" stroke-width="1.2"/>
          <path d="M68,38 Q110,30 152,38 L152,50 Q110,43 68,50 Z" fill="${secondary}" stroke="${stroke}" stroke-width="1.3"/>
          <rect x="79" y="64" width="62" height="10" fill="${secondary}" stroke="${stroke}" stroke-width="1"/>
          <rect x="79" y="90" width="62" height="10" fill="${secondary}" stroke="${stroke}" stroke-width="1"/>
        `;
        profilePath = `<path d="M236,42 L230,136" fill="none" stroke="${stroke}" stroke-width="5" stroke-linecap="round"/>`;
        break;

      case "wooden":
        body = `
          <line x1="68" y1="134" x2="66" y2="178" stroke="${stroke}" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="152" y1="134" x2="154" y2="178" stroke="${stroke}" stroke-width="4.5" stroke-linecap="round"/>
          <rect x="62" y="124" width="96" height="11" rx="2" fill="${primary}" stroke="${stroke}" stroke-width="1.4"/>
          <rect x="68" y="36" width="10" height="88" fill="${primary}" stroke="${stroke}" stroke-width="1.3"/>
          <rect x="142" y="36" width="10" height="88" fill="${primary}" stroke="${stroke}" stroke-width="1.3"/>
          <rect x="86" y="48" width="9" height="76" fill="${secondary}" stroke="${stroke}" stroke-width="1.1"/>
          <rect x="105" y="48" width="10" height="76" fill="${secondary}" stroke="${stroke}" stroke-width="1.1"/>
          <rect x="125" y="48" width="9" height="76" fill="${secondary}" stroke="${stroke}" stroke-width="1.1"/>
          <path d="M66,36 Q110,26 154,36 L154,48 Q110,40 66,48 Z" fill="${primary}" stroke="${stroke}" stroke-width="1.3"/>
        `;
        profilePath = `<path d="M236,42 L232,140" fill="none" stroke="${stroke}" stroke-width="5.5" stroke-linecap="round"/>`;
        break;

      case "plastic":
        body = `
          <line x1="72" y1="134" x2="68" y2="178" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="148" y1="134" x2="152" y2="178" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M68,42 Q110,36 152,42 C160,44 162,62 158,92 L156,124 L64,124 L62,92 C58,62 60,44 68,42 Z" fill="${secondary}" stroke="${stroke}" stroke-width="1.5"/>
          <rect x="64" y="124" width="92" height="11" rx="4" fill="${primary}" stroke="${stroke}" stroke-width="1.4"/>
          <ellipse cx="110" cy="74" rx="22" ry="7" fill="#f8fafc" stroke="${stroke}" stroke-width="1"/>
          <ellipse cx="110" cy="96" rx="18" ry="6" fill="#f8fafc" stroke="${stroke}" stroke-width="1"/>
        `;
        profilePath = `<path d="M236,48 Q224,90 232,136" fill="none" stroke="${stroke}" stroke-width="4.5" stroke-linecap="round"/>`;
        break;

      case "rocking":
        body = `
          <path d="M52,172 Q110,186 168,172" fill="none" stroke="${stroke}" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="74" y1="132" x2="72" y2="174" stroke="${stroke}" stroke-width="3.5"/>
          <line x1="146" y1="132" x2="148" y2="174" stroke="${stroke}" stroke-width="3.5"/>
          <path d="M58,104 L68,126 M162,104 L152,126 M52,104 L74,104 M146,104 L168,104" stroke="${stroke}" stroke-width="3" stroke-linecap="round"/>
          <rect x="64" y="122" width="92" height="11" rx="2" fill="${primary}" stroke="${stroke}" stroke-width="1.3"/>
          <rect x="68" y="28" width="9" height="94" fill="${primary}" stroke="${stroke}" stroke-width="1.2"/>
          <rect x="143" y="28" width="9" height="94" fill="${primary}" stroke="${stroke}" stroke-width="1.2"/>
          <line x1="88" y1="38" x2="88" y2="122" stroke="${stroke}" stroke-width="3"/>
          <line x1="103" y1="36" x2="103" y2="122" stroke="${stroke}" stroke-width="3"/>
          <line x1="117" y1="36" x2="117" y2="122" stroke="${stroke}" stroke-width="3"/>
          <line x1="132" y1="38" x2="132" y2="122" stroke="${stroke}" stroke-width="3"/>
          <path d="M64,30 Q110,18 156,30 L156,42 Q110,32 64,42 Z" fill="${secondary}" stroke="${stroke}" stroke-width="1.3"/>
        `;
        profilePath = `<path d="M242,38 L224,142" fill="none" stroke="${stroke}" stroke-width="5.5" stroke-linecap="round"/>`;
        break;

      case "classroom":
        body = `
          <line x1="72" y1="134" x2="70" y2="178" stroke="#475569" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="148" y1="134" x2="150" y2="178" stroke="#475569" stroke-width="3.2" stroke-linecap="round"/>
          <rect x="68" y="124" width="84" height="10" rx="3" fill="${primary}" stroke="${stroke}" stroke-width="1.3"/>
          <rect x="74" y="54" width="72" height="50" rx="8" fill="${secondary}" stroke="${stroke}" stroke-width="1.4"/>
          <line x1="82" y1="104" x2="82" y2="124" stroke="#475569" stroke-width="3"/>
          <line x1="138" y1="104" x2="138" y2="124" stroke="#475569" stroke-width="3"/>
          <!-- Tablet arm cue -->
          <path d="M148,124 L154,104 L172,104" fill="none" stroke="#475569" stroke-width="2.5"/>
          <rect x="134" y="96" width="42" height="12" rx="3" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.1"/>
        `;
        profilePath = `<path d="M236,60 Q228,88 232,126" fill="none" stroke="${stroke}" stroke-width="4.5" stroke-linecap="round"/>`;
        break;

      case "study":
        body = `
          <rect x="104" y="140" width="12" height="28" fill="#475569" stroke="${stroke}" stroke-width="1"/>
          <path d="M76,174 L144,174" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
          <rect x="68" y="128" width="84" height="12" rx="4" fill="${primary}" stroke="${stroke}" stroke-width="1.3"/>
          <path d="M64,108 L64,128 M156,108 L156,128 M58,108 L70,108 M150,108 L162,108" stroke="#475569" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M74,46 Q110,40 146,46 C152,48 154,78 150,116 L70,116 C66,78 68,48 74,46 Z" fill="${secondary}" stroke="${stroke}" stroke-width="1.4"/>
          <path d="M78,94 Q110,86 142,94" fill="none" stroke="#f8fafc" stroke-width="1.4"/>
        `;
        profilePath = `<path d="M236,52 C238,76 232,96 226,116 C224,126 228,136 232,142" fill="none" stroke="${stroke}" stroke-width="5" stroke-linecap="round"/>`;
        break;

      case "auditorium":
        body = `
          <rect x="58" y="110" width="10" height="68" fill="#334155" stroke="${stroke}" stroke-width="1.2"/>
          <rect x="152" y="110" width="10" height="68" fill="#334155" stroke="${stroke}" stroke-width="1.2"/>
          <rect x="54" y="104" width="18" height="8" rx="2" fill="#1e293b"/>
          <rect x="148" y="104" width="18" height="8" rx="2" fill="#1e293b"/>
          <rect x="68" y="128" width="84" height="14" rx="3" fill="${primary}" stroke="${stroke}" stroke-width="1.3"/>
          <path d="M70,36 Q110,30 150,36 L150,124 L70,124 Z" fill="${secondary}" stroke="${stroke}" stroke-width="1.5"/>
          <path d="M76,78 L144,78" stroke="#cbd5e1" stroke-width="1.2" opacity="0.7"/>
        `;
        profilePath = `<path d="M238,44 L228,142" fill="none" stroke="${stroke}" stroke-width="6" stroke-linecap="round"/>`;
        break;

      case "recliner":
        body = `
          <rect x="58" y="156" width="104" height="20" rx="4" fill="#334155" stroke="${stroke}" stroke-width="1.3"/>
          <rect x="64" y="138" width="92" height="18" rx="3" fill="${primary}" stroke="${stroke}" stroke-width="1.3"/>
          <rect x="48" y="96" width="18" height="58" rx="6" fill="${primary}" stroke="${stroke}" stroke-width="1.3"/>
          <rect x="154" y="96" width="18" height="58" rx="6" fill="${primary}" stroke="${stroke}" stroke-width="1.3"/>
          <path d="M66,28 Q110,20 154,28 L154,124 L66,124 Z" fill="${secondary}" stroke="${stroke}" stroke-width="1.5"/>
          <path d="M74,58 Q110,50 146,58 M74,90 Q110,82 146,90" fill="none" stroke="#e2e8f0" stroke-width="1.3"/>
        `;
        profilePath = `<path d="M246,38 C240,68 230,98 220,136" fill="none" stroke="${stroke}" stroke-width="7" stroke-linecap="round"/>`;
        break;

      case "lounge":
        body = `
          <line x1="66" y1="142" x2="58" y2="178" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="154" y1="142" x2="162" y2="178" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M54,104 L54,138 M166,104 L166,138 M48,104 L64,104 M156,104 L172,104" stroke="${stroke}" stroke-width="3.2" stroke-linecap="round"/>
          <rect x="58" y="128" width="104" height="16" rx="5" fill="${primary}" stroke="${stroke}" stroke-width="1.4"/>
          <path d="M62,48 Q110,40 158,48 L156,124 L64,124 Z" fill="${secondary}" stroke="${stroke}" stroke-width="1.5"/>
          <line x1="110" y1="48" x2="110" y2="124" stroke="#e2e8f0" stroke-width="1" opacity="0.65"/>
        `;
        profilePath = `<path d="M246,48 Q232,96 220,138" fill="none" stroke="${stroke}" stroke-width="6" stroke-linecap="round"/>`;
        break;

      case "accent":
        body = `
          <line x1="72" y1="138" x2="66" y2="178" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="148" y1="138" x2="154" y2="178" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round"/>
          <rect x="64" y="124" width="92" height="16" rx="5" fill="${primary}" stroke="${stroke}" stroke-width="1.3"/>
          <path d="M56,64 C56,42 80,36 110,36 C140,36 164,42 164,64 L160,124 L60,124 Z" fill="${secondary}" stroke="${stroke}" stroke-width="1.5"/>
          <path d="M84,42 L80,124 M110,38 L110,124 M136,42 L140,124" stroke="#f8fafc" stroke-width="1" opacity="0.7"/>
        `;
        profilePath = `<path d="M240,46 Q228,92 228,136" fill="none" stroke="${stroke}" stroke-width="5.5" stroke-linecap="round"/>`;
        break;

      case "gaming":
        body = `
          <rect x="103" y="142" width="14" height="28" fill="#1e293b"/>
          <path d="M68,176 L152,176" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
          <rect x="62" y="128" width="96" height="14" rx="4" fill="#1e293b" stroke="${stroke}" stroke-width="1.3"/>
          <path d="M58,104 L58,128 M162,104 L162,128 M50,104 L66,104 M154,104 L170,104" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
          <path d="M82,22 L138,22 L152,54 L164,90 L154,126 L66,126 L56,90 L68,54 Z" fill="${primary}" stroke="${stroke}" stroke-width="1.5"/>
          <path d="M84,26 L136,26 L142,124 L78,124 Z" fill="${secondary}"/>
          <rect x="88" y="34" width="44" height="16" rx="5" fill="#f8fafc" stroke="${stroke}" stroke-width="1.1"/>
          <rect x="82" y="96" width="56" height="18" rx="5" fill="#f8fafc" stroke="${stroke}" stroke-width="1.1"/>
        `;
        profilePath = `<path d="M238,30 C240,66 236,96 226,126 L232,148" fill="none" stroke="${stroke}" stroke-width="6" stroke-linecap="round"/>`;
        break;

      case "wheelchair":
        body = `
          <circle cx="70" cy="144" r="30" fill="none" stroke="#1e293b" stroke-width="3.5"/>
          <circle cx="70" cy="144" r="22" fill="none" stroke="#64748b" stroke-width="1.2"/>
          <circle cx="150" cy="144" r="30" fill="none" stroke="#1e293b" stroke-width="3.5"/>
          <circle cx="150" cy="144" r="22" fill="none" stroke="#64748b" stroke-width="1.2"/>
          <line x1="70" y1="36" x2="70" y2="128" stroke="#334155" stroke-width="3.5"/>
          <line x1="150" y1="36" x2="150" y2="128" stroke="#334155" stroke-width="3.5"/>
          <path d="M70,36 L60,36 M150,36 L160,36" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
          <rect x="72" y="48" width="76" height="72" rx="3" fill="${secondary}" stroke="${stroke}" stroke-width="1.4"/>
          <rect x="72" y="122" width="76" height="10" fill="${primary}" stroke="${stroke}" stroke-width="1.2"/>
          <path d="M66,102 L154,102" stroke="#1e293b" stroke-width="2.5"/>
        `;
        profilePath = `<path d="M236,44 L232,140" fill="none" stroke="${stroke}" stroke-width="4.5" stroke-linecap="round"/>`;
        break;

      case "folding":
        body = `
          <line x1="68" y1="126" x2="152" y2="178" stroke="#475569" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="152" y1="126" x2="68" y2="178" stroke="#475569" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="70" y1="42" x2="70" y2="128" stroke="#475569" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="150" y1="42" x2="150" y2="128" stroke="#475569" stroke-width="3.5" stroke-linecap="round"/>
          <rect x="68" y="122" width="84" height="10" rx="2" fill="${primary}" stroke="${stroke}" stroke-width="1.2"/>
          <rect x="72" y="46" width="76" height="34" rx="4" fill="${secondary}" stroke="${stroke}" stroke-width="1.3"/>
        `;
        profilePath = `<path d="M236,52 L228,136" fill="none" stroke="${stroke}" stroke-width="4" stroke-linecap="round"/>`;
        break;

      case "bar-stool":
        body = `
          <line x1="80" y1="112" x2="68" y2="180" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="140" y1="112" x2="152" y2="180" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
          <ellipse cx="110" cy="154" rx="34" ry="5" fill="none" stroke="#475569" stroke-width="2.5"/>
          <rect x="72" y="102" width="76" height="12" rx="4" fill="${primary}" stroke="${stroke}" stroke-width="1.3"/>
          <rect x="76" y="62" width="68" height="28" rx="6" fill="${secondary}" stroke="${stroke}" stroke-width="1.4"/>
          <line x1="84" y1="90" x2="84" y2="102" stroke="#334155" stroke-width="3"/>
          <line x1="136" y1="90" x2="136" y2="102" stroke="#334155" stroke-width="3"/>
        `;
        profilePath = `<path d="M234,68 Q228,84 232,102" fill="none" stroke="${stroke}" stroke-width="4.5" stroke-linecap="round"/>`;
        break;

      case "windsor":
        body = `
          <line x1="72" y1="134" x2="64" y2="178" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="148" y1="134" x2="156" y2="178" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="68" y1="156" x2="152" y2="156" stroke="${stroke}" stroke-width="2.2"/>
          <ellipse cx="110" cy="128" rx="46" ry="7" fill="${primary}" stroke="${stroke}" stroke-width="1.4"/>
          <!-- Hoop crest rail & radiating spindles -->
          <path d="M68,124 C58,64 78,24 110,24 C142,24 162,64 152,124" fill="none" stroke="${stroke}" stroke-width="4.5"/>
          <path d="M68,124 C58,64 78,24 110,24 C142,24 162,64 152,124" fill="none" stroke="${secondary}" stroke-width="2"/>
          <line x1="82" y1="42" x2="86" y2="122" stroke="${stroke}" stroke-width="1.8"/>
          <line x1="94" y1="29" x2="96" y2="122" stroke="${stroke}" stroke-width="1.8"/>
          <line x1="110" y1="25" x2="110" y2="122" stroke="${stroke}" stroke-width="1.8"/>
          <line x1="126" y1="29" x2="124" y2="122" stroke="${stroke}" stroke-width="1.8"/>
          <line x1="138" y1="42" x2="134" y2="122" stroke="${stroke}" stroke-width="1.8"/>
        `;
        profilePath = `<path d="M238,36 Q226,84 232,134" fill="none" stroke="${stroke}" stroke-width="4.5" stroke-linecap="round"/>`;
        break;

      case "cane":
        body = `
          <defs>
            <pattern id="caneWeavePat" width="8" height="8" patternUnits="userSpaceOnUse">
              <rect width="8" height="8" fill="#f5ebd6"/>
              <path d="M0,4 L4,0 L8,4 L4,8 Z" fill="none" stroke="#9c7a4c" stroke-width="0.9"/>
            </pattern>
          </defs>
          <line x1="70" y1="134" x2="68" y2="178" stroke="#6b4423" stroke-width="4" stroke-linecap="round"/>
          <line x1="150" y1="134" x2="152" y2="178" stroke="#6b4423" stroke-width="4" stroke-linecap="round"/>
          <rect x="64" y="124" width="92" height="11" rx="3" fill="#c89d6c" stroke="#6b4423" stroke-width="1.4"/>
          <path d="M68,36 Q110,24 152,36 L152,122 L68,122 Z" fill="#c89d6c" stroke="#6b4423" stroke-width="1.5"/>
          <path d="M76,44 Q110,34 144,44 L144,114 L76,114 Z" fill="url(#caneWeavePat)" stroke="#6b4423" stroke-width="1.1"/>
        `;
        profilePath = `<path d="M236,42 Q228,88 232,136" fill="none" stroke="#6b4423" stroke-width="5" stroke-linecap="round"/>`;
        break;

      case "armchair":
      default:
        body = `
          <rect x="62" y="144" width="10" height="32" rx="2" fill="#475569"/>
          <rect x="148" y="144" width="10" height="32" rx="2" fill="#475569"/>
          <rect x="56" y="124" width="108" height="22" rx="4" fill="${primary}" stroke="${stroke}" stroke-width="1.4"/>
          <rect x="46" y="84" width="20" height="58" rx="7" fill="${primary}" stroke="${stroke}" stroke-width="1.4"/>
          <rect x="154" y="84" width="20" height="58" rx="7" fill="${primary}" stroke="${stroke}" stroke-width="1.4"/>
          <path d="M66,40 Q110,32 154,40 L154,124 L66,124 Z" fill="${secondary}" stroke="${stroke}" stroke-width="1.5"/>
        `;
        profilePath = `<path d="M240,46 Q230,92 226,138" fill="none" stroke="${stroke}" stroke-width="6.5" stroke-linecap="round"/>`;
        break;
    }

    return `
      <svg viewBox="0 0 280 220" role="img" aria-label="${ariaLabel}">
        <rect x="4" y="4" width="272" height="212" rx="6" fill="#fcfcfd" stroke="#e2e8f0" stroke-width="1"/>
        <line x1="28" y1="24" x2="28" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
        <line x1="24" y1="24" x2="32" y2="24" stroke="#64748b" stroke-width="1"/>
        <line x1="24" y1="178" x2="32" y2="178" stroke="#64748b" stroke-width="1"/>
        <text x="16" y="102" font-size="8.5" fill="#475569" text-anchor="middle" transform="rotate(-90 16 102)">H ~${heightMm} (Sample)</text>

        <line x1="48" y1="194" x2="172" y2="194" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
        <line x1="48" y1="190" x2="48" y2="198" stroke="#64748b" stroke-width="1"/>
        <line x1="172" y1="190" x2="172" y2="198" stroke="#64748b" stroke-width="1"/>
        <text x="110" y="206" font-size="8.5" fill="#475569" text-anchor="middle">W ~${widthMm} mm (Sample)</text>

        ${body}

        <rect x="196" y="24" width="68" height="156" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
        <text x="230" y="38" font-size="8.5" font-weight="700" fill="#334155" text-anchor="middle">PROFILE</text>
        <line x1="216" y1="48" x2="216" y2="165" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="2,2"/>
        ${profilePath}
        <text x="230" y="175" font-size="8" fill="#475569" text-anchor="middle">${profileLabel}</text>
      </svg>
    `;
  }

  /**
   * 4 Core Backrest Forms (preserved) + 21 Chair Types (Task 1) = 25 total entries.
   */
  const BACKREST_FORMS = [
    // =========================================================
    // ORIGINAL 4 CORE BACKREST FORMS (PRESERVED & ENRICHED)
    // =========================================================
    {
      id: "traditional-wooden",
      code: "Form 01",
      name: "Traditional Wooden Backrest",
      category: "Core Backrest Forms",
      shape:
        "Upright rectangular perimeter frame with a gently arched upper crest rail, straight vertical stiles, and a predominantly flat-to-shallow vertical profile.",
      shapeShort: "Framed upright & flat-to-shallow profile",
      dimensions: {
        heightMm: 460,
        widthMm: 420,
        thicknessMm: 24,
        contourDepthMm: 15,
        heightLabel: "~460 mm (Illustrative sample)",
        widthLabel: "~420 mm (Illustrative sample)",
        summary:
          "Backrest Height ~460 mm, Width ~420 mm, Frame Thickness ~24 mm, Arch Depth ~15 mm (Illustrative sample)"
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
      lumbarSupport: "Minimal; straight vertical slats offer flat lower-back contact.",
      armrests: "Optional (usually absent on standard dining frames; present on captain variants).",
      headrest: "None.",
      ventilation: "Moderate passive airflow through open vertical gaps between wooden slats.",
      adjustability: "Fixed geometry; non-adjustable backrest angle and height.",
      advantages: "Durable structural joinery, easy to wipe clean, timeless craft aesthetic, natural airflow gaps.",
      limitations: "Rigid unyielding contact surface, limited lumbar contouring for prolonged seated work.",
      commonApplications: "Dining rooms, traditional study tables, heritage interiors, reading rooms.",
      traits: {
        materialFamily: "natural-wood",
        contourProfile: "flat-upright",
        ventilation: "open-slats",
        surfaceContinuity: "slatted-framed",
        visualTransparency: "semi-open-gaps",
        flexBehavior: "rigid",
        heightTier: "mid-height",
        hasLumbar: false,
        hasArmrests: false,
        hasHeadrest: false,
        adjustable: false
      },
      svgMarkup: `
        <svg viewBox="0 0 280 220" role="img" aria-label="Illustrative diagram of a traditional wooden slatted backrest with upright side profile">
          <rect x="4" y="4" width="272" height="212" rx="6" fill="#fcfcfd" stroke="#e2e8f0" stroke-width="1"/>
          <line x1="28" y1="30" x2="28" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="24" y1="30" x2="32" y2="30" stroke="#64748b" stroke-width="1"/>
          <line x1="24" y1="178" x2="32" y2="178" stroke="#64748b" stroke-width="1"/>
          <text x="16" y="108" font-size="9" fill="#475569" text-anchor="middle" transform="rotate(-90 16 108)">H ~460</text>
          <line x1="48" y1="194" x2="172" y2="194" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="48" y1="190" x2="48" y2="198" stroke="#64748b" stroke-width="1"/>
          <line x1="172" y1="190" x2="172" y2="198" stroke="#64748b" stroke-width="1"/>
          <text x="110" y="206" font-size="9" fill="#475569" text-anchor="middle">W ~420 mm (Sample)</text>
          <rect x="48" y="34" width="14" height="146" rx="2" fill="#c89d6c" stroke="#6b4423" stroke-width="1.5"/>
          <rect x="158" y="34" width="14" height="146" rx="2" fill="#c89d6c" stroke="#6b4423" stroke-width="1.5"/>
          <rect x="60" y="148" width="100" height="14" fill="#d4ab7c" stroke="#6b4423" stroke-width="1.5"/>
          <rect x="74" y="48" width="12" height="100" fill="#deb98d" stroke="#6b4423" stroke-width="1.2"/>
          <rect x="94" y="46" width="12" height="102" fill="#deb98d" stroke="#6b4423" stroke-width="1.2"/>
          <rect x="114" y="46" width="12" height="102" fill="#deb98d" stroke="#6b4423" stroke-width="1.2"/>
          <rect x="134" y="48" width="12" height="100" fill="#deb98d" stroke="#6b4423" stroke-width="1.2"/>
          <line x1="80" y1="54" x2="80" y2="142" stroke="#9c6b3b" stroke-width="0.7" opacity="0.55"/>
          <line x1="100" y1="52" x2="100" y2="142" stroke="#9c6b3b" stroke-width="0.7" opacity="0.55"/>
          <line x1="120" y1="52" x2="120" y2="142" stroke="#9c6b3b" stroke-width="0.7" opacity="0.55"/>
          <line x1="140" y1="54" x2="140" y2="142" stroke="#9c6b3b" stroke-width="0.7" opacity="0.55"/>
          <path d="M46,38 Q110,22 174,38 L174,52 Q110,40 46,52 Z" fill="#c89d6c" stroke="#6b4423" stroke-width="1.5"/>
          <circle cx="55" cy="44" r="1.8" fill="#5a381b"/><circle cx="165" cy="44" r="1.8" fill="#5a381b"/>
          <circle cx="55" cy="155" r="1.8" fill="#5a381b"/><circle cx="165" cy="155" r="1.8" fill="#5a381b"/>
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
      category: "Core Backrest Forms",
      shape:
        "Anatomically contoured S-curve shell featuring a tapered upper thoracic zone, lateral wrap-around bolsters, and a pronounced convex lumbar projection.",
      shapeShort: "Anatomical S-curve lumbar shell",
      dimensions: {
        heightMm: 540,
        widthMm: 450,
        thicknessMm: 18,
        contourDepthMm: 55,
        heightLabel: "~540 mm (Illustrative sample)",
        widthLabel: "~450 mm (Illustrative sample)",
        summary:
          "Backrest Height ~540 mm, Width ~450 mm, Shell Thickness ~18 mm, Lumbar Contour Depth ~55 mm (Illustrative sample)"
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
      lumbarSupport: "Built-in convex S-curve lumbar shaping supporting the lower spinal curve.",
      armrests: "Compatible with height-adjustable office armrests.",
      headrest: "Optional detachable or integrated upper neck extension.",
      ventilation: "Low; continuous closed foam and fabric surface retains more warmth.",
      adjustability: "Tilt tension and height-adjustable mounting stem depending on chair base.",
      advantages: "Even pressure distribution, strong lower-back cradling, comfortable for desk tasks.",
      limitations: "Closed upholstery reduces airflow in warm environments; collects dust if textured.",
      commonApplications: "Corporate workstations, ergonomic task seating, computer laboratories.",
      traits: {
        materialFamily: "composite-upholstered",
        contourProfile: "s-curve-lumbar",
        ventilation: "closed-solid",
        surfaceContinuity: "continuous-shell",
        visualTransparency: "opaque",
        flexBehavior: "controlled-flex",
        heightTier: "high-back",
        hasLumbar: true,
        hasArmrests: true,
        hasHeadrest: false,
        adjustable: true
      },
      svgMarkup: `
        <svg viewBox="0 0 280 220" role="img" aria-label="Illustrative diagram of a curved ergonomic backrest with S-curve side profile">
          <rect x="4" y="4" width="272" height="212" rx="6" fill="#fcfcfd" stroke="#e2e8f0" stroke-width="1"/>
          <line x1="28" y1="22" x2="28" y2="180" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="24" y1="22" x2="32" y2="22" stroke="#64748b" stroke-width="1"/>
          <line x1="24" y1="180" x2="32" y2="180" stroke="#64748b" stroke-width="1"/>
          <text x="16" y="102" font-size="9" fill="#475569" text-anchor="middle" transform="rotate(-90 16 102)">H ~540</text>
          <line x1="44" y1="194" x2="176" y2="194" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="44" y1="190" x2="44" y2="198" stroke="#64748b" stroke-width="1"/>
          <line x1="176" y1="190" x2="176" y2="198" stroke="#64748b" stroke-width="1"/>
          <text x="110" y="206" font-size="9" fill="#475569" text-anchor="middle">W ~450 mm (Sample)</text>
          <defs>
            <linearGradient id="ergoGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#355070"/>
              <stop offset="50%" stop-color="#5d81a4"/>
              <stop offset="100%" stop-color="#355070"/>
            </linearGradient>
          </defs>
          <path d="M68,24 Q110,18 152,24 C164,26 168,52 164,84 C160,112 174,132 174,154 C174,170 158,178 140,178 L80,178 C62,178 46,170 46,154 C46,132 60,112 56,84 C52,52 56,26 68,24 Z" fill="url(#ergoGrad)" stroke="#1e293b" stroke-width="1.5"/>
          <path d="M74,36 C70,74 72,118 68,166" fill="none" stroke="#dbeafe" stroke-width="1.1" stroke-dasharray="4,2" opacity="0.8"/>
          <path d="M146,36 C150,74 148,118 152,166" fill="none" stroke="#dbeafe" stroke-width="1.1" stroke-dasharray="4,2" opacity="0.8"/>
          <path d="M60,126 Q110,114 160,126" fill="none" stroke="#1e293b" stroke-width="1.2" opacity="0.65"/>
          <rect x="103" y="178" width="14" height="10" fill="#475569" stroke="#1e293b" stroke-width="1"/>
          <rect x="196" y="24" width="68" height="156" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="230" y="38" font-size="8.5" font-weight="700" fill="#334155" text-anchor="middle">PROFILE</text>
          <line x1="216" y1="48" x2="216" y2="165" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="2,2"/>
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
      category: "Core Backrest Forms",
      shape:
        "Tapered structural outer frame supporting a tensioned suspension membrane with gentle concave upper cradle and integrated lumbar support band.",
      shapeShort: "Perimeter frame with tensioned curve",
      dimensions: {
        heightMm: 560,
        widthMm: 470,
        thicknessMm: 28,
        contourDepthMm: 45,
        heightLabel: "~560 mm (Illustrative sample)",
        widthLabel: "~470 mm (Illustrative sample)",
        summary:
          "Backrest Height ~560 mm, Width ~470 mm, Frame Thickness ~28 mm, Tension Arc Depth ~45 mm (Illustrative sample)"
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
      lumbarSupport: "Integrated adjustable or tensioned horizontal lumbar support band.",
      armrests: "Usually paired with adjustable T-armrests.",
      headrest: "Optional clip-on mesh headrest.",
      ventilation: "Very high; open micro-grid weave enables continuous thermal dissipation.",
      adjustability: "Lumbar height, recline lock, and tilt tension.",
      advantages: "Superior breathability, responsive elastic weight distribution, lightweight visual footprint.",
      limitations: "Mesh tension can relax after years of heavy use; firm perimeter frame edges.",
      commonApplications: "Hot-climate offices, IT workspaces, prolonged workstation use.",
      traits: {
        materialFamily: "polymer-elastomer",
        contourProfile: "tension-lumbar-arc",
        ventilation: "high-breathable-mesh",
        surfaceContinuity: "framed-membrane",
        visualTransparency: "semi-transparent",
        flexBehavior: "elastic-tension",
        heightTier: "high-back",
        hasLumbar: true,
        hasArmrests: true,
        hasHeadrest: false,
        adjustable: true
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
          <line x1="28" y1="20" x2="28" y2="180" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="24" y1="20" x2="32" y2="20" stroke="#64748b" stroke-width="1"/>
          <line x1="24" y1="180" x2="32" y2="180" stroke="#64748b" stroke-width="1"/>
          <text x="16" y="100" font-size="9" fill="#475569" text-anchor="middle" transform="rotate(-90 16 100)">H ~560</text>
          <line x1="42" y1="194" x2="178" y2="194" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="42" y1="190" x2="42" y2="198" stroke="#64748b" stroke-width="1"/>
          <line x1="178" y1="190" x2="178" y2="198" stroke="#64748b" stroke-width="1"/>
          <text x="110" y="206" font-size="9" fill="#475569" text-anchor="middle">W ~470 mm (Sample)</text>
          <path d="M62,22 Q110,16 158,22 C172,24 176,48 172,82 C169,112 174,140 168,164 C164,174 152,178 136,178 L84,178 C68,178 56,174 52,164 C46,140 51,112 48,82 C44,48 48,24 62,22 Z" fill="#2d3748" stroke="#1a202c" stroke-width="1.5"/>
          <path d="M68,31 Q110,26 152,31 C162,33 165,54 162,84 C159,110 163,136 158,158 C155,166 146,169 134,169 L86,169 C74,169 65,166 62,158 C57,136 61,110 58,84 C55,54 58,33 68,31 Z" fill="url(#meshGridPattern)" stroke="#475569" stroke-width="1"/>
          <path d="M58,128 Q110,120 162,128 L161,140 Q110,132 59,140 Z" fill="#334155" fill-opacity="0.72" stroke="#1e293b" stroke-width="1"/>
          <rect x="102" y="178" width="16" height="10" fill="#2d3748" stroke="#1a202c" stroke-width="1"/>
          <rect x="196" y="24" width="68" height="156" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="230" y="38" font-size="8.5" font-weight="700" fill="#334155" text-anchor="middle">PROFILE</text>
          <line x1="216" y1="48" x2="216" y2="165" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="2,2"/>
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
      category: "Core Backrest Forms",
      shape:
        "Single-piece rounded shell with mild waist taper, gentle lateral wrap-around curvature, and a single-curve vertical flexion profile.",
      shapeShort: "Rounded monolithic single-curve shell",
      dimensions: {
        heightMm: 430,
        widthMm: 440,
        thicknessMm: 8,
        contourDepthMm: 35,
        heightLabel: "~430 mm (Illustrative sample)",
        widthLabel: "~440 mm (Illustrative sample)",
        summary:
          "Backrest Height ~430 mm, Width ~440 mm, Wall Thickness ~8 mm, Shell Curve Depth ~35 mm (Illustrative sample)"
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
      lumbarSupport: "Mild passive lower-shell curvature; no separate adjustable pad.",
      armrests: "None on basic stackable frames; optional fixed arms.",
      headrest: "None.",
      ventilation: "Moderate-to-high passive airflow via molded circular perforation grid.",
      adjustability: "Fixed shell geometry; slight natural polymer flex.",
      advantages: "Lightweight, easy to sanitize, moisture-resistant, stackable, economical molding.",
      limitations: "No soft cushioning, limited adjustability for prolonged 8-hour workdays.",
      commonApplications: "Training rooms, cafeterias, waiting halls, seminar seating.",
      traits: {
        materialFamily: "polymer-elastomer",
        contourProfile: "single-curve-wrap",
        ventilation: "perforated-vents",
        surfaceContinuity: "perforated-monolith",
        visualTransparency: "semi-open-holes",
        flexBehavior: "controlled-flex",
        heightTier: "mid-height",
        hasLumbar: false,
        hasArmrests: false,
        hasHeadrest: false,
        adjustable: false
      },
      svgMarkup: `
        <svg viewBox="0 0 280 220" role="img" aria-label="Illustrative diagram of a perforated plastic backrest with single-curve side profile">
          <rect x="4" y="4" width="272" height="212" rx="6" fill="#fcfcfd" stroke="#e2e8f0" stroke-width="1"/>
          <line x1="28" y1="36" x2="28" y2="176" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="24" y1="36" x2="32" y2="36" stroke="#64748b" stroke-width="1"/>
          <line x1="24" y1="176" x2="32" y2="176" stroke="#64748b" stroke-width="1"/>
          <text x="16" y="106" font-size="9" fill="#475569" text-anchor="middle" transform="rotate(-90 16 106)">H ~430</text>
          <line x1="46" y1="194" x2="174" y2="194" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="46" y1="190" x2="46" y2="198" stroke="#64748b" stroke-width="1"/>
          <line x1="174" y1="190" x2="174" y2="198" stroke="#64748b" stroke-width="1"/>
          <text x="110" y="206" font-size="9" fill="#475569" text-anchor="middle">W ~440 mm (Sample)</text>
          <path d="M62,36 Q110,30 158,36 C170,38 174,52 172,74 L166,148 C164,166 152,176 134,176 L86,176 C68,176 56,166 54,148 L48,74 C46,52 50,38 62,36 Z" fill="#528278" stroke="#234740" stroke-width="1.5"/>
          <path d="M66,43 Q110,38 154,43 C162,45 164,55 163,74 L158,144 C156,158 148,167 132,167 L88,167 C72,167 64,158 62,144 L57,74 C56,55 58,45 66,43 Z" fill="none" stroke="#8cbab0" stroke-width="1" opacity="0.7"/>
          <g fill="#f8fafc" stroke="#234740" stroke-width="0.9">
            <circle cx="74" cy="58" r="3.4"/><circle cx="86" cy="58" r="3.4"/><circle cx="98" cy="58" r="3.4"/><circle cx="110" cy="58" r="3.4"/><circle cx="122" cy="58" r="3.4"/><circle cx="134" cy="58" r="3.4"/><circle cx="146" cy="58" r="3.4"/>
            <circle cx="74" cy="72" r="3.4"/><circle cx="86" cy="72" r="3.4"/><circle cx="98" cy="72" r="3.4"/><circle cx="110" cy="72" r="3.4"/><circle cx="122" cy="72" r="3.4"/><circle cx="134" cy="72" r="3.4"/><circle cx="146" cy="72" r="3.4"/>
            <circle cx="74" cy="86" r="3.4"/><circle cx="86" cy="86" r="3.4"/><circle cx="98" cy="86" r="3.4"/><circle cx="110" cy="86" r="3.4"/><circle cx="122" cy="86" r="3.4"/><circle cx="134" cy="86" r="3.4"/><circle cx="146" cy="86" r="3.4"/>
            <circle cx="74" cy="100" r="3.4"/><circle cx="86" cy="100" r="3.4"/><circle cx="98" cy="100" r="3.4"/><circle cx="110" cy="100" r="3.4"/><circle cx="122" cy="100" r="3.4"/><circle cx="134" cy="100" r="3.4"/><circle cx="146" cy="100" r="3.4"/>
            <circle cx="74" cy="114" r="3.4"/><circle cx="86" cy="114" r="3.4"/><circle cx="98" cy="114" r="3.4"/><circle cx="110" cy="114" r="3.4"/><circle cx="122" cy="114" r="3.4"/><circle cx="134" cy="114" r="3.4"/><circle cx="146" cy="114" r="3.4"/>
            <circle cx="74" cy="128" r="3.4"/><circle cx="86" cy="128" r="3.4"/><circle cx="98" cy="128" r="3.4"/><circle cx="110" cy="128" r="3.4"/><circle cx="122" cy="128" r="3.4"/><circle cx="134" cy="128" r="3.4"/><circle cx="146" cy="128" r="3.4"/>
            <circle cx="86" cy="142" r="3.4"/><circle cx="98" cy="142" r="3.4"/><circle cx="110" cy="142" r="3.4"/><circle cx="122" cy="142" r="3.4"/><circle cx="134" cy="142" r="3.4"/>
          </g>
          <rect x="196" y="24" width="68" height="156" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="230" y="38" font-size="8.5" font-weight="700" fill="#334155" text-anchor="middle">PROFILE</text>
          <line x1="216" y1="48" x2="216" y2="165" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="2,2"/>
          <path d="M236,56 Q224,110 232,160" fill="none" stroke="#234740" stroke-width="5" stroke-linecap="round"/>
          <path d="M236,56 Q224,110 232,160" fill="none" stroke="#528278" stroke-width="2.4" stroke-linecap="round"/>
          <text x="230" y="175" font-size="8" fill="#475569" text-anchor="middle">Single Curve</text>
        </svg>
      `
    },

    // =========================================================
    // 21 CHAIR TYPES (TASK 1)
    // =========================================================
    {
      id: "ergonomic-office-chair",
      code: "Chair 01",
      name: "Ergonomic Office Chair",
      category: "Office & Work",
      shape: "Contoured S-curve high backrest with lateral torso support and adjustable upper neck profile.",
      shapeShort: "Contoured S-curve high backrest",
      dimensions: {
        heightMm: 580,
        widthMm: 470,
        thicknessMm: 22,
        contourDepthMm: 55,
        heightLabel: "~580 mm (Illustrative sample)",
        widthLabel: "~470 mm (Illustrative sample)",
        summary: "Backrest Height ~580 mm, Width ~470 mm, Depth ~55 mm (Illustrative sample)"
      },
      material: "Breathable fabric/mesh composite mounted over a reinforced nylon frame.",
      materialShort: "Breathable fabric / mesh + nylon frame",
      pattern: "Segmented lumbar-thoracic zone layout with contoured seam lines.",
      patternShort: "Segmented lumbar-thoracic panel",
      visualCharacteristics: "Technical multi-zone office form with visible adjustment levers and curved spine support.",
      visualShort: "Technical multi-zone contour",
      supportBehavior: "Dynamic synchro-tilt recline with active lower-back load tracking.",
      lumbarSupport: "Adjustable height & depth lumbar pad.",
      armrests: "3D/4D height- and angle-adjustable armrests.",
      headrest: "Adjustable neck/headrest included.",
      ventilation: "Moderate-to-high depending on mesh or perforated foam core.",
      adjustability: "Backrest height, recline lock, tilt tension, lumbar depth, armrests, headrest.",
      advantages: "Reduces spinal fatigue during extended desk hours; adapts to diverse user heights.",
      limitations: "Higher mechanical complexity and cost compared to fixed chairs.",
      commonApplications: "Engineering workstations, software offices, home offices.",
      traits: {
        materialFamily: "polymer-elastomer",
        contourProfile: "s-curve-lumbar",
        ventilation: "high-breathable-mesh",
        surfaceContinuity: "continuous-shell",
        visualTransparency: "opaque",
        flexBehavior: "controlled-flex",
        heightTier: "high-back",
        hasLumbar: true,
        hasArmrests: true,
        hasHeadrest: true,
        adjustable: true
      },
      svgMarkup: buildChairSvg({
        variant: "ergonomic",
        heightMm: 580,
        widthMm: 470,
        primary: "#2b4568",
        secondary: "#4b6b94",
        profileLabel: "S-Curve",
        ariaLabel: "Illustrative diagram of an Ergonomic Office Chair"
      })
    },
    {
      id: "executive-chair",
      code: "Chair 02",
      name: "Executive Chair",
      category: "Office & Work",
      shape: "Tall plush high-back rectangular-tapered silhouette with full shoulder and head cushioning.",
      shapeShort: "Tall padded high-back profile",
      dimensions: {
        heightMm: 680,
        widthMm: 520,
        thicknessMm: 75,
        contourDepthMm: 50,
        heightLabel: "~680 mm (Illustrative sample)",
        widthLabel: "~520 mm (Illustrative sample)",
        summary: "Backrest Height ~680 mm, Width ~520 mm, Cushion Thickness ~75 mm (Illustrative sample)"
      },
      material: "Padded polyurethane foam wrapped in leatherette or top-grain leather over a wood/steel core.",
      materialShort: "Leather / leatherette + thick foam",
      pattern: "Horizontal tufted bolster cushions with stitched perimeter piping.",
      patternShort: "Horizontally tufted bolster cushions",
      visualCharacteristics: "Substantial authoritative presence, thick cushioned borders, glossy or semi-matte finish.",
      visualShort: "Plush wide leather-look silhouette",
      supportBehavior: "Soft enveloping support with center-tilt rocking mechanism.",
      lumbarSupport: "Integrated padded lumbar pillow contour (fixed).",
      armrests: "Padded fixed or loop-style armrests.",
      headrest: "Built-in tall padded upper headrest section.",
      ventilation: "Low; solid non-porous upholstery retains body heat.",
      adjustability: "Seat height, tilt lock, and recline tension.",
      advantages: "High initial plush comfort, formal boardroom appearance.",
      limitations: "Warm during long sessions in humid climates; heavy and bulky.",
      commonApplications: "Executive cabins, conference rooms, managerial desks.",
      traits: {
        materialFamily: "composite-upholstered",
        contourProfile: "s-curve-lumbar",
        ventilation: "closed-solid",
        surfaceContinuity: "continuous-shell",
        visualTransparency: "opaque",
        flexBehavior: "controlled-flex",
        heightTier: "high-back",
        hasLumbar: true,
        hasArmrests: true,
        hasHeadrest: true,
        adjustable: true
      },
      svgMarkup: buildChairSvg({
        variant: "executive",
        heightMm: 680,
        widthMm: 520,
        primary: "#3f3a36",
        secondary: "#5c534d",
        profileLabel: "Tall Plush",
        ariaLabel: "Illustrative diagram of an Executive Chair"
      })
    },
    {
      id: "mesh-office-chair",
      code: "Chair 03",
      name: "Mesh Office Chair",
      category: "Office & Work",
      shape: "Perimeter-framed curved suspension backrest with tapered upper shoulders and lumbar arch.",
      shapeShort: "Perimeter frame with suspension arc",
      dimensions: {
        heightMm: 560,
        widthMm: 475,
        thicknessMm: 26,
        contourDepthMm: 45,
        heightLabel: "~560 mm (Illustrative sample)",
        widthLabel: "~475 mm (Illustrative sample)",
        summary: "Backrest Height ~560 mm, Width ~475 mm, Arc Depth ~45 mm (Illustrative sample)"
      },
      material: "Elastomeric woven polyester mesh tensioned over a fiberglass-reinforced polymer frame.",
      materialShort: "Tensioned elastomeric mesh + polymer",
      pattern: "Fine open micro-grid weave with horizontal lumbar support bar.",
      patternShort: "Fine breathable micro-grid weave",
      visualCharacteristics: "Semi-transparent airy grid contrasted against a matte dark outer frame.",
      visualShort: "Translucent woven grid & dark rim",
      supportBehavior: "Elastic membrane conforms evenly while avoiding pressure hot spots.",
      lumbarSupport: "Adjustable sliding lumbar cross-band.",
      armrests: "Height-adjustable polymer armrests.",
      headrest: "Optional detachable mesh headrest.",
      ventilation: "Very high; unrestricted airflow across entire back surface.",
      adjustability: "Lumbar height, tilt tension, recline lock, seat height.",
      advantages: "Cool seated temperature, low visual bulk, durable wipeable mesh.",
      limitations: "Less plush cushioning feel; mesh weave can trap fine lint.",
      commonApplications: "Open-plan offices, warm climates, multi-hour computer desks.",
      traits: {
        materialFamily: "polymer-elastomer",
        contourProfile: "tension-lumbar-arc",
        ventilation: "high-breathable-mesh",
        surfaceContinuity: "framed-membrane",
        visualTransparency: "semi-transparent",
        flexBehavior: "elastic-tension",
        heightTier: "high-back",
        hasLumbar: true,
        hasArmrests: true,
        hasHeadrest: false,
        adjustable: true
      },
      svgMarkup: buildChairSvg({
        variant: "mesh-office",
        heightMm: 560,
        widthMm: 475,
        primary: "#2d3748",
        secondary: "#5b7a8c",
        profileLabel: "Tension Arc",
        ariaLabel: "Illustrative diagram of a Mesh Office Chair"
      })
    },
    {
      id: "task-chair",
      code: "Chair 04",
      name: "Task Chair",
      category: "Office & Work",
      shape: "Compact mid-back rounded rectangular panel centered on a vertical spine bar.",
      shapeShort: "Compact mid-back rounded panel",
      dimensions: {
        heightMm: 420,
        widthMm: 430,
        thicknessMm: 35,
        contourDepthMm: 30,
        heightLabel: "~420 mm (Illustrative sample)",
        widthLabel: "~430 mm (Illustrative sample)",
        summary: "Backrest Height ~420 mm, Width ~430 mm, Depth ~30 mm (Illustrative sample)"
      },
      material: "Molded polypropylene shell padded with medium-density foam and fabric cover.",
      materialShort: "Polypropylene shell + fabric foam",
      pattern: "Uniform solid woven textile over a smooth curved mid-back shell.",
      patternShort: "Uniform woven upholstery face",
      visualCharacteristics: "Compact, utilitarian silhouette leaving upper shoulders unrestricted.",
      visualShort: "Compact mid-height fabric panel",
      supportBehavior: "Focused mid-to-lower back support allowing free arm and shoulder rotation.",
      lumbarSupport: "Built-in gentle convex lower-back curve.",
      armrests: "Optional (frequently armless or simple fixed loop arms).",
      headrest: "None.",
      ventilation: "Low-to-moderate; solid upholstered surface.",
      adjustability: "Backrest height ratchet and spring tilt tension.",
      advantages: "Compact footprint, fits neatly under desks, affordable and agile.",
      limitations: "No upper thoracic or neck support for reclined resting.",
      commonApplications: "Drafting stations, shared lab desks, reception counters.",
      traits: {
        materialFamily: "composite-upholstered",
        contourProfile: "single-curve-wrap",
        ventilation: "closed-solid",
        surfaceContinuity: "continuous-shell",
        visualTransparency: "opaque",
        flexBehavior: "controlled-flex",
        heightTier: "mid-height",
        hasLumbar: true,
        hasArmrests: false,
        hasHeadrest: false,
        adjustable: true
      },
      svgMarkup: buildChairSvg({
        variant: "task",
        heightMm: 420,
        widthMm: 430,
        primary: "#3b526b",
        secondary: "#5a7694",
        profileLabel: "Mid Curve",
        ariaLabel: "Illustrative diagram of a Task Chair"
      })
    },
    {
      id: "dining-chair",
      code: "Chair 05",
      name: "Dining Chair",
      category: "Dining & Traditional",
      shape: "Upright ladder-back frame with slightly splayed rear stiles and horizontal cross rails.",
      shapeShort: "Upright ladder-back frame",
      dimensions: {
        heightMm: 470,
        widthMm: 420,
        thicknessMm: 22,
        contourDepthMm: 18,
        heightLabel: "~470 mm (Illustrative sample)",
        widthLabel: "~420 mm (Illustrative sample)",
        summary: "Backrest Height ~470 mm, Width ~420 mm, Rail Thickness ~22 mm (Illustrative sample)"
      },
      material: "Solid hardwood (teak/oak-style) or engineered wood with lacquered finish.",
      materialShort: "Solid / engineered hardwood",
      pattern: "Horizontal ladder-style rails spanning twin vertical stiles with open horizontal bands.",
      patternShort: "Horizontal ladder-rail pattern",
      visualCharacteristics: "Clean domestic geometry, visible open spacing, balanced upright posture cues.",
      visualShort: "Clean horizontal-slat timber frame",
      supportBehavior: "Firm upright support tailored for seated dining posture.",
      lumbarSupport: "Minimal; gently curved lower horizontal rail.",
      armrests: "Typically armless (side chair) for close table tucking.",
      headrest: "None.",
      ventilation: "Moderate-to-high via wide horizontal openings between rails.",
      adjustability: "Fixed non-adjustable structure.",
      advantages: "Easy to pull close to dining tables, sturdy, low maintenance.",
      limitations: "Not designed for reclined lounging or multi-hour desk work.",
      commonApplications: "Home dining rooms, cafes, restaurants, banquet halls.",
      traits: {
        materialFamily: "natural-wood",
        contourProfile: "flat-upright",
        ventilation: "open-slats",
        surfaceContinuity: "slatted-framed",
        visualTransparency: "semi-open-gaps",
        flexBehavior: "rigid",
        heightTier: "mid-height",
        hasLumbar: false,
        hasArmrests: false,
        hasHeadrest: false,
        adjustable: false
      },
      svgMarkup: buildChairSvg({
        variant: "dining",
        heightMm: 470,
        widthMm: 420,
        primary: "#9e6b43",
        secondary: "#b88459",
        stroke: "#54341b",
        profileLabel: "Upright",
        ariaLabel: "Illustrative diagram of a Dining Chair"
      })
    },
    {
      id: "wooden-chair",
      code: "Chair 06",
      name: "Wooden Chair",
      category: "Dining & Traditional",
      shape: "Classic straight-stiled timber frame with arched top rail and vertical back slats.",
      shapeShort: "Straight timber frame with vertical slats",
      dimensions: {
        heightMm: 465,
        widthMm: 430,
        thicknessMm: 24,
        contourDepthMm: 15,
        heightLabel: "~465 mm (Illustrative sample)",
        widthLabel: "~430 mm (Illustrative sample)",
        summary: "Backrest Height ~465 mm, Width ~430 mm, Thickness ~24 mm (Illustrative sample)"
      },
      material: "Solid seasoned timber with mortise-and-tenon joinery and protective varnish.",
      materialShort: "Solid seasoned timber",
      pattern: "Symmetric vertical slats enclosed by upper crest rail and seat frame.",
      patternShort: "Symmetric vertical slat layout",
      visualCharacteristics: "Natural wood grain, warm tone, exposed structural joinery.",
      visualShort: "Natural wood grain, vertical slats",
      supportBehavior: "Rigid upright backrest resisting lateral twist and load.",
      lumbarSupport: "None; flat or mildly arched upper rail.",
      armrests: "None on standard utility models.",
      headrest: "None.",
      ventilation: "Moderate airflow through gaps between vertical wooden slats.",
      adjustability: "Fixed non-adjustable form.",
      advantages: "Very long service life, repairable joinery, sustainable natural feel.",
      limitations: "Hard surface without padding; heavier than plastic equivalents.",
      commonApplications: "Study tables, kitchens, verandas, institutional halls.",
      traits: {
        materialFamily: "natural-wood",
        contourProfile: "flat-upright",
        ventilation: "open-slats",
        surfaceContinuity: "slatted-framed",
        visualTransparency: "semi-open-gaps",
        flexBehavior: "rigid",
        heightTier: "mid-height",
        hasLumbar: false,
        hasArmrests: false,
        hasHeadrest: false,
        adjustable: false
      },
      svgMarkup: buildChairSvg({
        variant: "wooden",
        heightMm: 465,
        widthMm: 430,
        primary: "#b48253",
        secondary: "#cfa072",
        stroke: "#5c391c",
        profileLabel: "Flat Upright",
        ariaLabel: "Illustrative diagram of a Wooden Chair"
      })
    },
    {
      id: "plastic-chair",
      code: "Chair 07",
      name: "Plastic Chair",
      category: "Dining & Traditional",
      shape: "Lightweight single-curve molded backrest with rounded top corners and waist taper.",
      shapeShort: "Single-curve molded polymer shell",
      dimensions: {
        heightMm: 425,
        widthMm: 435,
        thicknessMm: 7,
        contourDepthMm: 32,
        heightLabel: "~425 mm (Illustrative sample)",
        widthLabel: "~435 mm (Illustrative sample)",
        summary: "Backrest Height ~425 mm, Width ~435 mm, Wall ~7 mm (Illustrative sample)"
      },
      material: "Injection-molded polypropylene (PP) thermoplastic resin.",
      materialShort: "Injection-molded polypropylene",
      pattern: "Smooth molded shell with twin horizontal elliptical vent cutouts.",
      patternShort: "Molded shell with twin vent slots",
      visualCharacteristics: "Monochromatic matte or satin finish, seamless rounded edges, lightweight profile.",
      visualShort: "Monolithic satin polymer shell",
      supportBehavior: "Moderate shell flex under lean pressure with uniform molded stiffness.",
      lumbarSupport: "Mild passive lower-shell curvature.",
      armrests: "Armless stackable design (armrest variants also exist).",
      headrest: "None.",
      ventilation: "Moderate passive airflow through slotted center apertures.",
      adjustability: "Fixed geometry.",
      advantages: "Weather-resistant, washable, stackable, lightweight and economical.",
      limitations: "Can become brittle under prolonged UV exposure; minimal ergonomic tuning.",
      commonApplications: "Outdoor patios, cafeterias, community events, balconies.",
      traits: {
        materialFamily: "polymer-elastomer",
        contourProfile: "single-curve-wrap",
        ventilation: "perforated-vents",
        surfaceContinuity: "perforated-monolith",
        visualTransparency: "semi-open-holes",
        flexBehavior: "controlled-flex",
        heightTier: "mid-height",
        hasLumbar: false,
        hasArmrests: false,
        hasHeadrest: false,
        adjustable: false
      },
      svgMarkup: buildChairSvg({
        variant: "plastic",
        heightMm: 425,
        widthMm: 435,
        primary: "#43756b",
        secondary: "#5b9488",
        stroke: "#20423b",
        profileLabel: "Single Curve",
        ariaLabel: "Illustrative diagram of a Plastic Chair"
      })
    },
    {
      id: "rocking-chair",
      code: "Chair 08",
      name: "Rocking Chair",
      category: "Lounge & Leisure",
      shape: "Tall reclined spindle-back frame mounted on curved twin floor rockers.",
      shapeShort: "Tall reclined spindle backrest",
      dimensions: {
        heightMm: 610,
        widthMm: 480,
        thicknessMm: 24,
        contourDepthMm: 30,
        heightLabel: "~610 mm (Illustrative sample)",
        widthLabel: "~480 mm (Illustrative sample)",
        summary: "Backrest Height ~610 mm, Width ~480 mm, Tilt Angle Rearward (Illustrative sample)"
      },
      material: "Turned hardwood rails and spindles with steam-bent crest and rocker blades.",
      materialShort: "Turned & steam-bent hardwood",
      pattern: "Tall array of slim vertical spindles capped by a curved top rail.",
      patternShort: "Tall vertical spindle array",
      visualCharacteristics: "Graceful rearward rake, rhythmic vertical spindles, curved bottom runners.",
      visualShort: "Reclined spindle frame on rockers",
      supportBehavior: "Gentle dynamic balance through rocking motion; supports full upper back.",
      lumbarSupport: "Mild curve from contoured spindles; often paired with loose cushion.",
      armrests: "Fixed contoured wooden armrests.",
      headrest: "Tall crest rail supports upper shoulders/lower head.",
      ventilation: "High passive ventilation through open spindle spacing.",
      adjustability: "Fixed frame; user shifts center of gravity dynamically.",
      advantages: "Soothing rhythmic motion, durable hardwood construction, airy back.",
      limitations: "Requires extra floor clearance for rocking arc; unsuitable for desk typing.",
      commonApplications: "Living rooms, porches, nurseries, reading corners.",
      traits: {
        materialFamily: "natural-wood",
        contourProfile: "flat-upright",
        ventilation: "open-slats",
        surfaceContinuity: "slatted-framed",
        visualTransparency: "semi-open-gaps",
        flexBehavior: "rigid",
        heightTier: "high-back",
        hasLumbar: false,
        hasArmrests: true,
        hasHeadrest: false,
        adjustable: false
      },
      svgMarkup: buildChairSvg({
        variant: "rocking",
        heightMm: 610,
        widthMm: 480,
        primary: "#8f5f38",
        secondary: "#b58258",
        stroke: "#4a2e16",
        profileLabel: "Reclined",
        ariaLabel: "Illustrative diagram of a Rocking Chair"
      })
    },
    {
      id: "classroom-chair",
      code: "Chair 09",
      name: "Classroom Chair",
      category: "Institutional & Public",
      shape: "Compact mid-height curved backrest attached to tubular steel legs and side writing tablet.",
      shapeShort: "Compact mid-back shell + tablet arm",
      dimensions: {
        heightMm: 390,
        widthMm: 410,
        thicknessMm: 10,
        contourDepthMm: 28,
        heightLabel: "~390 mm (Illustrative sample)",
        widthLabel: "~410 mm (Illustrative sample)",
        summary: "Backrest Height ~390 mm, Width ~410 mm, Shell ~10 mm (Illustrative sample)"
      },
      material: "Molded polypropylene or laminated plywood shell on powder-coated steel tubing.",
      materialShort: "Molded polymer / plywood + steel",
      pattern: "Plain smooth rectangular-rounded backrest pad with dual rear support tubes.",
      patternShort: "Smooth unadorned institutional shell",
      visualCharacteristics: "Functional utilitarian profile with integrated side writing tablet.",
      visualShort: "Compact institutional shell + tablet",
      supportBehavior: "Upright posture reinforcement suited for note-taking and lecture attention.",
      lumbarSupport: "Basic gentle forward curve in lower shell.",
      armrests: "Single-side writing tablet arm (right or left handed).",
      headrest: "None.",
      ventilation: "Moderate via open gap beneath the mid-height backrest.",
      adjustability: "Fixed institutional sizing.",
      advantages: "Rugged, space-efficient, integrates desk surface, easy to clean.",
      limitations: "Cramped for larger builds; rigid for extended multi-hour exams.",
      commonApplications: "College lecture halls, engineering classrooms, coaching centers.",
      traits: {
        materialFamily: "polymer-elastomer",
        contourProfile: "single-curve-wrap",
        ventilation: "open-slats",
        surfaceContinuity: "continuous-shell",
        visualTransparency: "opaque",
        flexBehavior: "controlled-flex",
        heightTier: "mid-height",
        hasLumbar: false,
        hasArmrests: true,
        hasHeadrest: false,
        adjustable: false
      },
      svgMarkup: buildChairSvg({
        variant: "classroom",
        heightMm: 390,
        widthMm: 410,
        primary: "#475569",
        secondary: "#64748b",
        stroke: "#1e293b",
        profileLabel: "Compact",
        ariaLabel: "Illustrative diagram of a Classroom Chair"
      })
    },
    {
      id: "study-chair",
      code: "Chair 10",
      name: "Study Chair",
      category: "Office & Work",
      shape: "Mid-to-high contoured backrest tapering toward the shoulders on a swivel base.",
      shapeShort: "Mid-high contoured desk backrest",
      dimensions: {
        heightMm: 500,
        widthMm: 445,
        thicknessMm: 22,
        contourDepthMm: 40,
        heightLabel: "~500 mm (Illustrative sample)",
        widthLabel: "~445 mm (Illustrative sample)",
        summary: "Backrest Height ~500 mm, Width ~445 mm, Depth ~40 mm (Illustrative sample)"
      },
      material: "Molded polymer frame with breathable spacer fabric or light mesh cushion.",
      materialShort: "Polymer frame + breathable fabric",
      pattern: "Clean two-tone contoured panel with horizontal lumbar accent seam.",
      patternShort: "Contoured panel with lumbar seam",
      visualCharacteristics: "Balanced compact academic/home-office proportions with slim fixed armrests.",
      visualShort: "Streamlined mid-high study profile",
      supportBehavior: "Promotes upright reading and laptop posture with mild backrest tilt.",
      lumbarSupport: "Built-in curved lumbar contour.",
      armrests: "Fixed or flip-up slim armrests.",
      headrest: "None.",
      ventilation: "Moderate through breathable spacer upholstery.",
      adjustability: "Seat height lift and basic tilt tension.",
      advantages: "Balanced cost and comfort for student study desks; fits tight bedrooms.",
      limitations: "Fewer fine adjustments than full ergonomic task chairs.",
      commonApplications: "Student study desks, hostel rooms, home libraries.",
      traits: {
        materialFamily: "composite-upholstered",
        contourProfile: "s-curve-lumbar",
        ventilation: "closed-solid",
        surfaceContinuity: "continuous-shell",
        visualTransparency: "opaque",
        flexBehavior: "controlled-flex",
        heightTier: "mid-height",
        hasLumbar: true,
        hasArmrests: true,
        hasHeadrest: false,
        adjustable: true
      },
      svgMarkup: buildChairSvg({
        variant: "study",
        heightMm: 500,
        widthMm: 445,
        primary: "#2c5282",
        secondary: "#4a78a8",
        stroke: "#1a365d",
        profileLabel: "Contoured",
        ariaLabel: "Illustrative diagram of a Study Chair"
      })
    },
    {
      id: "auditorium-chair",
      code: "Chair 11",
      name: "Auditorium Chair",
      category: "Institutional & Public",
      shape: "Rectangular contoured upright shell aligned for dense row installation with shared stanchions.",
      shapeShort: "Row-mounted upright padded shell",
      dimensions: {
        heightMm: 550,
        widthMm: 480,
        thicknessMm: 55,
        contourDepthMm: 35,
        heightLabel: "~550 mm (Illustrative sample)",
        widthLabel: "~480 mm (Illustrative sample)",
        summary: "Backrest Height ~550 mm, Width ~480 mm, Pad Thickness ~55 mm (Illustrative sample)"
      },
      material: "Acoustic molded foam and fire-retardant fabric over an injection-molded polymer rear shell.",
      materialShort: "Fire-retardant fabric + molded rear shell",
      pattern: "Uniform acoustic upholstery face with horizontal mid-back crease.",
      patternShort: "Uniform acoustic upholstered face",
      visualCharacteristics: "Uniform modular row aesthetic, shared side armrests, flip-up seat geometry.",
      visualShort: "Modular padded row silhouette",
      supportBehavior: "Fixed slight recline supporting forward-facing seminar/cinema viewing.",
      lumbarSupport: "Mild fixed lumbar foam shaping.",
      armrests: "Shared fixed structural armrests between adjacent seats.",
      headrest: "Extended upper backrest edge (no separate headrest).",
      ventilation: "Low; thick acoustic foam upholstery.",
      adjustability: "Fixed floor-mounted pitch (self-tipping seat pan).",
      advantages: "Acoustic absorption, space-saving fold-up aisle clearance, high durability.",
      limitations: "Zero individual width or recline adjustment; shared armrests.",
      commonApplications: "University auditoriums, seminar halls, theaters, conference centers.",
      traits: {
        materialFamily: "composite-upholstered",
        contourProfile: "single-curve-wrap",
        ventilation: "closed-solid",
        surfaceContinuity: "continuous-shell",
        visualTransparency: "opaque",
        flexBehavior: "rigid",
        heightTier: "high-back",
        hasLumbar: true,
        hasArmrests: true,
        hasHeadrest: false,
        adjustable: false
      },
      svgMarkup: buildChairSvg({
        variant: "auditorium",
        heightMm: 550,
        widthMm: 480,
        primary: "#7b2d3b",
        secondary: "#9b3d4e",
        stroke: "#42161e",
        profileLabel: "Fixed Rake",
        ariaLabel: "Illustrative diagram of an Auditorium Chair"
      })
    },
    {
      id: "recliner-chair",
      code: "Chair 12",
      name: "Recliner Chair",
      category: "Lounge & Leisure",
      shape: "Deeply cushioned wide high-back form connected to a tilting lounge chassis.",
      shapeShort: "Deep cushioned reclining high-back",
      dimensions: {
        heightMm: 670,
        widthMm: 560,
        thicknessMm: 120,
        contourDepthMm: 65,
        heightLabel: "~670 mm (Illustrative sample)",
        widthLabel: "~560 mm (Illustrative sample)",
        summary: "Backrest Height ~670 mm, Width ~560 mm, Cushion ~120 mm (Illustrative sample)"
      },
      material: "High-loft fiberfill and foam padding inside fabric or leather upholstery over steel recliner frame.",
      materialShort: "Thick foam/fiber + upholstery + steel",
      pattern: "Three-tier horizontal pillow-back segments with deep bolster seams.",
      patternShort: "Segmented pillow-back cushions",
      visualCharacteristics: "Overstuffed wide silhouette with thick padded side arms and extendable footrest base.",
      visualShort: "Deep pillow-segmented lounge form",
      supportBehavior: "Full-body weight offloading across deep rearward recline angles.",
      lumbarSupport: "Plush lower pillow bolster.",
      armrests: "Wide permanently upholstered armrests.",
      headrest: "Integrated plush top pillow section.",
      ventilation: "Very low; deep enveloping cushions trap warmth.",
      adjustability: "Multi-angle manual or motorized backrest recline + footrest elevation.",
      advantages: "Maximum relaxation, full head-to-toe support for resting.",
      limitations: "Large floor footprint, heavy, unsuitable for upright desk tasks.",
      commonApplications: "Home living rooms, media rooms, recovery lounges.",
      traits: {
        materialFamily: "composite-upholstered",
        contourProfile: "s-curve-lumbar",
        ventilation: "closed-solid",
        surfaceContinuity: "continuous-shell",
        visualTransparency: "opaque",
        flexBehavior: "controlled-flex",
        heightTier: "high-back",
        hasLumbar: true,
        hasArmrests: true,
        hasHeadrest: true,
        adjustable: true
      },
      svgMarkup: buildChairSvg({
        variant: "recliner",
        heightMm: 670,
        widthMm: 560,
        primary: "#5b4b3e",
        secondary: "#786556",
        stroke: "#2d241d",
        profileLabel: "Deep Recline",
        ariaLabel: "Illustrative diagram of a Recliner Chair"
      })
    },
    {
      id: "lounge-chair",
      code: "Chair 13",
      name: "Lounge Chair",
      category: "Lounge & Leisure",
      shape: "Wide, rearward-angled mid-to-high backrest designed for relaxed semi-reclined posture.",
      shapeShort: "Wide angled relaxation backrest",
      dimensions: {
        heightMm: 540,
        widthMm: 550,
        thicknessMm: 70,
        contourDepthMm: 45,
        heightLabel: "~540 mm (Illustrative sample)",
        widthLabel: "~550 mm (Illustrative sample)",
        summary: "Backrest Height ~540 mm, Width ~550 mm, Angle Rearward (Illustrative sample)"
      },
      material: "Molded plywood/metal shell with upholstered leather or woven bouclé cushion.",
      materialShort: "Upholstered shell / timber frame",
      pattern: "Clean wide cushion plane with subtle center stitch or button detail.",
      patternShort: "Wide cushioned plane with center seam",
      visualCharacteristics: "Low-slung relaxed stance, broad seating geometry, open splayed legs.",
      visualShort: "Low-slung broad modern silhouette",
      supportBehavior: "Distributes upper-body weight backward into a wide cushioned plane.",
      lumbarSupport: "Gentle passive recline angle rather than sharp lumbar ridge.",
      armrests: "Wide fixed lounge armrests.",
      headrest: "None on mid-back lounge models (optional ottoman pairing).",
      ventilation: "Low; wide padded contact area.",
      adjustability: "Fixed relaxed recline angle.",
      advantages: "Inviting relaxed posture, strong architectural presence.",
      limitations: "Low seat height makes standing up harder for some users; non-adjustable.",
      commonApplications: "Hotel lobbies, reading lounges, living rooms, reception areas.",
      traits: {
        materialFamily: "composite-upholstered",
        contourProfile: "single-curve-wrap",
        ventilation: "closed-solid",
        surfaceContinuity: "continuous-shell",
        visualTransparency: "opaque",
        flexBehavior: "controlled-flex",
        heightTier: "mid-height",
        hasLumbar: false,
        hasArmrests: true,
        hasHeadrest: false,
        adjustable: false
      },
      svgMarkup: buildChairSvg({
        variant: "lounge",
        heightMm: 540,
        widthMm: 550,
        primary: "#3f5363",
        secondary: "#5b7488",
        stroke: "#1d2933",
        profileLabel: "Lounge Rake",
        ariaLabel: "Illustrative diagram of a Lounge Chair"
      })
    },
    {
      id: "accent-chair",
      code: "Chair 14",
      name: "Accent Chair",
      category: "Lounge & Leisure",
      shape: "Sculpted rounded or scalloped shell backrest wrapping slightly around the sides.",
      shapeShort: "Sculpted scalloped wrap-around shell",
      dimensions: {
        heightMm: 480,
        widthMm: 520,
        thicknessMm: 50,
        contourDepthMm: 60,
        heightLabel: "~480 mm (Illustrative sample)",
        widthLabel: "~520 mm (Illustrative sample)",
        summary: "Backrest Height ~480 mm, Width ~520 mm, Wrap Depth ~60 mm (Illustrative sample)"
      },
      material: "Velvet or textured woven upholstery over foam and curved plywood shell.",
      materialShort: "Textured upholstery + plywood shell",
      pattern: "Vertical channel-tufted fluting radiating across the inner backrest.",
      patternShort: "Vertical fluted channel tufting",
      visualCharacteristics: "Decorative curved silhouette, expressive upholstery channels, tapered legs.",
      visualShort: "Decorative fluted curved shell",
      supportBehavior: "Moderate curved cradle supporting casual short-term conversation posture.",
      lumbarSupport: "Minimal; follows uniform curved shell sweep.",
      armrests: "Integrated low curved shell sides or armless.",
      headrest: "None.",
      ventilation: "Low; solid upholstered surface.",
      adjustability: "Fixed decorative geometry.",
      advantages: "Strong visual focal point, cozy wrap-around edges, compact lounge footprint.",
      limitations: "Prioritizes aesthetics over ergonomic adjustability.",
      commonApplications: "Living rooms, bedrooms, boutique waiting areas, studios.",
      traits: {
        materialFamily: "composite-upholstered",
        contourProfile: "single-curve-wrap",
        ventilation: "closed-solid",
        surfaceContinuity: "continuous-shell",
        visualTransparency: "opaque",
        flexBehavior: "rigid",
        heightTier: "mid-height",
        hasLumbar: false,
        hasArmrests: false,
        hasHeadrest: false,
        adjustable: false
      },
      svgMarkup: buildChairSvg({
        variant: "accent",
        heightMm: 480,
        widthMm: 520,
        primary: "#2f6b5c",
        secondary: "#498c7b",
        stroke: "#183b32",
        profileLabel: "Curved Shell",
        ariaLabel: "Illustrative diagram of an Accent Chair"
      })
    },
    {
      id: "gaming-chair",
      code: "Chair 15",
      name: "Gaming Chair",
      category: "Office & Work",
      shape: "High-back racing-bucket silhouette with flared lateral shoulder and torso wings.",
      shapeShort: "High-back bucket seat with side wings",
      dimensions: {
        heightMm: 780,
        widthMm: 510,
        thicknessMm: 65,
        contourDepthMm: 55,
        heightLabel: "~780 mm (Illustrative sample)",
        widthLabel: "~510 mm (Illustrative sample)",
        summary: "Backrest Height ~780 mm, Width ~510 mm, Winged Bucket (Illustrative sample)"
      },
      material: "Cold-cure foam and PU leather or fabric over a tubular steel internal frame.",
      materialShort: "PU leather / fabric + foam + steel frame",
      pattern: "Two-tone racing panel blocks with strap-mounted neck and lumbar cushions.",
      patternShort: "Two-tone winged bucket panels",
      visualCharacteristics: "Tall athletic bucket geometry, pronounced side bolsters, twin detachable pillows.",
      visualShort: "Tall winged racing-bucket profile",
      supportBehavior: "Deep recline capability (up to flat-angle locks) with lateral torso containment.",
      lumbarSupport: "Detachable strap-on lumbar pillow.",
      armrests: "Height- and pivot-adjustable armrests.",
      headrest: "Strap-on neck pillow + tall integrated head zone.",
      ventilation: "Low on PU leather; moderate on woven fabric editions.",
      adjustability: "Wide recline angle lock, seat height, armrest height, pillow placement.",
      advantages: "Full spine-to-head height, deep recline for media/gaming breaks.",
      limitations: "Lateral bucket wings can restrict broad shoulders; PU surface retains heat.",
      commonApplications: "Gaming setups, streaming desks, recreational computer stations.",
      traits: {
        materialFamily: "composite-upholstered",
        contourProfile: "s-curve-lumbar",
        ventilation: "closed-solid",
        surfaceContinuity: "continuous-shell",
        visualTransparency: "opaque",
        flexBehavior: "rigid",
        heightTier: "high-back",
        hasLumbar: true,
        hasArmrests: true,
        hasHeadrest: true,
        adjustable: true
      },
      svgMarkup: buildChairSvg({
        variant: "gaming",
        heightMm: 780,
        widthMm: 510,
        primary: "#1e293b",
        secondary: "#3b5998",
        stroke: "#0f172a",
        profileLabel: "Bucket High",
        ariaLabel: "Illustrative diagram of a Gaming Chair"
      })
    },
    {
      id: "wheelchair",
      code: "Chair 16",
      name: "Wheelchair",
      category: "Specialty & Portable",
      shape: "Straight vertical sling or tensioned backrest suspended between twin rear push-handle uprights.",
      shapeShort: "Twin-upright sling / tension backrest",
      dimensions: {
        heightMm: 440,
        widthMm: 450,
        thicknessMm: 14,
        contourDepthMm: 20,
        heightLabel: "~440 mm (Illustrative sample)",
        widthLabel: "~450 mm (Illustrative sample)",
        summary: "Backrest Height ~440 mm, Width ~450 mm, Sling Panel (Illustrative sample)"
      },
      material: "Reinforced vinyl or ballistic nylon sling fabric stretched between aluminum/steel uprights.",
      materialShort: "Nylon / vinyl sling + metal uprights",
      pattern: "Rectangular tensioned sling panel with rear storage pocket and push handles.",
      patternShort: "Flat tensioned sling panel",
      visualCharacteristics: "Functional medical-mobility frame with twin large spoked wheels and rear push grips.",
      visualShort: "Functional sling between push handles",
      supportBehavior: "Reliable upright torso containment allowing arm clearance for wheel propulsion.",
      lumbarSupport: "Optional Velcro tension straps or add-on contoured cushion.",
      armrests: "Removable or flip-back side armrests / clothing guards.",
      headrest: "None on standard manual chairs (available on rehab tilt models).",
      ventilation: "Low-to-moderate depending on breathable mesh-back upgrades.",
      adjustability: "Foldable cross-brace frame; adjustable tension straps on select models.",
      advantages: "Lightweight, folds compactly for transport, unobstructed shoulder clearance.",
      limitations: "Basic sling fabric may sag over time without rigid backrest inserts.",
      commonApplications: "Hospitals, rehabilitation centers, accessible home and transit mobility.",
      traits: {
        materialFamily: "polymer-elastomer",
        contourProfile: "flat-upright",
        ventilation: "closed-solid",
        surfaceContinuity: "framed-membrane",
        visualTransparency: "opaque",
        flexBehavior: "elastic-tension",
        heightTier: "mid-height",
        hasLumbar: false,
        hasArmrests: true,
        hasHeadrest: false,
        adjustable: true
      },
      svgMarkup: buildChairSvg({
        variant: "wheelchair",
        heightMm: 440,
        widthMm: 450,
        primary: "#2d4a6b",
        secondary: "#476c96",
        stroke: "#1e293b",
        profileLabel: "Upright Sling",
        ariaLabel: "Illustrative diagram of a Wheelchair"
      })
    },
    {
      id: "folding-chair",
      code: "Chair 17",
      name: "Folding Chair",
      category: "Specialty & Portable",
      shape: "Compact shallow curved upper backrest band spanning twin hinged tubular uprights.",
      shapeShort: "Slim upper band on hinged uprights",
      dimensions: {
        heightMm: 350,
        widthMm: 410,
        thicknessMm: 14,
        contourDepthMm: 20,
        heightLabel: "~350 mm (Illustrative sample)",
        widthLabel: "~410 mm (Illustrative sample)",
        summary: "Backrest Height ~350 mm, Panel ~180 mm tall, Width ~410 mm (Illustrative sample)"
      },
      material: "Stamped steel, molded HDPE plastic, or thin padded panel on powder-coated steel tubes.",
      materialShort: "Molded plastic / steel + tubular frame",
      pattern: "Single horizontal curved upper band leaving a wide open lower back gap.",
      patternShort: "Open-lower horizontal upper band",
      visualCharacteristics: "Minimalist X-frame folding geometry, thin profile when collapsed.",
      visualShort: "Slim upper panel + X-frame legs",
      supportBehavior: "Basic upper-mid back stop for brief temporary seating.",
      lumbarSupport: "None; lower back remains open above seat pan.",
      armrests: "None.",
      headrest: "None.",
      ventilation: "High; wide open lower backrest clearance.",
      adjustability: "Collapsible hinge mechanism for flat storage only.",
      advantages: "Extremely portable, flat stacking, rapid setup for large crowds.",
      limitations: "Low ergonomic support; uncomfortable for extended durations.",
      commonApplications: "Temporary event seating, halls, outdoor gatherings, backup seating.",
      traits: {
        materialFamily: "polymer-elastomer",
        contourProfile: "single-curve-wrap",
        ventilation: "open-slats",
        surfaceContinuity: "slatted-framed",
        visualTransparency: "semi-open-gaps",
        flexBehavior: "rigid",
        heightTier: "mid-height",
        hasLumbar: false,
        hasArmrests: false,
        hasHeadrest: false,
        adjustable: false
      },
      svgMarkup: buildChairSvg({
        variant: "folding",
        heightMm: 350,
        widthMm: 410,
        primary: "#4a5568",
        secondary: "#718096",
        stroke: "#1a202c",
        profileLabel: "Flat/Slim",
        ariaLabel: "Illustrative diagram of a Folding Chair"
      })
    },
    {
      id: "bar-stool",
      code: "Chair 18",
      name: "Bar Stool",
      category: "Dining & Traditional",
      shape: "Low-profile curved wrap-around backrest lip positioned on an elevated counter-height frame.",
      shapeShort: "Low curved lip on elevated stool",
      dimensions: {
        heightMm: 260,
        widthMm: 390,
        thicknessMm: 28,
        contourDepthMm: 35,
        heightLabel: "~260 mm (Illustrative sample)",
        widthLabel: "~390 mm (Illustrative sample)",
        summary: "Backrest Height ~260 mm, Width ~390 mm, Low-Back Profile (Illustrative sample)"
      },
      material: "Molded bentwood, upholstered vinyl/foam, or polymer mounted on tall steel legs.",
      materialShort: "Bentwood / vinyl pad + tall steel legs",
      pattern: "Compact crescent or low-rectangle pad bridging short rear risers.",
      patternShort: "Low crescent back pad",
      visualCharacteristics: "Tall slender legs with circular footrest ring and minimal upper back rim.",
      visualShort: "Elevated stool + low crescent back",
      supportBehavior: "Prevents backward slip while leaving upper torso completely free to turn.",
      lumbarSupport: "Lower-lumbar rim support only.",
      armrests: "None (allows easy side mounting and counter tuck-in).",
      headrest: "None.",
      ventilation: "High; minimal back coverage leaves upper back fully exposed.",
      adjustability: "Fixed or gas-lift pedestal height on swivel variants.",
      advantages: "Compact vertical footprint, keeps sightlines open across counters.",
      limitations: "Zero upper-back support; tiring without proper footrest use.",
      commonApplications: "Kitchen islands, coffee bars, lab high benches, cafes.",
      traits: {
        materialFamily: "composite-upholstered",
        contourProfile: "single-curve-wrap",
        ventilation: "open-slats",
        surfaceContinuity: "slatted-framed",
        visualTransparency: "semi-open-gaps",
        flexBehavior: "rigid",
        heightTier: "mid-height",
        hasLumbar: false,
        hasArmrests: false,
        hasHeadrest: false,
        adjustable: false
      },
      svgMarkup: buildChairSvg({
        variant: "bar-stool",
        heightMm: 260,
        widthMm: 390,
        primary: "#374151",
        secondary: "#6b7280",
        stroke: "#111827",
        profileLabel: "Low Rim",
        ariaLabel: "Illustrative diagram of a Bar Stool"
      })
    },
    {
      id: "windsor-chair",
      code: "Chair 19",
      name: "Windsor Chair",
      category: "Dining & Traditional",
      shape: "Steam-bent continuous arched hoop bow enclosing radiating turned wooden spindles.",
      shapeShort: "Arched hoop rail with radiating spindles",
      dimensions: {
        heightMm: 510,
        widthMm: 460,
        thicknessMm: 20,
        contourDepthMm: 38,
        heightLabel: "~510 mm (Illustrative sample)",
        widthLabel: "~460 mm (Illustrative sample)",
        summary: "Backrest Height ~510 mm, Width ~460 mm, Hoop Bow (Illustrative sample)"
      },
      material: "Steam-bent hardwood bow, turned wooden spindles, and sculpted solid wood saddle seat.",
      materialShort: "Steam-bent & turned hardwood",
      pattern: "Fan-like radiating array of thin round spindles socketed directly into the seat.",
      patternShort: "Fan-like radiating spindle array",
      visualCharacteristics: "Iconic airy arched hoop silhouette, fine slender rods, splayed turned legs.",
      visualShort: "Arched hoop bow & fine spindles",
      supportBehavior: "Slight natural spring from slender wooden spindles cradling mid-to-upper back.",
      lumbarSupport: "Passive gentle wrap created by the curved hoop bow.",
      armrests: "Optional continuous arm-bow variant (side Windsor shown without arms).",
      headrest: "None.",
      ventilation: "High passive airflow between slender spindles.",
      adjustability: "Fixed traditional craft geometry.",
      advantages: "Remarkably light yet strong, natural spindle flex, classic craftsmanship.",
      limitations: "Hard wooden contact without cushions; spindles require gentle care.",
      commonApplications: "Traditional dining rooms, libraries, heritage study halls.",
      traits: {
        materialFamily: "natural-wood",
        contourProfile: "single-curve-wrap",
        ventilation: "open-slats",
        surfaceContinuity: "slatted-framed",
        visualTransparency: "semi-open-gaps",
        flexBehavior: "controlled-flex",
        heightTier: "mid-height",
        hasLumbar: false,
        hasArmrests: false,
        hasHeadrest: false,
        adjustable: false
      },
      svgMarkup: buildChairSvg({
        variant: "windsor",
        heightMm: 510,
        widthMm: 460,
        primary: "#9c6b3f",
        secondary: "#c49464",
        stroke: "#4d3118",
        profileLabel: "Bow Curve",
        ariaLabel: "Illustrative diagram of a Windsor Chair"
      })
    },
    {
      id: "cane-chair",
      code: "Chair 20",
      name: "Cane Chair",
      category: "Dining & Traditional",
      shape: "Curved solid timber perimeter frame inset with a woven natural rattan cane panel.",
      shapeShort: "Timber frame with woven cane insert",
      dimensions: {
        heightMm: 475,
        widthMm: 430,
        thicknessMm: 22,
        contourDepthMm: 25,
        heightLabel: "~475 mm (Illustrative sample)",
        widthLabel: "~430 mm (Illustrative sample)",
        summary: "Backrest Height ~475 mm, Width ~430 mm, Cane Insert (Illustrative sample)"
      },
      material: "Natural woven rattan cane lattice set inside a solid hardwood perimeter frame.",
      materialShort: "Woven rattan cane + hardwood frame",
      pattern: "Traditional open hexagonal/octagonal wicker cane weave.",
      patternShort: "Open hexagonal rattan weave",
      visualCharacteristics: "Warm golden-beige textured lattice framed by darker finished wood.",
      visualShort: "Warm woven rattan grid in wood frame",
      supportBehavior: "Gentle elastic give from natural cane fibers balanced by rigid timber rim.",
      lumbarSupport: "Mild passive contour from backrest rake and flexible weave.",
      armrests: "Optional wooden armrests on lounge/study variants.",
      headrest: "None.",
      ventilation: "High; open woven cane grid provides natural breathability.",
      adjustability: "Fixed frame geometry.",
      advantages: "Naturally breathable, lightweight, organic craft appeal, gentle surface give.",
      limitations: "Cane weave can dry out or sag under concentrated sharp pressure.",
      commonApplications: "Tropical homes, verandas, cafes, heritage dining spaces.",
      traits: {
        materialFamily: "natural-wood",
        contourProfile: "single-curve-wrap",
        ventilation: "high-breathable-mesh",
        surfaceContinuity: "framed-membrane",
        visualTransparency: "semi-transparent",
        flexBehavior: "elastic-tension",
        heightTier: "mid-height",
        hasLumbar: false,
        hasArmrests: false,
        hasHeadrest: false,
        adjustable: false
      },
      svgMarkup: buildChairSvg({
        variant: "cane",
        heightMm: 475,
        widthMm: 430,
        primary: "#c89d6c",
        secondary: "#e2c799",
        stroke: "#6b4423",
        profileLabel: "Gentle Arc",
        ariaLabel: "Illustrative diagram of a Cane Chair"
      })
    },
    {
      id: "armchair",
      code: "Chair 21",
      name: "Armchair",
      category: "Lounge & Leisure",
      shape: "Broad cushioned upright-to-relaxed backrest flanked by wide upholstered side armrests.",
      shapeShort: "Broad cushioned backrest + side arms",
      dimensions: {
        heightMm: 520,
        widthMm: 540,
        thicknessMm: 85,
        contourDepthMm: 40,
        heightLabel: "~520 mm (Illustrative sample)",
        widthLabel: "~540 mm (Illustrative sample)",
        summary: "Backrest Height ~520 mm, Width ~540 mm, Cushion ~85 mm (Illustrative sample)"
      },
      material: "High-resilience polyurethane foam and woven upholstery fabric over a hardwood frame.",
      materialShort: "Woven fabric + foam + wood frame",
      pattern: "Smooth upholstered backrest box cushion with piped edges.",
      patternShort: "Smooth piped box-cushion plane",
      visualCharacteristics: "Inviting symmetrical silhouette with generous padded arms and deep seat.",
      visualShort: "Symmetrical padded boxy comfort",
      supportBehavior: "Full-surface cushioned support paired with forearm weight relief.",
      lumbarSupport: "Soft cushioned lower-back contact; often paired with throw pillow.",
      armrests: "Permanent wide padded armrests.",
      headrest: "None on standard mid-back armchairs.",
      ventilation: "Low; thick foam and fabric enclosure.",
      adjustability: "Fixed stationary frame.",
      advantages: "High comfort for reading and conversation; supportive side arms.",
      limitations: "Bulky footprint, fixed non-ergonomic desk height.",
      commonApplications: "Living rooms, waiting lounges, hotel suites, study corners.",
      traits: {
        materialFamily: "composite-upholstered",
        contourProfile: "single-curve-wrap",
        ventilation: "closed-solid",
        surfaceContinuity: "continuous-shell",
        visualTransparency: "opaque",
        flexBehavior: "rigid",
        heightTier: "mid-height",
        hasLumbar: false,
        hasArmrests: true,
        hasHeadrest: false,
        adjustable: false
      },
      svgMarkup: buildChairSvg({
        variant: "armchair",
        heightMm: 520,
        widthMm: 540,
        primary: "#4a5d6e",
        secondary: "#6c8296",
        stroke: "#23303b",
        profileLabel: "Padded Rake",
        ariaLabel: "Illustrative diagram of an Armchair"
      })
    }
  ];

  // Application state
  const state = {
    designAId: "",
    designBId: "",
    searchQuery: "",
    selectedCategory: "all"
  };

  // DOM references
  const searchInput = document.getElementById("search-input");
  const categoryFilter = document.getElementById("category-filter");
  const clearFiltersBtn = document.getElementById("clear-filters-btn");
  const catalogCount = document.getElementById("catalog-count");
  const noResultsState = document.getElementById("no-results-state");
  const noResultsResetBtn = document.getElementById("no-results-reset-btn");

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

  function getVisualMarkup(form, scope) {
    if (!form || !form.svgMarkup) {
      return getPlaceholderSvg(form);
    }
    return form.svgMarkup
      .replace(/ergoGrad/g, `ergoGrad-${scope}`)
      .replace(/meshGridPattern/g, `meshGridPattern-${scope}`)
      .replace(/chairMeshPat/g, `chairMeshPat-${scope}`)
      .replace(/caneWeavePat/g, `caneWeavePat-${scope}`);
  }

  function getCategories() {
    const seen = [];
    BACKREST_FORMS.forEach((item) => {
      if (!seen.includes(item.category)) {
        seen.push(item.category);
      }
    });
    return seen;
  }

  function populateCategoryFilter() {
    if (!categoryFilter) return;
    getCategories().forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      categoryFilter.appendChild(opt);
    });
  }

  function populateDropdowns() {
    const categories = getCategories();
    categories.forEach((cat) => {
      const groupA = document.createElement("optgroup");
      groupA.label = cat;
      const groupB = document.createElement("optgroup");
      groupB.label = cat;

      BACKREST_FORMS.filter((item) => item.category === cat).forEach((form) => {
        const optA = document.createElement("option");
        optA.value = form.id;
        optA.textContent = form.name;
        groupA.appendChild(optA);

        const optB = document.createElement("option");
        optB.value = form.id;
        optB.textContent = form.name;
        groupB.appendChild(optB);
      });

      selectDesignA.appendChild(groupA);
      selectDesignB.appendChild(groupB);
    });
  }

  function getFilteredItems() {
    const query = state.searchQuery.trim().toLowerCase();
    const cat = state.selectedCategory;

    return BACKREST_FORMS.filter((item) => {
      const matchesCategory = cat === "all" || item.category === cat;
      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = `${item.name} ${item.category} ${item.materialShort} ${item.shapeShort}`.toLowerCase();
      return haystack.includes(query);
    });
  }

  function clearFilters() {
    state.searchQuery = "";
    state.selectedCategory = "all";
    if (searchInput) searchInput.value = "";
    if (categoryFilter) categoryFilter.value = "all";
    renderCards();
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
      "Selection reset. Choose any two chairs or backrest forms to compare (0 of 2 selected).";
    if (scrollToCatalog) {
      const catalogSection = document.getElementById("catalog-section");
      if (catalogSection) {
        catalogSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function renderCards() {
    const filtered = getFilteredItems();
    backrestGrid.innerHTML = "";

    if (catalogCount) {
      const total = BACKREST_FORMS.length;
      if (filtered.length === total) {
        catalogCount.textContent = `Showing all ${total} entries (4 core backrest forms + 21 chair types).`;
      } else {
        catalogCount.textContent = `Showing ${filtered.length} of ${total} entries.`;
      }
    }

    if (noResultsState) {
      noResultsState.hidden = filtered.length > 0;
    }

    filtered.forEach((form) => {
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
        <div class="card-illustration">${getVisualMarkup(form, `card-${form.id}`)}</div>
        <h3 class="card-title">${form.name}</h3>
        <p class="card-category">${form.category}</p>
        <ul class="card-specs">
          <li><strong>Material:</strong> ${form.materialShort}</li>
          <li><strong>Shape:</strong> ${form.shapeShort}</li>
          <li><strong>Sample Height*:</strong> ${form.dimensions.heightMm} mm</li>
          <li><strong>Sample Width*:</strong> ${form.dimensions.widthMm} mm</li>
          <li><strong>Ventilation:</strong> ${form.ventilation}</li>
        </ul>
        <details class="card-details">
          <summary>Full Specifications</summary>
          <ul class="card-details-list">
            <li><strong>Lumbar Support:</strong> ${form.lumbarSupport}</li>
            <li><strong>Armrests:</strong> ${form.armrests}</li>
            <li><strong>Headrest:</strong> ${form.headrest}</li>
            <li><strong>Adjustability:</strong> ${form.adjustability}</li>
            <li><strong>Advantages:</strong> ${form.advantages}</li>
            <li><strong>Limitations:</strong> ${form.limitations}</li>
            <li><strong>Common Applications:</strong> ${form.commonApplications}</li>
          </ul>
        </details>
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

    const shapeAlignment =
      a.traits.contourProfile === b.traits.contourProfile
        ? { label: "Similar", cls: "alignment-similar" }
        : a.traits.heightTier === b.traits.heightTier
        ? { label: "Partial", cls: "alignment-partial" }
        : { label: "Distinct", cls: "alignment-distinct" };

    const heightAlignment =
      heightDiff <= 35
        ? { label: "Similar Height", cls: "alignment-similar" }
        : heightDiff <= 90
        ? { label: "Moderate Delta", cls: "alignment-partial" }
        : { label: "Distinct Height", cls: "alignment-distinct" };

    const widthAlignment =
      widthDiff <= 30
        ? { label: "Similar Width", cls: "alignment-similar" }
        : widthDiff <= 60
        ? { label: "Moderate Delta", cls: "alignment-partial" }
        : { label: "Distinct Width", cls: "alignment-distinct" };

    const materialAlignment =
      a.traits.materialFamily === b.traits.materialFamily
        ? { label: "Shared Class", cls: "alignment-partial" }
        : { label: "Distinct", cls: "alignment-distinct" };

    const boolAlignment = (valA, valB, yesLabel, noLabel) => {
      if (valA && valB) return { label: yesLabel, cls: "alignment-similar" };
      if (!valA && !valB) return { label: noLabel, cls: "alignment-partial" };
      return { label: "Distinct", cls: "alignment-distinct" };
    };

    const ventAlignment =
      a.traits.ventilation === b.traits.ventilation
        ? { label: "Similar", cls: "alignment-similar" }
        : a.traits.ventilation !== "closed-solid" && b.traits.ventilation !== "closed-solid"
        ? { label: "Both Ventilated", cls: "alignment-partial" }
        : { label: "Distinct", cls: "alignment-distinct" };

    const tableRows = [
      {
        criterion: "Category",
        valA: a.category,
        valB: b.category,
        alignment:
          a.category === b.category
            ? { label: "Same Category", cls: "alignment-similar" }
            : { label: "Distinct", cls: "alignment-distinct" }
      },
      {
        criterion: "Backrest Material",
        valA: a.material,
        valB: b.material,
        alignment: materialAlignment
      },
      {
        criterion: "Backrest Height (Sample Data)*",
        valA: a.dimensions.heightLabel,
        valB: b.dimensions.heightLabel,
        alignment: heightAlignment
      },
      {
        criterion: "Backrest Width (Sample Data)*",
        valA: a.dimensions.widthLabel,
        valB: b.dimensions.widthLabel,
        alignment: widthAlignment
      },
      {
        criterion: "Backrest Shape",
        valA: a.shape,
        valB: b.shape,
        alignment: shapeAlignment
      },
      {
        criterion: "Lumbar Support",
        valA: a.lumbarSupport,
        valB: b.lumbarSupport,
        alignment: boolAlignment(a.traits.hasLumbar, b.traits.hasLumbar, "Both Lumbar", "Minimal/None")
      },
      {
        criterion: "Armrests",
        valA: a.armrests,
        valB: b.armrests,
        alignment: boolAlignment(a.traits.hasArmrests, b.traits.hasArmrests, "Both Included", "Both Armless/Opt.")
      },
      {
        criterion: "Headrest",
        valA: a.headrest,
        valB: b.headrest,
        alignment: boolAlignment(a.traits.hasHeadrest, b.traits.hasHeadrest, "Both Headrest", "Both None")
      },
      {
        criterion: "Ventilation",
        valA: a.ventilation,
        valB: b.ventilation,
        alignment: ventAlignment
      },
      {
        criterion: "Adjustability",
        valA: a.adjustability,
        valB: b.adjustability,
        alignment: boolAlignment(a.traits.adjustable, b.traits.adjustable, "Both Adjustable", "Both Fixed")
      },
      {
        criterion: "Pattern & Visual Characteristics",
        valA: `${a.pattern} ${a.visualCharacteristics}`,
        valB: `${b.pattern} ${b.visualCharacteristics}`,
        alignment:
          a.traits.visualTransparency === b.traits.visualTransparency
            ? { label: "Similar", cls: "alignment-similar" }
            : { label: "Distinct", cls: "alignment-distinct" }
      },
      {
        criterion: "Advantages",
        valA: a.advantages,
        valB: b.advantages,
        alignment: { label: "Comparative", cls: "alignment-partial" }
      },
      {
        criterion: "Limitations",
        valA: a.limitations,
        valB: b.limitations,
        alignment: { label: "Comparative", cls: "alignment-partial" }
      },
      {
        criterion: "Common Applications",
        valA: a.commonApplications,
        valB: b.commonApplications,
        alignment:
          a.category === b.category
            ? { label: "Overlapping", cls: "alignment-similar" }
            : { label: "Distinct Use", cls: "alignment-distinct" }
      }
    ];

    // Similarities calculation
    const similarities = [];

    if (a.category === b.category) {
      similarities.push(
        `<strong>Shared Category:</strong> Both belong to <em>${a.category}</em>, serving overlapping seating contexts.`
      );
    }

    if (widthDiff <= 45) {
      similarities.push(
        `<strong>Comparable Sample Width:</strong> Both fall within a close illustrative backrest width range (~${a.dimensions.widthMm} mm vs. ~${b.dimensions.widthMm} mm; delta of ${widthDiff} mm).`
      );
    }

    if (a.traits.heightTier === b.traits.heightTier) {
      similarities.push(
        `<strong>Same Vertical Support Class:</strong> Both fall in the ${a.traits.heightTier === "high-back" ? "high-back thoracic" : "mid-back"} tier (~${a.dimensions.heightMm} mm vs. ~${b.dimensions.heightMm} mm sample height).`
      );
    }

    if (a.traits.materialFamily === b.traits.materialFamily) {
      similarities.push(
        `<strong>Material Family Alignment:</strong> Both share the same primary material family (${a.materialShort.toLowerCase()} vs. ${b.materialShort.toLowerCase()}).`
      );
    }

    if (a.traits.hasLumbar && b.traits.hasLumbar) {
      similarities.push(
        `<strong>Lumbar Support Provision:</strong> Both incorporate dedicated lower-back lumbar support contours or pads.`
      );
    }

    if (a.traits.hasArmrests === b.traits.hasArmrests) {
      similarities.push(
        `<strong>Armrest Configuration:</strong> Both ${a.traits.hasArmrests ? "typically include armrests" : "are commonly configured without fixed armrests"} in standard form.`
      );
    }

    if (a.traits.adjustable === b.traits.adjustable) {
      similarities.push(
        `<strong>Adjustability Profile:</strong> Both share a ${a.traits.adjustable ? "mechanically adjustable" : "fixed structural"} frame approach.`
      );
    }

    if (a.traits.ventilation !== "closed-solid" && b.traits.ventilation !== "closed-solid") {
      similarities.push(
        `<strong>Passive Ventilation:</strong> Both permit airflow through open slats, perforations, cane weave, or breathable mesh.`
      );
    } else if (a.traits.ventilation === "closed-solid" && b.traits.ventilation === "closed-solid") {
      similarities.push(
        `<strong>Continuous Solid Surface:</strong> Both use closed upholstered surfaces that prioritize cushion contact over open airflow.`
      );
    }

    if (similarities.length === 0) {
      similarities.push(
        `<strong>Human-Centered Envelope:</strong> Although built differently, both maintain illustrative backrest proportions suited to adult seated posture.`
      );
    }

    // Differences calculation
    const differences = [
      `<strong>Backrest Shape:</strong> ${a.name} features <em>${a.shapeShort.toLowerCase()}</em>, whereas ${b.name} has <em>${b.shapeShort.toLowerCase()}</em>.`,
      `<strong>Illustrative Sample Dimensions:</strong> Sample height differs by ${heightDiff} mm (~${a.dimensions.heightMm} mm vs. ~${b.dimensions.heightMm} mm), width differs by ${widthDiff} mm (~${a.dimensions.widthMm} mm vs. ~${b.dimensions.widthMm} mm), and thickness differs by ${thicknessDiff} mm.`,
      `<strong>Backrest Material:</strong> ${a.name} uses ${a.materialShort.toLowerCase()}, compared with ${b.materialShort.toLowerCase()} in ${b.name}.`,
      `<strong>Ergonomics &amp; Features:</strong> ${a.name} (${a.traits.hasLumbar ? "lumbar support" : "minimal/no lumbar"}, ${a.traits.adjustable ? "adjustable" : "fixed"}, headrest: ${a.traits.hasHeadrest ? "yes" : "no"}) contrasts with ${b.name} (${b.traits.hasLumbar ? "lumbar support" : "minimal/no lumbar"}, ${b.traits.adjustable ? "adjustable" : "fixed"}, headrest: ${b.traits.hasHeadrest ? "yes" : "no"}).`,
      `<strong>Ventilation &amp; Use Context:</strong> ${a.name} offers ${a.ventilation.toLowerCase()} for ${a.commonApplications.toLowerCase()}, while ${b.name} provides ${b.ventilation.toLowerCase()} suited for ${b.commonApplications.toLowerCase()}.`
    ];

    const summaryParagraph1 = `Comparing the <strong>${a.name}</strong> (${a.category}) and the <strong>${b.name}</strong> (${b.category}) illustrates how backrest design adapts to intended posture and environment. Structurally, the ${a.name} uses a ${a.shapeShort.toLowerCase()} in ${a.materialShort.toLowerCase()}, whereas the ${b.name} adopts a ${b.shapeShort.toLowerCase()} in ${b.materialShort.toLowerCase()}.`;

    const summaryParagraph2 = `Across illustrative sample measurements, the pair differs by ${heightDiff} mm in backrest height, ${widthDiff} mm in backrest width, and ${depthDiff} mm in contour depth. In functional terms, ${
      a.traits.adjustable !== b.traits.adjustable
        ? `${a.traits.adjustable ? a.name : b.name} prioritizes adjustable ergonomic tuning, while ${a.traits.adjustable ? b.name : a.name} emphasizes fixed structural simplicity.`
        : a.traits.adjustable
        ? "both offer adjustable settings suited to longer seated durations."
        : "both rely on fixed frame geometry tailored to predictable everyday seating."
    } All sample dimensions remain illustrative academic references only and are not experimentally verified measurements.`;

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
    sideBySideGrid.innerHTML = `
      <article class="compare-panel panel-a">
        <div class="compare-panel-header">
          <h3>${a.name}</h3>
          <span class="slot-badge badge-a">Design A</span>
        </div>
        <div class="compare-svg-box">${getVisualMarkup(a, "panel-a")}</div>
        <ul class="compare-meta-list">
          <li><strong>Category:</strong> ${a.category}</li>
          <li><strong>Backrest Material:</strong> ${a.material}</li>
          <li><strong>Backrest Height*:</strong> ${a.dimensions.heightLabel}</li>
          <li><strong>Backrest Width*:</strong> ${a.dimensions.widthLabel}</li>
          <li><strong>Backrest Shape:</strong> ${a.shape}</li>
          <li><strong>Lumbar Support:</strong> ${a.lumbarSupport}</li>
          <li><strong>Armrests:</strong> ${a.armrests}</li>
          <li><strong>Headrest:</strong> ${a.headrest}</li>
          <li><strong>Ventilation:</strong> ${a.ventilation}</li>
          <li><strong>Adjustability:</strong> ${a.adjustability}</li>
          <li><strong>Advantages:</strong> ${a.advantages}</li>
          <li><strong>Limitations:</strong> ${a.limitations}</li>
          <li><strong>Common Applications:</strong> ${a.commonApplications}</li>
        </ul>
      </article>

      <article class="compare-panel panel-b">
        <div class="compare-panel-header">
          <h3>${b.name}</h3>
          <span class="slot-badge badge-b">Design B</span>
        </div>
        <div class="compare-svg-box">${getVisualMarkup(b, "panel-b")}</div>
        <ul class="compare-meta-list">
          <li><strong>Category:</strong> ${b.category}</li>
          <li><strong>Backrest Material:</strong> ${b.material}</li>
          <li><strong>Backrest Height*:</strong> ${b.dimensions.heightLabel}</li>
          <li><strong>Backrest Width*:</strong> ${b.dimensions.widthLabel}</li>
          <li><strong>Backrest Shape:</strong> ${b.shape}</li>
          <li><strong>Lumbar Support:</strong> ${b.lumbarSupport}</li>
          <li><strong>Armrests:</strong> ${b.armrests}</li>
          <li><strong>Headrest:</strong> ${b.headrest}</li>
          <li><strong>Ventilation:</strong> ${b.ventilation}</li>
          <li><strong>Adjustability:</strong> ${b.adjustability}</li>
          <li><strong>Advantages:</strong> ${b.advantages}</li>
          <li><strong>Limitations:</strong> ${b.limitations}</li>
          <li><strong>Common Applications:</strong> ${b.commonApplications}</li>
        </ul>
      </article>
    `;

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
          <span class="summary-stat-label">Sample Height Delta*</span>
          <span class="summary-stat-value">${data.metrics.heightDelta}</span>
        </div>
        <div class="summary-stat">
          <span class="summary-stat-label">Sample Width Delta*</span>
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
    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        state.searchQuery = event.target.value;
        renderCards();
      });
    }

    if (categoryFilter) {
      categoryFilter.addEventListener("change", (event) => {
        state.selectedCategory = event.target.value;
        renderCards();
      });
    }

    if (clearFiltersBtn) {
      clearFiltersBtn.addEventListener("click", clearFilters);
    }

    if (noResultsResetBtn) {
      noResultsResetBtn.addEventListener("click", clearFilters);
    }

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
            "Please select two distinct chairs or backrest forms first to view the comparison sections.";
        }
      });
    });
  }

  function init() {
    populateCategoryFilter();
    populateDropdowns();
    bindEvents();
    render();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
