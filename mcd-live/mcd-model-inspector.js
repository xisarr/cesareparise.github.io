// Approved vector design, embedded to avoid a separate loading request.
const SCHEMATIC_MARKUP = `
<title id="mcd-a-title">Structure of one Multisensory Correlation Detector unit</title>
  
<desc id="mcd-a-desc">One multisensory correlation detector. Each visual and auditory signal enters two parallel biphasic filters, each output is squared, the two squared responses are summed, and their square root gives the transient signal. Direct transient branches cross along smooth curves without connecting. The shared low-pass filter is applied to both transient signals with the same time constant. The left product is V delayed times A; the right product is V times A delayed. Both products feed correlation by multiplication and lag by right minus left. Dots mark real branches. Colour identifies the visual biphasic filters, auditory biphasic filters and shared low-pass filter.</desc>
  
<defs>
    <marker id="mcd-a-arrow-ink" markerWidth="6" markerHeight="6" refX="5.3" refY="3" orient="auto" markerUnits="strokeWidth">
      <path d="M0.5,0.6 L5.3,3 L0.5,5.4" fill="none" stroke="#263243" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" />
    </marker>
  </defs>
  
<g font-family="DejaVu Sans, Arial, sans-serif">
    <rect x="0" y="0" width="600" height="1010" rx="0" fill="#ffffff" stroke="none" stroke-width="1.4" />
    <text x="300" y="19" fill="#667285" font-size="14" font-weight="550" text-anchor="middle">Quadrature change detectors</text>
    <rect x="36" y="35" width="248" height="349" rx="16" fill="#f4f8fd" stroke="#2f6fb3" stroke-width="1.0" />
    <text x="160" y="61" fill="#2f6fb3" font-size="17.5" font-weight="650" text-anchor="middle">Visual biphasic filters</text>
    <text x="160" y="85" fill="#2f6fb3" font-size="14" font-weight="400" text-anchor="middle" id="schematicTauV">τV = 45 ms</text>
    <path d="M160 94 V119" fill="none" stroke="#2f6fb3" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M160 119 C125.2 119, 102 123, 102 144" fill="none" stroke="#2f6fb3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="58" y="144" width="88" height="77" rx="5" fill="#ffffff" stroke="#2f6fb3" stroke-width="1.6" />
    <text x="102" y="163" fill="#2f6fb3" font-size="14" font-weight="550" text-anchor="middle">Fast</text>
    <path d="M68 188.2 H136" fill="none" stroke="#dce2e9" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M68.00 188.20 L68.68 188.20 L69.36 188.20 L70.04 188.17 L70.72 188.08 L71.40 187.85 L72.08 187.39 L72.76 186.63 L73.44 185.52 L74.12 184.05 L74.80 182.26 L75.48 180.23 L76.16 178.05 L76.84 175.84 L77.52 173.74 L78.20 171.87 L78.88 170.34 L79.56 169.22 L80.24 168.57 L80.92 168.42 L81.60 168.77 L82.28 169.60 L82.96 170.86 L83.64 172.49 L84.32 174.43 L85.00 176.60 L85.68 178.92 L86.36 181.32 L87.04 183.73 L87.72 186.09 L88.40 188.35 L89.08 190.46 L89.76 192.39 L90.44 194.12 L91.12 195.62 L91.80 196.91 L92.48 197.96 L93.16 198.79 L93.84 199.42 L94.52 199.85 L95.20 200.09 L95.88 200.18 L96.56 200.12 L97.24 199.94 L97.92 199.65 L98.60 199.28 L99.28 198.84 L99.96 198.34 L100.64 197.81 L101.32 197.25 L102.00 196.68 L102.68 196.11 L103.36 195.54 L104.04 194.98 L104.72 194.44 L105.40 193.92 L106.08 193.42 L106.76 192.95 L107.44 192.50 L108.12 192.09 L108.80 191.71 L109.48 191.35 L110.16 191.02 L110.84 190.72 L111.52 190.45 L112.20 190.20 L112.88 189.97 L113.56 189.77 L114.24 189.59 L114.92 189.42 L115.60 189.27 L116.28 189.14 L116.96 189.03 L117.64 188.92 L118.32 188.83 L119.00 188.75 L119.68 188.68 L120.36 188.62 L121.04 188.56 L121.72 188.51 L122.40 188.47 L123.08 188.43 L123.76 188.40 L124.44 188.37 L125.12 188.35 L125.80 188.33 L126.48 188.31 L127.16 188.29 L127.84 188.28 L128.52 188.27 L129.20 188.26 L129.88 188.25 L130.56 188.24 L131.24 188.24 L131.92 188.23 L132.60 188.23 L133.28 188.22 L133.96 188.22 L134.64 188.22 L135.32 188.21 L136.00 188.21" fill="none" stroke="#2f6fb3" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M102 221 V238" fill="none" stroke="#2f6fb3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M102 271 C102 279, 127.66666666666667 279, 147 289" fill="none" stroke="#2f6fb3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M160 119 C194.8 119, 218 123, 218 144" fill="none" stroke="#2f6fb3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="174" y="144" width="88" height="77" rx="5" fill="#ffffff" stroke="#2f6fb3" stroke-width="1.6" />
    <text x="218" y="163" fill="#2f6fb3" font-size="14" font-weight="550" text-anchor="middle">Slow</text>
    <path d="M184 188.2 H252" fill="none" stroke="#dce2e9" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M184.00 188.20 L184.68 188.20 L185.36 188.20 L186.04 188.20 L186.72 188.20 L187.40 188.20 L188.08 188.19 L188.76 188.17 L189.44 188.14 L190.12 188.06 L190.80 187.92 L191.48 187.68 L192.16 187.33 L192.84 186.83 L193.52 186.16 L194.20 185.30 L194.88 184.25 L195.56 183.00 L196.24 181.59 L196.92 180.04 L197.60 178.40 L198.28 176.71 L198.96 175.05 L199.64 173.46 L200.32 172.00 L201.00 170.74 L201.68 169.71 L202.36 168.97 L203.04 168.53 L203.72 168.42 L204.40 168.64 L205.08 169.19 L205.76 170.05 L206.44 171.20 L207.12 172.61 L207.80 174.24 L208.48 176.05 L209.16 178.00 L209.84 180.04 L210.52 182.12 L211.20 184.22 L211.88 186.29 L212.56 188.29 L213.24 190.20 L213.92 192.00 L214.60 193.65 L215.28 195.15 L215.96 196.48 L216.64 197.64 L217.32 198.63 L218.00 199.45 L218.68 200.10 L219.36 200.59 L220.04 200.93 L220.72 201.13 L221.40 201.19 L222.08 201.15 L222.76 200.99 L223.44 200.75 L224.12 200.43 L224.80 200.05 L225.48 199.61 L226.16 199.14 L226.84 198.63 L227.52 198.09 L228.20 197.55 L228.88 197.00 L229.56 196.45 L230.24 195.90 L230.92 195.37 L231.60 194.85 L232.28 194.35 L232.96 193.86 L233.64 193.41 L234.32 192.97 L235.00 192.56 L235.68 192.18 L236.36 191.82 L237.04 191.48 L237.72 191.17 L238.40 190.88 L239.08 190.62 L239.76 190.37 L240.44 190.15 L241.12 189.95 L241.80 189.76 L242.48 189.59 L243.16 189.44 L243.84 189.30 L244.52 189.18 L245.20 189.07 L245.88 188.97 L246.56 188.88 L247.24 188.80 L247.92 188.73 L248.60 188.66 L249.28 188.61 L249.96 188.56 L250.64 188.51 L251.32 188.47 L252.00 188.44" fill="none" stroke="#2f6fb3" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 2.5" />
    <path d="M218 221 V238" fill="none" stroke="#2f6fb3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M218 271 C218 279, 192.33333333333334 279, 173 289" fill="none" stroke="#2f6fb3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <circle cx="160" cy="119" r="3.2" fill="#2f6fb3" />
    <circle cx="160" cy="301" r="18" fill="#ffffff" stroke="#2f6fb3" stroke-width="1.8" />
    <text x="160" y="308" fill="#2f6fb3" font-size="20" font-weight="400" text-anchor="middle">Σ</text>
    <path d="M160 319 V333" fill="none" stroke="#2f6fb3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="316" y="35" width="248" height="349" rx="16" fill="#fff8f1" stroke="#c66a1d" stroke-width="1.0" />
    <text x="440" y="61" fill="#c66a1d" font-size="17.5" font-weight="650" text-anchor="middle">Auditory biphasic filters</text>
    <text x="440" y="85" fill="#c66a1d" font-size="14" font-weight="400" text-anchor="middle" id="schematicTauA">τA = 36.7 ms</text>
    <path d="M440 94 V119" fill="none" stroke="#c66a1d" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M440 119 C405.2 119, 382 123, 382 144" fill="none" stroke="#c66a1d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="338" y="144" width="88" height="77" rx="5" fill="#ffffff" stroke="#c66a1d" stroke-width="1.6" />
    <text x="382" y="163" fill="#c66a1d" font-size="14" font-weight="550" text-anchor="middle">Fast</text>
    <path d="M348 188.2 H416" fill="none" stroke="#dce2e9" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M348.00 188.20 L348.68 188.20 L349.36 188.20 L350.04 188.17 L350.72 188.08 L351.40 187.85 L352.08 187.39 L352.76 186.63 L353.44 185.52 L354.12 184.05 L354.80 182.26 L355.48 180.23 L356.16 178.05 L356.84 175.84 L357.52 173.74 L358.20 171.87 L358.88 170.34 L359.56 169.22 L360.24 168.57 L360.92 168.42 L361.60 168.77 L362.28 169.60 L362.96 170.86 L363.64 172.49 L364.32 174.43 L365.00 176.60 L365.68 178.92 L366.36 181.32 L367.04 183.73 L367.72 186.09 L368.40 188.35 L369.08 190.46 L369.76 192.39 L370.44 194.12 L371.12 195.62 L371.80 196.91 L372.48 197.96 L373.16 198.79 L373.84 199.42 L374.52 199.85 L375.20 200.09 L375.88 200.18 L376.56 200.12 L377.24 199.94 L377.92 199.65 L378.60 199.28 L379.28 198.84 L379.96 198.34 L380.64 197.81 L381.32 197.25 L382.00 196.68 L382.68 196.11 L383.36 195.54 L384.04 194.98 L384.72 194.44 L385.40 193.92 L386.08 193.42 L386.76 192.95 L387.44 192.50 L388.12 192.09 L388.80 191.71 L389.48 191.35 L390.16 191.02 L390.84 190.72 L391.52 190.45 L392.20 190.20 L392.88 189.97 L393.56 189.77 L394.24 189.59 L394.92 189.42 L395.60 189.27 L396.28 189.14 L396.96 189.03 L397.64 188.92 L398.32 188.83 L399.00 188.75 L399.68 188.68 L400.36 188.62 L401.04 188.56 L401.72 188.51 L402.40 188.47 L403.08 188.43 L403.76 188.40 L404.44 188.37 L405.12 188.35 L405.80 188.33 L406.48 188.31 L407.16 188.29 L407.84 188.28 L408.52 188.27 L409.20 188.26 L409.88 188.25 L410.56 188.24 L411.24 188.24 L411.92 188.23 L412.60 188.23 L413.28 188.22 L413.96 188.22 L414.64 188.22 L415.32 188.21 L416.00 188.21" fill="none" stroke="#c66a1d" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M382 221 V238" fill="none" stroke="#c66a1d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M382 271 C382 279, 407.6666666666667 279, 427 289" fill="none" stroke="#c66a1d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M440 119 C474.8 119, 498 123, 498 144" fill="none" stroke="#c66a1d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="454" y="144" width="88" height="77" rx="5" fill="#ffffff" stroke="#c66a1d" stroke-width="1.6" />
    <text x="498" y="163" fill="#c66a1d" font-size="14" font-weight="550" text-anchor="middle">Slow</text>
    <path d="M464 188.2 H532" fill="none" stroke="#dce2e9" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M464.00 188.20 L464.68 188.20 L465.36 188.20 L466.04 188.20 L466.72 188.20 L467.40 188.20 L468.08 188.19 L468.76 188.17 L469.44 188.14 L470.12 188.06 L470.80 187.92 L471.48 187.68 L472.16 187.33 L472.84 186.83 L473.52 186.16 L474.20 185.30 L474.88 184.25 L475.56 183.00 L476.24 181.59 L476.92 180.04 L477.60 178.40 L478.28 176.71 L478.96 175.05 L479.64 173.46 L480.32 172.00 L481.00 170.74 L481.68 169.71 L482.36 168.97 L483.04 168.53 L483.72 168.42 L484.40 168.64 L485.08 169.19 L485.76 170.05 L486.44 171.20 L487.12 172.61 L487.80 174.24 L488.48 176.05 L489.16 178.00 L489.84 180.04 L490.52 182.12 L491.20 184.22 L491.88 186.29 L492.56 188.29 L493.24 190.20 L493.92 192.00 L494.60 193.65 L495.28 195.15 L495.96 196.48 L496.64 197.64 L497.32 198.63 L498.00 199.45 L498.68 200.10 L499.36 200.59 L500.04 200.93 L500.72 201.13 L501.40 201.19 L502.08 201.15 L502.76 200.99 L503.44 200.75 L504.12 200.43 L504.80 200.05 L505.48 199.61 L506.16 199.14 L506.84 198.63 L507.52 198.09 L508.20 197.55 L508.88 197.00 L509.56 196.45 L510.24 195.90 L510.92 195.37 L511.60 194.85 L512.28 194.35 L512.96 193.86 L513.64 193.41 L514.32 192.97 L515.00 192.56 L515.68 192.18 L516.36 191.82 L517.04 191.48 L517.72 191.17 L518.40 190.88 L519.08 190.62 L519.76 190.37 L520.44 190.15 L521.12 189.95 L521.80 189.76 L522.48 189.59 L523.16 189.44 L523.84 189.30 L524.52 189.18 L525.20 189.07 L525.88 188.97 L526.56 188.88 L527.24 188.80 L527.92 188.73 L528.60 188.66 L529.28 188.61 L529.96 188.56 L530.64 188.51 L531.32 188.47 L532.00 188.44" fill="none" stroke="#c66a1d" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 2.5" />
    <path d="M498 221 V238" fill="none" stroke="#c66a1d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M498 271 C498 279, 472.3333333333333 279, 453 289" fill="none" stroke="#c66a1d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <circle cx="440" cy="119" r="3.2" fill="#c66a1d" />
    <circle cx="440" cy="301" r="18" fill="#ffffff" stroke="#c66a1d" stroke-width="1.8" />
    <text x="440" y="308" fill="#c66a1d" font-size="20" font-weight="400" text-anchor="middle">Σ</text>
    <path d="M440 319 V333" fill="none" stroke="#c66a1d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M160 367 V412" fill="none" stroke="#2f6fb3" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M160 412 V462" fill="none" stroke="#2f6fb3" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="92" y="462" width="136" height="83" rx="7" fill="#ffffff" stroke="#7651a8" stroke-width="1.9" />
    <text x="160" y="483" fill="#7651a8" font-size="14" font-weight="650" text-anchor="middle"><tspan x="160">Shared</tspan> <tspan x="160" dy="18">low-pass filter</tspan></text>
    <text x="160" y="529" fill="#7651a8" font-size="12" font-weight="400" text-anchor="middle" id="schematicTauLateV">τAV = 180 ms</text>
    <path d="M160 545 V597" fill="none" stroke="#2f6fb3" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" />
    <text x="146" y="404" fill="#2f6fb3" font-size="17" font-weight="600" text-anchor="end">V</text>
    <text x="146" y="574.5" fill="#2f6fb3" font-size="16" font-weight="400" text-anchor="end">V<tspan baseline-shift="sub" font-size="11">d</tspan>
    </text>
    <path d="M440 367 V412" fill="none" stroke="#c66a1d" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M440 412 V462" fill="none" stroke="#c66a1d" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="372" y="462" width="136" height="83" rx="7" fill="#ffffff" stroke="#7651a8" stroke-width="1.9" />
    <text x="440" y="483" fill="#7651a8" font-size="14" font-weight="650" text-anchor="middle"><tspan x="440">Shared</tspan> <tspan x="440" dy="18">low-pass filter</tspan></text>
    <text x="440" y="529" fill="#7651a8" font-size="12" font-weight="400" text-anchor="middle" id="schematicTauLateA">τAV = 180 ms</text>
    <path d="M440 545 V597" fill="none" stroke="#c66a1d" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" />
    <text x="454" y="404" fill="#c66a1d" font-size="17" font-weight="600" text-anchor="start">A</text>
    <text x="454" y="574.5" fill="#c66a1d" font-size="16" font-weight="400" text-anchor="start">A<tspan baseline-shift="sub" font-size="11">d</tspan>
    </text>
    <path d="M160 412 C278 430, 322 555, 423 604" fill="none" stroke="#2f6fb3" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M440 412 C322 430, 278 555, 177 604" fill="none" stroke="#ffffff" stroke-width="9.6" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M440 412 C322 430, 278 555, 177 604" fill="none" stroke="#c66a1d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
    <circle cx="160" cy="412" r="3.8" fill="#2f6fb3" />
    <circle cx="440" cy="412" r="3.8" fill="#c66a1d" />
    <circle cx="160" cy="618" r="21" fill="#ffffff" stroke="#263243" stroke-width="1.8" />
    <path class="mcd-multiply" d="M153 611 L167 625 M153 625 L167 611" fill="none" stroke="#263243" stroke-width="2" stroke-linecap="round" />
    <circle cx="440" cy="618" r="21" fill="#ffffff" stroke="#263243" stroke-width="1.8" />
    <path class="mcd-multiply" d="M433 611 L447 625 M433 625 L447 611" fill="none" stroke="#263243" stroke-width="2" stroke-linecap="round" />
    <path d="M160 639 V695" fill="none" stroke="#263243" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M440 639 V695" fill="none" stroke="#263243" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
    <text x="146" y="667" fill="#263243" font-size="14" font-weight="400" text-anchor="end">u₂ = V<tspan baseline-shift="sub" font-size="10">d</tspan> · A</text>
    <text x="454" y="667" fill="#263243" font-size="14" font-weight="400" text-anchor="start">u₁ = V · A<tspan baseline-shift="sub" font-size="10">d</tspan>
    </text>
    <path d="M160 695 C160 740, 200 783, 200 828" fill="none" stroke="#263243" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M440 695 C440 740, 400 783, 400 828" fill="none" stroke="#263243" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M160 695 C283 705, 289 802, 382 836" fill="none" stroke="#263243" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M440 695 C317 705, 311 802, 218 836" fill="none" stroke="#ffffff" stroke-width="9.2" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M440 695 C317 705, 311 802, 218 836" fill="none" stroke="#263243" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
    <circle cx="160" cy="695" r="3.8" fill="#263243" />
    <circle cx="440" cy="695" r="3.8" fill="#263243" />
    <circle cx="200" cy="848" r="20" fill="#ffffff" stroke="#263243" stroke-width="1.8" />
    <path class="mcd-multiply" d="M193.5 841.5 L206.5 854.5 M193.5 854.5 L206.5 841.5" fill="none" stroke="#263243" stroke-width="2" stroke-linecap="round" />
    <circle cx="400" cy="848" r="20" fill="#ffffff" stroke="#263243" stroke-width="1.8" />
    <text x="400" y="855" fill="#263243" font-size="22" font-weight="400" text-anchor="middle">Σ</text>
    <text x="415" y="820" fill="#263243" font-size="17" font-weight="650" text-anchor="middle">+</text>
    <text x="365" y="858" fill="#263243" font-size="19" font-weight="650" text-anchor="middle">−</text>
    <path d="M200 868 V898" fill="none" stroke="#263243" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#mcd-a-arrow-ink)" />
    <rect x="113" y="901" width="174" height="59" rx="8" fill="#ffffff" stroke="#263243" stroke-width="1.25" />
    <path d="M400 868 V898" fill="none" stroke="#263243" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#mcd-a-arrow-ink)" />
    <rect x="313" y="901" width="174" height="59" rx="8" fill="#ffffff" stroke="#263243" stroke-width="1.25" />
    <text x="200" y="924" fill="#263243" font-size="17" font-weight="650" text-anchor="middle">Correlation</text>
    <text x="200" y="946" fill="#263243" font-size="14" font-weight="400" text-anchor="middle">MCD<tspan baseline-shift="sub" font-size="10">corr</tspan> = u₁ · u₂</text>
    <text x="400" y="924" fill="#263243" font-size="17" font-weight="650" text-anchor="middle">Lag</text>
    <text x="400" y="946" fill="#263243" font-size="14" font-weight="400" text-anchor="middle">MCD<tspan baseline-shift="sub" font-size="10">lag</tspan> = u₁ − u₂</text>
    <text x="300" y="992" fill="#667285" font-size="12" font-weight="400" text-anchor="middle">Dots mark branches · Crossings have no connection</text>
    <g class="power-operator" data-power="2" aria-label="Square">
      <text x="102" y="264" fill="#2f6fb3" font-size="31" font-weight="400" text-anchor="middle">( )</text>
      <text x="118" y="244" fill="#2f6fb3" font-size="12.5" font-weight="400" text-anchor="start">2</text>
    </g>
    <g class="power-operator" data-power="2" aria-label="Square">
      <text x="218" y="264" fill="#2f6fb3" font-size="31" font-weight="400" text-anchor="middle">( )</text>
      <text x="234" y="244" fill="#2f6fb3" font-size="12.5" font-weight="400" text-anchor="start">2</text>
    </g>
    <g class="power-operator" data-power="1/2" aria-label="Square root">
      <text x="160" y="359" fill="#2f6fb3" font-size="31" font-weight="400" text-anchor="middle">( )</text>
      <text x="176" y="339" fill="#2f6fb3" font-size="12.5" font-weight="400" text-anchor="start">1/2</text>
    </g>
    <g class="power-operator" data-power="2" aria-label="Square">
      <text x="382" y="264" fill="#c66a1d" font-size="31" font-weight="400" text-anchor="middle">( )</text>
      <text x="398" y="244" fill="#c66a1d" font-size="12.5" font-weight="400" text-anchor="start">2</text>
    </g>
    <g class="power-operator" data-power="2" aria-label="Square">
      <text x="498" y="264" fill="#c66a1d" font-size="31" font-weight="400" text-anchor="middle">( )</text>
      <text x="514" y="244" fill="#c66a1d" font-size="12.5" font-weight="400" text-anchor="start">2</text>
    </g>
    <g class="power-operator" data-power="1/2" aria-label="Square root">
      <text x="440" y="359" fill="#c66a1d" font-size="31" font-weight="400" text-anchor="middle">( )</text>
      <text x="456" y="339" fill="#c66a1d" font-size="12.5" font-weight="400" text-anchor="start">1/2</text>
    </g>
  </g>
`;

