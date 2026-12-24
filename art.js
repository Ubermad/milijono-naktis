// Veikėjai ir temų emblemos (SVG). Nuotaika keičiama klase ant .who: neutral, happy, sad, think
const FACE = (skin, shade, brow, lip='#b4483f') => `
 <ellipse cx="59" cy="103" rx="8" ry="11" fill="${shade}"/><ellipse cx="141" cy="103" rx="8" ry="11" fill="${shade}"/>
 <path d="M60 88Q60 50 100 50T140 88Q142 124 124 141Q100 158 76 141Q58 124 60 88Z" fill="${skin}"/>
 <path d="M122 55Q140 64 140 88Q142 124 124 141Q113 149 101 150Q124 132 126 102Q128 74 122 55Z" fill="${shade}" opacity=".55"/>
 <g class="eyes"><ellipse cx="83" cy="99" rx="9" ry="10" fill="#fff"/><ellipse cx="117" cy="99" rx="9" ry="10" fill="#fff"/>
 <g class="pup"><circle cx="84" cy="100" r="5" fill="#22182c"/><circle cx="118" cy="100" r="5" fill="#22182c"/><circle cx="86" cy="98" r="1.7" fill="#fff"/><circle cx="120" cy="98" r="1.7" fill="#fff"/></g></g>
 <g class="brow" stroke="${brow}" stroke-width="4.5" stroke-linecap="round" fill="none"><path class="bl" d="M73 84Q82 78 92 83"/><path class="br" d="M108 83Q118 78 127 84"/></g>
 <path d="M99 104Q94 116 102 117" stroke="${shade}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
 <g class="cheek" fill="#ff7d7d" opacity=".32"><circle cx="72" cy="119" r="8"/><circle cx="128" cy="119" r="8"/></g>
 <path class="m neutral" d="M88 129Q100 136 113 128" stroke="${lip}" stroke-width="4" fill="none" stroke-linecap="round"/>
 <path class="m think" d="M91 131Q101 127 110 132" stroke="${lip}" stroke-width="4" fill="none" stroke-linecap="round"/>
 <g class="m happy"><path d="M82 124Q100 130 118 124Q115 146 100 146T82 124Z" fill="#6d1a22"/><path d="M84 125Q100 131 116 125L115 130Q100 135 85 130Z" fill="#fff"/><path d="M91 142Q100 135 109 142Q100 148 91 142Z" fill="#f0757a"/></g>
 <path class="m sad" d="M86 137Q100 124 114 137" stroke="${lip}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
const BODY = (c, d) => `<path d="M14 232Q14 176 66 164L134 164Q186 176 186 232Z" fill="${c}"/><path d="M134 164Q186 176 186 232L140 232Q150 190 134 164Z" fill="${d}"/>`;
const NECK = (s, d) => `<path d="M83 136H117V166Q100 182 83 166Z" fill="${s}"/><path d="M83 146Q100 162 117 146V158Q100 168 83 154Z" fill="${d}" opacity=".7"/>`;
const HEROES = [
 // keliautoja su vėliavų skara
 `<path d="M100 26Q40 24 42 88Q26 104 40 126Q28 146 48 162Q60 178 78 166L122 166Q142 178 152 162Q172 146 160 126Q174 104 158 88Q160 24 100 26Z" fill="#7a2e1d"/>
  <path d="M140 44Q160 60 158 88Q174 104 160 126Q172 146 152 162Q142 174 126 168Q146 110 140 44Z" fill="#571c12"/>
  ${BODY('#149aa6','#0c6f80')}${NECK('#f0b792','#cf8d6b')}
  <path d="M66 160Q100 186 134 160L140 174Q100 202 60 174Z" fill="#fdb913"/><path d="M62 170Q100 196 138 170L141 178Q100 206 59 178Z" fill="#00845a"/><path d="M60 177Q100 204 140 177L142 186Q100 213 58 186Z" fill="#c1272d"/>
  <path d="M118 188L142 184L150 222L128 228Z" fill="#fdb913"/><path d="M122 200L145 196L147 208L125 213Z" fill="#00845a"/><path d="M125 213L147 208L150 222L128 228Z" fill="#c1272d"/>
  ${FACE('#f6c6a3','#d9977a','#5a2014','#c2354a')}
  <path d="M58 98Q52 48 100 42Q148 46 142 98Q138 74 116 66Q94 84 66 76Q60 84 58 98Z" fill="#8d3823"/><path d="M70 58Q92 44 122 54" stroke="#b9553a" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle cx="57" cy="122" r="7" fill="#2a8fd8"/><path d="M52 120q5-5 9 0q-2 6-7 6z" fill="#5fc27a"/><circle cx="143" cy="122" r="7" fill="#2a8fd8"/><path d="M138 120q5-5 9 0q-2 6-7 6z" fill="#5fc27a"/>`,
 // kino režisierius su berete ir 3D akiniais
 `${BODY('#2b2b3d','#191926')}${NECK('#eab38c','#c78a66')}<path d="M76 152Q100 168 124 152L128 176Q100 190 72 176Z" fill="#3b3b52"/>
  <path d="M60 164L96 232H78L48 170Z" fill="#c22b35"/><path d="M140 164L104 232H122L152 170Z" fill="#8f1b27"/>
  ${FACE('#f0bf9a','#cf9270','#3a2418')}
  <path d="M60 108Q62 118 74 122Q100 112 126 122Q138 118 140 108Q144 156 100 162Q56 156 60 108ZM82 126Q80 148 100 148T118 126Q100 119 82 126Z" fill="#4a2e1e" fill-rule="evenodd"/>
  <g><path d="M66 88H134V108Q134 114 126 114H110Q104 114 100 105Q96 114 90 114H74Q66 114 66 108Z" fill="#fff"/><path d="M71 92H96V104Q94 110 88 110H77Q71 110 71 104Z" fill="#e33c46" opacity=".82"/><path d="M104 92H129V104Q129 110 123 110H112Q106 110 104 104Z" fill="#23b3dd" opacity=".82"/><path d="M74 95L82 94L77 105Z" fill="#fff" opacity=".55"/><path d="M107 95L115 94L110 105Z" fill="#fff" opacity=".55"/></g>
  <path d="M52 72Q36 40 86 34Q142 24 154 52Q158 68 140 74Q100 58 52 72Z" fill="#c22b35"/><path d="M118 33Q150 34 154 52Q158 68 140 74Q132 68 122 66Q146 52 118 33Z" fill="#8f1b27"/><path d="M96 34q2-10 9-10" stroke="#c22b35" stroke-width="6" stroke-linecap="round" fill="none"/>`,
 // lenktynininkas
 `${BODY('#f08a1a','#c1610b')}${NECK('#dca27a','#b67a55')}<path d="M70 160L100 186L130 160L136 172L100 206L64 172Z" fill="#fff"/>
  <path d="M30 186L58 176V232H38Z" fill="#1c2438"/><path d="M170 186L142 176V232H162Z" fill="#111827"/><g fill="#fff"><path d="M112 204h12v8h-12zM124 212h12v8h-12z"/></g><path d="M112 212h12v8h-12zM124 204h12v8h-12z" fill="#1c2438"/>
  <path d="M57 100Q50 46 100 44T143 100L136 82H64Z" fill="#1d1a1f"/>
  ${FACE('#e8b48d','#c28660','#1d1a1f')}
  <path d="M70 126Q74 150 100 154Q126 150 130 126Q124 142 100 143T70 126Z" fill="#1d1a1f" opacity=".25"/>
  <path d="M56 78Q54 34 100 32T144 78Q100 62 56 78Z" fill="#f4f4f8"/><path d="M118 35Q144 42 144 78Q136 74 126 72Q134 52 118 35Z" fill="#c4c8d8"/><path d="M90 33H108L110 68H88Z" fill="#e02f35"/>
  <path d="M52 74Q100 52 148 74V82Q100 62 52 82Z" fill="#26324d"/><path d="M62 58Q80 48 96 56V70Q78 72 64 76Z" fill="#6fd3f2" stroke="#26324d" stroke-width="4"/><path d="M138 58Q120 48 104 56V70Q122 72 136 76Z" fill="#6fd3f2" stroke="#26324d" stroke-width="4"/><path d="M68 62L80 56L74 70Z" fill="#fff" opacity=".7"/><path d="M110 62L120 56L114 70Z" fill="#fff" opacity=".7"/>`,
 // retro animacijos žinovė su antenomis
 `<path d="M100 34Q44 34 46 96Q42 140 56 156Q78 164 84 150L116 150Q122 164 144 156Q158 140 154 96Q156 34 100 34Z" fill="#e9b949"/><path d="M134 46Q156 62 154 96Q158 140 144 156Q132 162 122 156Q142 110 134 46Z" fill="#c08c24"/>
  ${BODY('#7d3fb5','#592987')}${NECK('#f6c9ab','#d79c7e')}<path d="M68 162Q100 188 132 162L138 172Q100 202 62 172Z" fill="#f5e6ff"/>
  <g stroke="#ffd7f0" stroke-width="4" fill="none"><path d="M26 206l12-10l12 10l12-10l12 10l12-10l14 10l12-10l12 10l12-10l12 10l12-10l12 10"/></g><g fill="#ff9ed2"><circle cx="38" cy="220" r="4"/><circle cx="68" cy="220" r="4"/><circle cx="100" cy="220" r="4"/><circle cx="132" cy="220" r="4"/><circle cx="162" cy="220" r="4"/></g>
  ${FACE('#fbd3b8','#e0a287','#a87416','#d0366e')}
  <path d="M56 104Q50 48 100 46Q150 48 144 104Q140 82 134 74Q100 84 66 74Q60 84 56 104Z" fill="#f3cb62"/>
  <path d="M52 66Q100 36 148 66L146 76Q100 48 54 76Z" fill="#ff5fa8"/><g stroke="#d9dce8" stroke-width="4" stroke-linecap="round"><path d="M86 50L62 12"/><path d="M114 50L138 12"/></g><circle cx="61" cy="11" r="6" fill="#ffe25e"/><circle cx="139" cy="11" r="6" fill="#ffe25e"/>
  <g fill="none" stroke="#e8317f" stroke-width="5"><circle cx="83" cy="100" r="16"/><circle cx="117" cy="100" r="16"/></g><path d="M60 96L67 97M140 96L133 97" stroke="#e8317f" stroke-width="5"/>`
];
const hero = i => `<svg class="hero" viewBox="0 0 200 232" aria-hidden="true">${HEROES[i]}</svg>`;

// Vedėjas: šaltibarščių dubuo su fraku, akys iš kiaušinio pusių
const HOST = `<svg class="host" viewBox="0 0 260 300" aria-hidden="true">
 <path d="M30 300Q28 226 92 208L168 208Q232 226 230 300Z" fill="#241046"/><path d="M168 208Q232 226 230 300H176Q196 246 168 208Z" fill="#170830"/>
 <path d="M104 204L130 300L156 204Z" fill="#fff"/><path d="M100 206L64 228L88 240L78 252L126 300Z" fill="#ffc94a"/><path d="M160 206L196 228L172 240L182 252L134 300Z" fill="#d9942a"/>
 <circle cx="130" cy="252" r="4" fill="#241046"/><circle cx="130" cy="272" r="4" fill="#241046"/>
 <path d="M130 216L98 200V234ZM130 216L162 200V234Z" fill="#38b45a"/><circle cx="130" cy="216" r="8" fill="#1f7d3b"/>
 <g class="arm"><path d="M214 296Q246 262 226 214" stroke="#241046" stroke-width="26" fill="none" stroke-linecap="round"/><circle cx="224" cy="204" r="15" fill="#fff"/><path d="M226 206L214 142" stroke="#c9d0e2" stroke-width="7" stroke-linecap="round"/><ellipse cx="211" cy="126" rx="14" ry="20" fill="#e6ebf7" transform="rotate(-10 211 126)"/><ellipse cx="209" cy="124" rx="8" ry="13" fill="#aab4cc" transform="rotate(-10 209 124)"/></g>
 <g class="head">
  <path d="M94 196H166L158 210H102Z" fill="#c3cbe0"/>
  <path d="M38 104Q40 200 130 200T222 104Z" fill="#f7f9ff"/><path d="M182 104H222Q220 200 130 200Q186 180 182 104Z" fill="#c9d1e8"/>
  <path d="M41 124Q130 146 219 124L217 136Q130 158 43 136Z" fill="#2f63d6"/>
  <ellipse cx="130" cy="104" rx="94" ry="24" fill="#fff"/><ellipse cx="130" cy="105" rx="85" ry="19" fill="#ff5fa2"/><path d="M50 100Q130 72 210 100Q130 90 50 100Z" fill="#d63a80"/>
  <path d="M62 112q20-9 34 0t34 0" stroke="#ffd0e4" stroke-width="5" fill="none" stroke-linecap="round"/>
  <g fill="none" stroke="#2fa84f" stroke-width="4" stroke-linecap="round" class="dill"><path d="M130 92Q126 58 136 22M133 68l-16-12M132 56l16-14M133 42l-13-10M134 32l11-10"/><path d="M168 96Q176 70 192 56M176 78l-3-16M183 66l14 1"/><path d="M92 96Q84 70 68 56M84 78l3-16M77 66l-14 1"/></g>
  <ellipse cx="186" cy="110" rx="17" ry="8" fill="#8fd76a" stroke="#3f9a3a" stroke-width="3"/><circle cx="182" cy="109" r="1.8" fill="#eaffd8"/><circle cx="190" cy="111" r="1.8" fill="#eaffd8"/>
  <g class="eyes"><ellipse cx="102" cy="92" rx="23" ry="29" fill="#fff" stroke="#dfe3f0" stroke-width="2"/><ellipse cx="156" cy="92" rx="23" ry="29" fill="#fff" stroke="#dfe3f0" stroke-width="2"/><circle cx="104" cy="96" r="14" fill="#ffc22e"/><circle cx="154" cy="96" r="14" fill="#ffc22e"/><g class="pup"><circle cx="106" cy="97" r="6.5" fill="#1c1024"/><circle cx="152" cy="97" r="6.5" fill="#1c1024"/><circle cx="108" cy="94" r="2.2" fill="#fff"/><circle cx="154" cy="94" r="2.2" fill="#fff"/></g></g>
  <g class="brow" stroke="#5b2a12" stroke-width="7" stroke-linecap="round" fill="none"><path class="bl" d="M80 60Q98 46 116 58"/><path class="br" d="M142 58Q160 46 178 60"/></g>
  <g class="mouth"><path d="M104 164Q130 172 156 164Q152 190 130 190T104 164Z" fill="#6d1235"/><path d="M116 184Q130 172 144 184Q130 192 116 184Z" fill="#ff7fb3"/></g>
  <path d="M130 158Q112 146 98 158Q86 168 76 156Q80 176 100 172Q120 170 130 160Q140 170 160 172Q180 176 184 156Q174 168 162 158Q148 146 130 158Z" fill="#5b2a12"/>
 </g></svg>`;

const EMBLEM = {
 flags:`<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="44" fill="#1a78c9"/><path d="M80 21A44 44 0 0 1 60 104Q92 70 80 21Z" fill="#115a9c"/><path d="M28 40Q44 24 60 32Q62 46 48 52Q40 66 30 60ZM66 60Q84 54 94 66Q86 88 72 92Q62 76 66 60ZM72 28Q86 30 92 42L78 44Z" fill="#59c98a"/><path d="M58 6V74" stroke="#f4f4f8" stroke-width="4" stroke-linecap="round"/><path d="M60 8Q76 0 90 8T116 8V20Q102 28 90 20T60 20Z" fill="#fdb913"/><path d="M60 20Q76 12 90 20T116 20V31Q102 39 90 31T60 31Z" fill="#00845a"/><path d="M60 31Q76 23 90 31T116 31V42Q102 50 90 42T60 42Z" fill="#c1272d"/></svg>`,
 film:`<svg viewBox="0 0 120 120"><g transform="rotate(-12 20 46)"><path d="M12 30H104V46H12Z" fill="#fff"/><path d="M12 30h14l-10 16h-4zM40 30h16L46 46H30zM70 30h16L76 46H60zM100 30h4v12l-3 4H90z" fill="#22222e"/></g><path d="M12 50H108V104Q108 108 104 108H16Q12 108 12 104Z" fill="#2c2c3c"/><path d="M12 50H108V64H12Z" fill="#fff"/><path d="M12 50h12l10 14H18zM40 50h14l10 14H50zM70 50h14l10 14H80z" fill="#22222e"/><path d="M52 74L76 87L52 100Z" fill="#ff5148"/></svg>`,
 car:`<svg viewBox="0 0 120 120"><ellipse cx="60" cy="92" rx="54" ry="7" fill="#000" opacity=".35"/><path d="M6 78Q4 60 22 57L36 56Q48 36 66 36Q86 37 96 56Q114 58 116 72V82Q116 86 110 86H12Q7 86 6 78Z" fill="#f6a11c"/><path d="M6 74H116V82Q116 86 110 86H12Q7 86 6 78Z" fill="#c36c0b"/><path d="M42 56Q50 43 62 42V56ZM67 42Q82 43 89 56H67Z" fill="#aee6f7"/><circle cx="32" cy="86" r="14" fill="#1b1b26"/><circle cx="32" cy="86" r="7" fill="#d6dbea"/><circle cx="92" cy="86" r="14" fill="#1b1b26"/><circle cx="92" cy="86" r="7" fill="#d6dbea"/><path d="M108 62l8 4v6h-8z" fill="#fff6b8"/><path d="M36 60H74" stroke="#ffd27a" stroke-width="3" stroke-linecap="round"/></svg>`,
 tv:`<svg viewBox="0 0 120 120"><path d="M60 30L36 6M60 30L84 6" stroke="#d9dce8" stroke-width="4" stroke-linecap="round"/><rect x="8" y="28" width="104" height="76" rx="10" fill="#8a4a24"/><path d="M8 88H112V94Q112 104 102 104H18Q8 104 8 94Z" fill="#5f2f14"/><rect x="16" y="36" width="68" height="58" rx="14" fill="#9fe6e0"/><path d="M37 62Q30 40 38 40T46 58Q50 56 54 58Q54 40 62 40T63 62Q70 70 64 80Q50 92 36 80Q30 70 37 62Z" fill="#8d95ab"/><circle cx="44" cy="69" r="3" fill="#1c1024"/><circle cx="56" cy="69" r="3" fill="#1c1024"/><path d="M47 76h6l-3 4z" fill="#ff7fa8"/><circle cx="98" cy="48" r="7" fill="#f3d9a8"/><circle cx="98" cy="68" r="7" fill="#f3d9a8"/><path d="M92 82h12M92 88h12" stroke="#f3d9a8" stroke-width="3"/><path d="M28 104l-6 10M92 104l6 10" stroke="#5f2f14" stroke-width="5" stroke-linecap="round"/></svg>`
};