const NS = 'http://www.w3.org/2000/svg';
const COLOURS = Object.freeze({
  visual: '#2f6fb3', auditory: '#c66a1d', late: '#7651a8'
});
const fmt = value => Number(value.toFixed(3)).toString();
const fmtTick = value => Number(value.toFixed(4)).toString();
const factorial = [1];
for (let n = 1; n <= 11; n++) factorial[n] = factorial[n - 1] * n;

// These kernels match the current compiled model, including its tau gain.
// Only the displayed curves are independently scaled to their absolute peaks.
function earlyKernel(n, x) {
  return Math.exp(-x) * (x ** n / factorial[n] - x ** (n + 2) / factorial[n + 2]);
}
function lateKernel(x) { return x * Math.exp(-x); }
function makeKernel(evaluate) {
  const points = Array.from({length: 401}, (_, i) => {
    const x = i / 10;
    return {x, y: evaluate(x)};
  });
  const peak = Math.max(...points.map(point => Math.abs(point.y)));
  const normalised = points.map(({x, y}) => ({x, y: y / peak}));
  // End the display window after the final lobe falls below 2% of peak.
  const lastActive = normalised.findLastIndex(point => Math.abs(point.y) > 0.02);
  const tail = normalised[Math.min(lastActive + 1, normalised.length - 1)].x;
  return {points: normalised, evaluate, peak, tail};
}
const KERNELS = Object.freeze({
  fast: makeKernel(x => earlyKernel(6, x)),
  slow: makeKernel(x => earlyKernel(9, x)),
  late: makeKernel(lateKernel)
});

function niceCeil(value) {
  const power = 10 ** Math.floor(Math.log10(value));
  const fraction = value / power;
  const step = [1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find(n => n >= fraction);
  return step * power;
}

function svgEl(name, attributes = {}, text = '') {
  const element = document.createElementNS(NS, name);
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, String(value));
  if (text) element.textContent = text;
  return element;
}

function buildSchematic(svg) {
  svg.setAttribute('viewBox', '0 0 600 1010');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-labelledby', 'mcd-a-title mcd-a-desc');
  svg.innerHTML = SCHEMATIC_MARKUP;
}

// Sample each filter in its own t/tau domain, then map it to the common axis.
// This retains narrow peaks even when another filter sets a much longer axis.
function responsePath(kernel, tau, timeMax, geometry) {
  const {left, top, width, height, yMin, yMax} = geometry;
  const sampleMax = timeMax / tau;
  const points = kernel.points.filter(point => point.x < sampleMax);
  points.push({x: sampleMax, y: kernel.evaluate(sampleMax) / kernel.peak});
  return points.map((point, i) => {
    const x = left + (point.x * tau / timeMax) * width;
    const y = top + (yMax - point.y) / (yMax - yMin) * height;
    return `${i ? 'L' : 'M'}${x.toFixed(3)} ${y.toFixed(3)}`;
  }).join(' ');
}

function createPlot(svg, kind, colour) {
  const H = 150, left = 43, right = 16, bottom = 34;
  let previousWidth = 0, previousAxis = null, previousTau = null;
  let geometry, tickLabels, timeLabel, constantLabel, paths;
  const kernels = kind === 'late' ? [KERNELS.late] : [KERNELS.fast, KERNELS.slow];

  function layout(W) {
    // SVG units follow the displayed width, so extra space widens the plot
    // without enlarging its text or making the entire panel taller.
    const compact = W < 360;
    const top = compact && kind !== 'late' ? 42 : 28;
    geometry = {left, top, width: W - left - right, height: H - top - bottom,
      yMin: kind === 'late' ? -0.05 : -1.12, yMax: 1.12};
    const {width, height, yMin, yMax} = geometry;
    svg.replaceChildren();
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    tickLabels = [];
    for (let i = 0; i <= 4; i++) {
      const x = left + i * width / 4;
      svg.appendChild(svgEl('line', {x1: x, y1: top, x2: x, y2: top + height, class: 'grid'}));
      const label = svgEl('text', {x, y: H - 19, 'text-anchor': 'middle'});
      svg.appendChild(label); tickLabels.push(label);
    }
    for (const value of kind === 'late' ? [0, 0.5, 1] : [-1, 0, 1]) {
      const y = top + (yMax - value) / (yMax - yMin) * height;
      svg.appendChild(svgEl('line', {x1: left, y1: y, x2: left + width, y2: y,
        class: value === 0 ? 'zero' : 'grid'}));
      svg.appendChild(svgEl('text', {x: left - 8, y: y + 4, 'text-anchor': 'end'}, String(value)));
    }
    svg.appendChild(svgEl('line', {x1: left, y1: top, x2: left, y2: top + height, class: 'axis'}));
    svg.appendChild(svgEl('line', {x1: left, y1: top + height, x2: left + width, y2: top + height, class: 'axis'}));
    timeLabel = svgEl('text', {x: left + width / 2, y: H - 3, 'text-anchor': 'middle'});
    svg.appendChild(timeLabel);
    svg.appendChild(svgEl('text', {x: 12, y: top + height / 2,
      transform: `rotate(-90 12 ${top + height / 2})`, 'text-anchor': 'middle'}, 'Normalised response'));
    constantLabel = svgEl('text', {x: W - right, y: compact && kind !== 'late' ? 30 : 15,
      'text-anchor': 'end', class: 'plot-constant'});
    svg.appendChild(constantLabel);
    if (kind !== 'late') {
      for (const [offset, label, secondary] of [[0, 'Fast', false], [88, 'Slow', true]]) {
        svg.appendChild(svgEl('line', {x1: left + offset, y1: 11, x2: left + offset + 23, y2: 11,
          class: `legend-line${secondary ? ' secondary' : ''}`, stroke: colour}));
        svg.appendChild(svgEl('text', {x: left + offset + 30, y: 15}, label));
      }
    }
    paths = kernels.map((kernel, i) => {
      const path = svgEl('path', {class: `response-line${i ? ' secondary' : ''}`, stroke: colour});
      svg.appendChild(path);
      return path;
    });
    previousWidth = W;
    previousAxis = null;
    previousTau = null;
  }

  return {
    update(tau, timeMax, label) {
      const W = Math.max(240, Math.round(svg.getBoundingClientRect().width || 520));
      if (W !== previousWidth) layout(W);
      const axisChanged = previousAxis !== timeMax;
      if (axisChanged) {
        const seconds = timeMax >= 1000;
        tickLabels.forEach((node, i) => {node.textContent = fmtTick(i * timeMax / 4 / (seconds ? 1000 : 1));});
        timeLabel.textContent = `Time (${seconds ? 's' : 'ms'})`;
      }
      if (axisChanged || previousTau !== tau) {
        kernels.forEach((kernel, i) => paths[i].setAttribute('d', responsePath(kernel, tau, timeMax, geometry)));
        constantLabel.textContent = `${label} = ${fmt(tau)} ms`;
      }
      previousAxis = timeMax; previousTau = tau;
    }
  };
}


// Analytical continuous-time filter magnitudes. The early transfer is
// tau * [(1 + s*tau)^-(n+1) - (1 + s*tau)^-(n+3)], n = 6 or 9.
// Both early curves share the Fast filter's peak as their normalising gain;
// the late two-pole filter is normalised by its DC gain, tauAV.
const FREQUENCY_FAST_PEAK_X = frequencyPeakX(6);
const FREQUENCY_SLOW_PEAK_X = frequencyPeakX(9);
const FREQUENCY_LATE_CORNER_X = Math.sqrt(Math.sqrt(2) - 1);
const FREQUENCY_FAST_PEAK_GAIN = frequencyEarlyGain(6, FREQUENCY_FAST_PEAK_X);

function frequencyPeakX(n) {
  const b = 4 * n + 6;
  return Math.sqrt(8 / (b + Math.sqrt(b * b + 16 * (n + 1))));
}

function frequencyEarlyGain(n, x) {
  return x * Math.hypot(x, 2) / (1 + x * x) ** ((n + 3) / 2);
}

function frequencyMagnitude(kind, n, frequencyHz, tauMs) {
  const x = 2 * Math.PI * frequencyHz * tauMs / 1000;
  return kind === 'late' ? 1 / (1 + x * x)
    : frequencyEarlyGain(n, x) / FREQUENCY_FAST_PEAK_GAIN;
}

function frequencyNiceBound(value, roundUp) {
  const power = 10 ** Math.floor(Math.log10(value));
  const fraction = value / power;
  const steps = roundUp ? [1, 2, 5, 10] : [10, 5, 2, 1];
  const step = steps.find(n => roundUp ? n >= fraction * (1 - 1e-12)
    : n <= fraction * (1 + 1e-12));
  return step * power;
}

function frequencyRange(vMs, aMs, lateMs) {
  if (![vMs, aMs, lateMs].every(value => Number.isFinite(value) && value > 0)) {
    return {min: 0.05, max: 100};
  }
  const features = [
    FREQUENCY_FAST_PEAK_X / (2 * Math.PI * vMs / 1000),
    FREQUENCY_SLOW_PEAK_X / (2 * Math.PI * vMs / 1000),
    FREQUENCY_FAST_PEAK_X / (2 * Math.PI * aMs / 1000),
    FREQUENCY_SLOW_PEAK_X / (2 * Math.PI * aMs / 1000),
    FREQUENCY_LATE_CORNER_X / (2 * Math.PI * lateMs / 1000)
  ];
  const low = Math.min(...features) / 10;
  const high = Math.max(...features) * 10;
  return {
    min: low < 0.05 ? frequencyNiceBound(low, false) : 0.05,
    max: high > 100 ? frequencyNiceBound(high, true) : 100
  };
}

function frequencyTickText(value) {
  return String(Number(value.toPrecision(6)));
}

function frequencyTicks(range, geometry) {
  const logMin = Math.log10(range.min);
  const logSpan = Math.log10(range.max) - logMin;
  const values = [range.min, range.max];
  for (let exponent = Math.floor(logMin); exponent <= Math.ceil(Math.log10(range.max)); exponent++) {
    for (const mantissa of [1, 2, 5]) {
      const value = mantissa * 10 ** exponent;
      if (value > range.min * (1 + 1e-10) && value < range.max * (1 - 1e-10)) values.push(value);
    }
  }
  const candidates = values.sort((a, b) => a - b).map(value => {
    const text = frequencyTickText(value);
    return {value, text, x: geometry.left + (Math.log10(value) - logMin) / logSpan * geometry.width,
      labelWidth: Math.max(7, text.length * 6.2), showLabel: false};
  });
  // Keep both bounds, favour decades, and use the same 1/2/5 grid for all
  // modalities. Only the labels are thinned when the column becomes narrow.
  const selected = [candidates[0], candidates[candidates.length - 1]];
  selected.forEach(tick => {tick.showLabel = true;});
  const middle = candidates.slice(1, -1);
  const priority = middle.filter(tick => Math.abs(Math.log10(tick.value) - Math.round(Math.log10(tick.value))) < 1e-8)
    .concat(middle.filter(tick => Math.abs(Math.log10(tick.value) - Math.round(Math.log10(tick.value))) >= 1e-8));
  for (const tick of priority) {
    if (selected.every(other => Math.abs(tick.x - other.x) >= Math.max(30, (tick.labelWidth + other.labelWidth) / 2 + 7))) {
      tick.showLabel = true;
      selected.push(tick);
    }
  }
  return candidates;
}

function createFrequencyPlot(svg, kind, colour) {
  const H = 150, left = 52, right = 16, bottom = 34;
  const orders = kind === 'late' ? [null] : [6, 9];
  let previousWidth = 0, previousMin = null, previousMax = null, previousTau = null;
  let geometry, tickGroup, paths, frequencySamples;
  let tickNodes = [];

  function layout(W) {
    const top = 28;
    geometry = {left, top, width: W - left - right, height: H - top - bottom, logYMin: -3, logYMax: Math.log10(1.12)};
    const {width, height, logYMin, logYMax} = geometry;
    svg.replaceChildren();
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    tickGroup = svgEl('g', {class: 'frequency-ticks'});
    svg.appendChild(tickGroup);
    tickNodes = [];
    for (const value of [1, 0.1, 0.01, 0.001]) {
      const y = top + (logYMax - Math.log10(value)) / (logYMax - logYMin) * height;
      svg.appendChild(svgEl('line', {x1: left, y1: y, x2: left + width, y2: y,
        class: 'grid'}));
      svg.appendChild(svgEl('text', {x: left - 8, y: y + 4, 'text-anchor': 'end'}, String(value)));
    }
    svg.appendChild(svgEl('line', {x1: left, y1: top, x2: left, y2: top + height, class: 'axis'}));
    svg.appendChild(svgEl('line', {x1: left, y1: top + height, x2: left + width, y2: top + height, class: 'axis'}));
    svg.appendChild(svgEl('text', {x: left + width / 2, y: H - 3, 'text-anchor': 'middle'}, 'Temporal frequency (Hz)'));
    svg.appendChild(svgEl('text', {x: 12, y: top + height / 2,
      transform: `rotate(-90 12 ${top + height / 2})`, 'text-anchor': 'middle'}, 'Normalised magnitude'));
    if (kind !== 'late') {
      for (const [offset, label, secondary] of [[0, 'Fast', false], [88, 'Slow', true]]) {
        svg.appendChild(svgEl('line', {x1: left + offset, y1: 11, x2: left + offset + 23, y2: 11,
          class: `legend-line${secondary ? ' secondary' : ''}`, stroke: colour}));
        svg.appendChild(svgEl('text', {x: left + offset + 30, y: 15}, label));
      }
    }
    // Clip true log-magnitude paths rather than clamping small values to a
    // false flat floor. A unique clip ID isolates each plot.
    const clipId = `${svg.id}-magnitude-clip`;
    const defs = svgEl('defs');
    const clip = svgEl('clipPath', {id: clipId});
    clip.appendChild(svgEl('rect', {x: left, y: top, width, height}));
    defs.appendChild(clip); svg.appendChild(defs);
    const curveGroup = svgEl('g', {'clip-path': `url(#${clipId})`});
    svg.appendChild(curveGroup);
    paths = orders.map((_, i) => {
      const path = svgEl('path', {class: `response-line${i ? ' secondary' : ''}`, stroke: colour});
      curveGroup.appendChild(path);
      return path;
    });
    previousWidth = W;
    previousMin = previousMax = previousTau = null;
  }

  function updateAxis(range) {
    const ticks = frequencyTicks(range, geometry);
    while (tickNodes.length < ticks.length) {
      const line = svgEl('line', {class: 'grid'});
      const label = svgEl('text', {'text-anchor': 'middle', y: H - 19, class: 'frequency-tick'});
      tickGroup.appendChild(line); tickGroup.appendChild(label);
      tickNodes.push({line, label});
    }
    tickNodes.forEach((nodes, i) => {
      const tick = ticks[i];
      if (!tick) {
        nodes.line.setAttribute('display', 'none');
        nodes.label.setAttribute('display', 'none');
        return;
      }
      nodes.line.removeAttribute('display');
      for (const [name, value] of Object.entries({x1: tick.x, x2: tick.x,
        y1: geometry.top, y2: geometry.top + geometry.height})) nodes.line.setAttribute(name, String(value));
      nodes.label.setAttribute('x', String(tick.x));
      nodes.label.textContent = tick.text;
      if (tick.showLabel) nodes.label.removeAttribute('display');
      else nodes.label.setAttribute('display', 'none');
    });
    const count = Math.max(180, Math.min(480, Math.ceil(geometry.width)));
    const logMin = Math.log10(range.min), logSpan = Math.log10(range.max) - logMin;
    frequencySamples = Array.from({length: count + 1}, (_, i) => ({
      frequency: 10 ** (logMin + i / count * logSpan),
      x: geometry.left + i / count * geometry.width
    }));
  }

  function response(n, tauMs, range) {
    const peakX = kind === 'late' ? FREQUENCY_LATE_CORNER_X
      : n === 6 ? FREQUENCY_FAST_PEAK_X : FREQUENCY_SLOW_PEAK_X;
    const featureFrequency = peakX / (2 * Math.PI * tauMs / 1000);
    const logMin = Math.log10(range.min), logSpan = Math.log10(range.max) - logMin;
    const extra = featureFrequency > range.min && featureFrequency < range.max ? {
      frequency: featureFrequency,
      x: geometry.left + (Math.log10(featureFrequency) - logMin) / logSpan * geometry.width
    } : null;
    const pieces = [];
    let inserted = false;
    function append(point) {
      const magnitude = frequencyMagnitude(kind, n, point.frequency, tauMs);
      const logMagnitude = Math.log10(Math.max(Number.MIN_VALUE, magnitude));
      const y = geometry.top + (geometry.logYMax - logMagnitude) /
        (geometry.logYMax - geometry.logYMin) * geometry.height;
      pieces.push(`${pieces.length ? 'L' : 'M'}${point.x.toFixed(3)} ${y.toFixed(3)}`);
    }
    for (const point of frequencySamples) {
      if (extra && !inserted && extra.frequency < point.frequency) {
        append(extra); inserted = true;
      }
      append(point);
    }
    return pieces.join(' ');
  }

  return {
    update(tauMs, range) {
      if (!(Number.isFinite(tauMs) && tauMs > 0 && range && Number.isFinite(range.min)
        && Number.isFinite(range.max) && range.min > 0 && range.max > range.min)) return;
      const W = Math.max(240, Math.round(svg.getBoundingClientRect().width || 520));
      if (W !== previousWidth) layout(W);
      const axisChanged = previousMin !== range.min || previousMax !== range.max;
      if (axisChanged) updateAxis(range);
      if (axisChanged || previousTau !== tauMs) {
        orders.forEach((n, i) => paths[i].setAttribute('d', response(n, tauMs, range)));
      }
      previousMin = range.min; previousMax = range.max;
      previousTau = tauMs;
    }
  };
}


export function createModelInspector({getTuning}) {
  const details = document.getElementById('modelInspector');
  const body = document.getElementById('modelInspectorBody');
  const schematic = document.getElementById('modelSchematic');
  const timeSVGs = ['visualFilterPlot', 'auditoryFilterPlot', 'lateFilterPlot']
    .map(id => document.getElementById(id));
  const frequencySVGs = ['visualFrequencyPlot', 'auditoryFrequencyPlot', 'lateFrequencyPlot']
    .map(id => document.getElementById(id));
  const timeView = document.getElementById('inspectorTimeView');
  const frequencyView = document.getElementById('inspectorFrequencyView');
  if (![details, body, schematic, timeView, frequencyView,
    ...timeSVGs, ...frequencySVGs].every(Boolean)) return {update() {}};

  buildSchematic(schematic);
  const kinds = ['biphasic', 'biphasic', 'late'];
  const colours = [COLOURS.visual, COLOURS.auditory, COLOURS.late];
  const plots = timeSVGs.map((svg, i) => createPlot(svg, kinds[i], colours[i]));
  const frequencyPlots = frequencySVGs.map((svg, i) => createFrequencyPlot(svg, kinds[i], colours[i]));
  const labels = ['schematicTauV', 'schematicTauA', 'schematicTauLateV', 'schematicTauLateA']
    .map(id => document.getElementById(id));
  const compactLayout = window.matchMedia('(max-width:900px)');
  // Native <details> starts closed in the HTML on every screen. Opening it
  // before this module finishes loading, or resizing later, retains user choice.
  details.dataset.ready = 'true';
  body.dataset.domain = frequencyView.checked ? 'frequency' : 'time';
  let pending = null, renderedKey = '', frame = 0, layoutDirty = true;

  function draw() {
    frame = 0;
    if (!pending || !details.open || document.hidden || (pending.key === renderedKey && !layoutDirty)) return;
    const {v, a, late: l, key} = pending;
    const earlyTail = Math.max(KERNELS.fast.tail, KERNELS.slow.tail);
    const timeMax = niceCeil(Math.max(earlyTail * v, earlyTail * a, KERNELS.late.tail * l));
    const range = frequencyRange(v, a, l);
    if (key !== renderedKey) {
      labels[0].textContent = `τV = ${fmt(v)} ms`;
      labels[1].textContent = `τA = ${fmt(a)} ms`;
      const lateText = `τAV = ${fmt(l)} ms`;
      for (const label of labels.slice(2)) {
        label.textContent = lateText;
        label.setAttribute('font-size', String(Math.max(10, 12 - Math.max(0, lateText.length - 15) * 0.5)));
      }
    }
    const values = [v, a, l], symbols = ['τV', 'τA', 'τAV'];
    if (!compactLayout.matches || body.dataset.domain === 'time') {
      plots.forEach((plot, i) => plot.update(values[i], timeMax, symbols[i]));
    }
    if (!compactLayout.matches || body.dataset.domain === 'frequency') {
      frequencyPlots.forEach((plot, i) => plot.update(values[i], range));
    }
    renderedKey = key;
    layoutDirty = false;
  }
  function schedule() {
    if (details.open && !document.hidden && pending && (pending.key !== renderedKey || layoutDirty) && !frame) {
      frame = requestAnimationFrame(draw);
    }
  }
  function update(p) {
    if (!p) return;
    const v = Number(p.v) * Number(p.scale), a = Number(p.a) * Number(p.scale), l = Number(p.late) * Number(p.scale);
    if (![v, a, l].every(value => Number.isFinite(value) && value > 0)) return;
    pending = {v, a, late: l, key: `${v}|${a}|${l}`};
    schedule();
  }
  function visibilityChanged() {
    if ((!details.open || document.hidden) && frame) {cancelAnimationFrame(frame); frame = 0;}
    schedule();
  }
  details.addEventListener('toggle', () => {
    details.dataset.userToggled = 'true';
    if (details.open) layoutDirty = true;
    visibilityChanged();
  });
  const resizePlots = () => {layoutDirty = true; schedule();};
  const selectDomain = () => {
    body.dataset.domain = frequencyView.checked ? 'frequency' : 'time';
    resizePlots();
  };
  timeView.addEventListener('change', selectDomain);
  frequencyView.addEventListener('change', selectDomain);
  document.addEventListener('visibilitychange', visibilityChanged);
  if (typeof ResizeObserver === 'function') {
    const observer = new ResizeObserver(resizePlots);
    for (const svg of [...timeSVGs, ...frequencySVGs]) observer.observe(svg);
  } else {
    window.addEventListener('resize', resizePlots);
  }
  compactLayout.addEventListener?.('change', resizePlots);
  update(getTuning());
  return {update};
}
