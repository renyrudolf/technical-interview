import { motion } from 'framer-motion';

function CocktailIllustration({ variant = 'berry', className = '' }) {
  if (variant === 'citrus-goblet') {
    return (
      <svg className={`cocktail-svg ${className}`.trim()} viewBox="0 0 280 380" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="citrus-liquid" x1="72" y1="104" x2="214" y2="254" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f5fff4" />
            <stop offset="0.4" stopColor="#e1ffd4" />
            <stop offset="1" stopColor="#8dff5f" />
          </linearGradient>
          <radialGradient id="citrus-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(145 162) rotate(90) scale(176 136)">
            <stop stopColor="#c6ff65" stopOpacity="0.3" />
            <stop offset="1" stopColor="#35f2ff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="144" cy="174" rx="126" ry="156" fill="url(#citrus-glow)" />
        <path d="M106 84H172C190 84 204 99 204 117V207C204 234 182 256 154 256H124C96 256 74 234 74 207V117C74 99 89 84 106 84Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.74)" strokeWidth="4"/>
        <path d="M85 116C85 100 98 88 114 88H166C181 88 194 100 194 116V202C194 221 179 237 160 237H119C100 237 85 221 85 202V116Z" fill="url(#citrus-liquid)" fillOpacity="0.72"/>
        <path d="M89 124C123 116 156 116 191 124" stroke="rgba(255,255,255,0.55)" strokeWidth="4" strokeLinecap="round"/>
        <circle cx="102" cy="104" r="22" stroke="rgba(207,255,131,0.95)" strokeWidth="7"/>
        <path d="M102 82V126M80 104H124M86 88L118 120M86 120L118 88" stroke="rgba(207,255,131,0.55)" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="146" cy="124" r="26" stroke="rgba(207,255,131,0.78)" strokeWidth="6"/>
        <path d="M146 98V150M120 124H172M126 106L166 142M126 142L166 106" stroke="rgba(207,255,131,0.44)" strokeWidth="2.8" strokeLinecap="round"/>
        <path d="M89 65C107 53 132 60 139 81" stroke="rgba(94,255,147,0.82)" strokeWidth="6" strokeLinecap="round"/>
        <path d="M92 60C101 43 118 35 135 41" stroke="rgba(94,255,147,0.62)" strokeWidth="5" strokeLinecap="round"/>
        <circle cx="129" cy="174" r="13" fill="rgba(255,255,255,0.16)"/>
        <circle cx="166" cy="190" r="17" fill="rgba(255,255,255,0.12)"/>
        <circle cx="112" cy="216" r="14" fill="rgba(255,255,255,0.14)"/>
        <path d="M114 256H164C165 285 167 310 173 336H105C111 310 113 285 114 256Z" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.65)" strokeWidth="3.2"/>
        <ellipse cx="140" cy="342" rx="44" ry="11" fill="rgba(255,255,255,0.14)"/>
      </svg>
    );
  }

  if (variant === 'ruby-martini') {
    return (
      <svg className={`cocktail-svg ${className}`.trim()} viewBox="0 0 280 380" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="ruby-liquid" x1="58" y1="98" x2="214" y2="198" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ff8ca6" />
            <stop offset="0.48" stopColor="#ff4567" />
            <stop offset="1" stopColor="#cc143e" />
          </linearGradient>
          <radialGradient id="ruby-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(140 148) rotate(90) scale(156 126)">
            <stop stopColor="#ff638a" stopOpacity="0.42" />
            <stop offset="1" stopColor="#ff638a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="140" cy="156" rx="124" ry="142" fill="url(#ruby-glow)" />
        <path d="M46 96C73 66 208 66 235 96L160 190H121L46 96Z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.78)" strokeWidth="4" strokeLinejoin="round"/>
        <path d="M59 104C84 82 196 82 221 104L153 187H128L59 104Z" fill="url(#ruby-liquid)" fillOpacity="0.84"/>
        <path d="M63 106C91 97 189 97 217 106" stroke="rgba(255,255,255,0.55)" strokeWidth="4" strokeLinecap="round"/>
        <ellipse cx="92" cy="96" rx="5.5" ry="5.5" fill="rgba(255,255,255,0.3)"/>
        <ellipse cx="115" cy="92" rx="4" ry="4" fill="rgba(255,255,255,0.24)"/>
        <ellipse cx="143" cy="89" rx="6" ry="6" fill="rgba(255,255,255,0.18)"/>
        <path d="M139 191V318" stroke="rgba(255,255,255,0.75)" strokeWidth="6" strokeLinecap="round"/>
        <ellipse cx="139" cy="326" rx="42" ry="10" fill="rgba(255,255,255,0.16)"/>
        <path d="M212 98C228 88 245 89 258 100" stroke="rgba(255,223,93,0.82)" strokeWidth="6" strokeLinecap="round"/>
        <circle cx="243" cy="99" r="21" stroke="rgba(255,223,93,0.9)" strokeWidth="7"/>
        <path d="M243 78V120M222 99H264" stroke="rgba(255,223,93,0.55)" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="122" cy="83" r="4.5" fill="#ffd7ef"/>
        <circle cx="136" cy="80" r="4.5" fill="#ffd7ef"/>
        <circle cx="151" cy="83" r="4.5" fill="#ffd7ef"/>
      </svg>
    );
  }

  if (variant === 'olive-martini') {
    return (
      <svg className={`cocktail-svg ${className}`.trim()} viewBox="0 0 260 380" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="olive-liquid" x1="72" y1="86" x2="186" y2="166" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f8fff2" />
            <stop offset="1" stopColor="#efe9cf" />
          </linearGradient>
          <radialGradient id="olive-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(128 148) rotate(90) scale(150 118)">
            <stop stopColor="#fef0b2" stopOpacity="0.24" />
            <stop offset="1" stopColor="#fef0b2" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="130" cy="154" rx="112" ry="136" fill="url(#olive-glow)" />
        <path d="M44 90C74 64 186 64 216 90L145 182H116L44 90Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.78)" strokeWidth="4" strokeLinejoin="round"/>
        <path d="M56 96C84 77 177 77 204 96L138 181H123L56 96Z" fill="url(#olive-liquid)" fillOpacity="0.88"/>
        <path d="M126 182V318" stroke="rgba(255,255,255,0.75)" strokeWidth="6" strokeLinecap="round"/>
        <ellipse cx="126" cy="327" rx="42" ry="10" fill="rgba(255,255,255,0.15)"/>
        <path d="M141 76L184 44" stroke="rgba(255,255,255,0.7)" strokeWidth="4" strokeLinecap="round"/>
        <circle cx="171" cy="54" r="16" fill="rgba(161,217,75,0.96)" stroke="rgba(255,255,255,0.62)" strokeWidth="3"/>
        <circle cx="189" cy="40" r="16" fill="rgba(135,195,55,0.96)" stroke="rgba(255,255,255,0.62)" strokeWidth="3"/>
        <circle cx="171" cy="54" r="4" fill="rgba(98,67,34,0.55)"/>
        <circle cx="189" cy="40" r="4" fill="rgba(98,67,34,0.55)"/>
      </svg>
    );
  }

  if (variant === 'bow-coupe') {
    return (
      <svg className={`cocktail-svg ${className}`.trim()} viewBox="0 0 280 380" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bow-liquid" x1="58" y1="98" x2="218" y2="162" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffd5e7" />
            <stop offset="1" stopColor="#ff7ead" />
          </linearGradient>
          <radialGradient id="bow-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(138 156) rotate(90) scale(162 126)">
            <stop stopColor="#ff8fca" stopOpacity="0.32" />
            <stop offset="1" stopColor="#ff8fca" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="138" cy="160" rx="118" ry="134" fill="url(#bow-glow)" />
        <path d="M66 90C79 72 104 62 138 62C172 62 198 72 211 90V114C211 129 198 142 183 142H94C79 142 66 129 66 114V90Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.78)" strokeWidth="4"/>
        <path d="M73 98C86 83 107 76 138 76C169 76 190 83 203 98V111C203 123 193 133 181 133H95C83 133 73 123 73 111V98Z" fill="url(#bow-liquid)" fillOpacity="0.82"/>
        <path d="M93 142H183" stroke="rgba(255,255,255,0.46)" strokeWidth="3"/>
        <path d="M138 142V300" stroke="rgba(255,255,255,0.74)" strokeWidth="6" strokeLinecap="round"/>
        <ellipse cx="138" cy="308" rx="46" ry="11" fill="rgba(255,255,255,0.15)"/>
        <path d="M138 220C125 197 92 196 78 220C68 237 70 258 92 266C111 272 126 259 138 239C150 259 165 272 184 266C206 258 208 237 198 220C184 196 151 197 138 220Z" fill="rgba(255,162,197,0.82)" stroke="rgba(255,255,255,0.56)" strokeWidth="3" strokeLinejoin="round"/>
        <circle cx="138" cy="236" r="10" fill="rgba(255,122,173,0.96)" stroke="rgba(255,255,255,0.44)" strokeWidth="2"/>
      </svg>
    );
  }

  return (
    <svg className={`cocktail-svg ${className}`.trim()} viewBox="0 0 300 380" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="berry-liquid" x1="72" y1="90" x2="234" y2="290" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ff8cf0" />
          <stop offset="0.44" stopColor="#8a4dff" />
          <stop offset="1" stopColor="#1c0d3e" />
        </linearGradient>
        <radialGradient id="berry-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(149 170) rotate(90) scale(160 150)">
          <stop stopColor="#ff4fd8" stopOpacity="0.42" />
          <stop offset="1" stopColor="#35f2ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="150" cy="178" rx="132" ry="148" fill="url(#berry-glow)" />
      <path d="M76 94C76 75 91 60 111 60H190C210 60 226 75 226 94V246C226 271 205 292 180 292H122C97 292 76 271 76 246V94Z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.72)" strokeWidth="4"/>
      <path d="M88 120C88 99 105 82 125 82H176C196 82 214 99 214 120V230C214 248 200 267 182 267H120C102 267 88 248 88 230V120Z" fill="url(#berry-liquid)" fillOpacity="0.74"/>
      <path d="M89 134C118 125 150 125 213 137" stroke="rgba(255,255,255,0.55)" strokeWidth="4" strokeLinecap="round"/>
      <path d="M199 51C183 33 150 28 137 35" stroke="rgba(180,255,57,0.78)" strokeWidth="6" strokeLinecap="round"/>
      <path d="M175 49C190 73 205 95 223 112" stroke="rgba(180,255,57,0.72)" strokeWidth="5" strokeLinecap="round"/>
      <ellipse cx="202" cy="38" rx="16" ry="18" fill="rgba(118,50,255,0.82)" stroke="rgba(255,255,255,0.55)"/>
      <ellipse cx="214" cy="55" rx="16" ry="18" fill="rgba(91,35,219,0.85)" stroke="rgba(255,255,255,0.55)"/>
      <ellipse cx="222" cy="25" rx="14" ry="16" fill="rgba(74,18,190,0.88)" stroke="rgba(255,255,255,0.55)"/>
      <circle cx="127" cy="116" r="13" fill="rgba(255,255,255,0.2)"/>
      <circle cx="169" cy="160" r="18" fill="rgba(255,255,255,0.16)"/>
      <circle cx="126" cy="184" r="15" fill="rgba(255,255,255,0.18)"/>
      <circle cx="188" cy="213" r="12" fill="rgba(255,255,255,0.16)"/>
      <circle cx="93" cy="334" r="13" fill="rgba(122,92,255,0.55)"/>
      <circle cx="118" cy="350" r="10" fill="rgba(255,79,216,0.4)"/>
    </svg>
  );
}

const orbs = [
  { className: 'orb orb-a', duration: 18, x: [0, 60, -30, 0], y: [0, -25, 24, 0] },
  { className: 'orb orb-b', duration: 24, x: [0, -35, 28, 0], y: [0, 30, -18, 0] },
  { className: 'orb orb-c', duration: 20, x: [0, 24, -42, 0], y: [0, -30, 10, 0] },
  { className: 'orb orb-d', duration: 22, x: [0, -18, 44, 0], y: [0, 18, -26, 0] },
  { className: 'orb orb-e', duration: 26, x: [0, 26, -16, 0], y: [0, -18, 32, 0] },
  { className: 'orb orb-f', duration: 17, x: [0, 18, -18, 0], y: [0, 12, -20, 0] },
  { className: 'orb orb-g', duration: 21, x: [0, -30, 24, 0], y: [0, -18, 26, 0] }
];

export default function NeonBackground() {
  return (
    <div className="background-layer editorial-night" aria-hidden="true">
      <div className="animated-mesh mesh-one" />
      <div className="animated-mesh mesh-two" />
      <div className="animated-mesh mesh-three" />
      <div className="animated-mesh mesh-four" />
      <div className="animated-mesh mesh-five" />
      <div className="grid-glow" />
      <div className="scan-lines" />
      <div className="velvet-noise" />
      <div className="aurora-sweep aurora-one" />
      <div className="aurora-sweep aurora-two" />
      <div className="aurora-sweep aurora-three" />

      {orbs.map((orb) => (
        <motion.div
          key={orb.className}
          className={orb.className}
          animate={{
            x: orb.x,
            y: orb.y,
            scale: [1, 1.18, 0.9, 1],
            rotate: [0, 35, -28, 0],
            filter: ['blur(12px)', 'blur(18px)', 'blur(12px)']
          }}
          transition={{ duration: orb.duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      <motion.div
        className="shape diamond-shape"
        animate={{ rotate: [45, 210, 405], y: [0, -36, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="shape ring-shape"
        animate={{ scale: [1, 1.28, 1], rotate: [0, -180, -360] }}
        transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="shape squircle-shape"
        animate={{ x: [0, 32, -30, 0], y: [0, 26, -18, 0], rotate: [0, 12, -10, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="shape coupe-shape"
        animate={{ x: [0, -28, 18, 0], y: [0, -22, 16, 0], rotate: [0, -8, 4, 0] }}
        transition={{ duration: 23, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="color-ribbon ribbon-one"
        animate={{ x: ['0%', '8%', '-6%', '0%'], rotate: [0, 8, -6, 0], opacity: [0.56, 0.8, 0.6, 0.56] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="color-ribbon ribbon-two"
        animate={{ x: ['0%', '-10%', '6%', '0%'], rotate: [0, -10, 7, 0], opacity: [0.45, 0.72, 0.5, 0.45] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="color-ribbon ribbon-three"
        animate={{ x: ['0%', '12%', '-5%', '0%'], y: ['0%', '-3%', '4%', '0%'], opacity: [0.36, 0.68, 0.42, 0.36] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="cocktail-stage">
        <motion.div
          className="cocktail-illustration berry-scene"
          animate={{ y: [0, -18, 10, 0], rotate: [-6, -2, -8, -6], x: [0, 16, -8, 0] }}
          transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
        >
          <CocktailIllustration variant="berry" />
        </motion.div>

        <motion.div
          className="cocktail-illustration citrus-scene"
          animate={{ y: [0, 16, -8, 0], rotate: [7, 12, 5, 7], x: [0, -14, 12, 0] }}
          transition={{ duration: 21, repeat: Infinity, ease: 'easeInOut' }}
        >
          <CocktailIllustration variant="citrus-goblet" />
        </motion.div>

        <motion.div
          className="cocktail-illustration ruby-scene"
          animate={{ y: [0, -14, 8, 0], rotate: [4, -3, 7, 4], x: [0, 10, -12, 0] }}
          transition={{ duration: 23, repeat: Infinity, ease: 'easeInOut' }}
        >
          <CocktailIllustration variant="ruby-martini" />
        </motion.div>

        <motion.div
          className="cocktail-illustration olive-scene"
          animate={{ y: [0, 10, -12, 0], rotate: [-3, 4, -6, -3], x: [0, -10, 14, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        >
          <CocktailIllustration variant="olive-martini" />
        </motion.div>

        <motion.div
          className="cocktail-illustration bow-scene"
          animate={{ y: [0, -10, 12, 0], rotate: [3, -5, 6, 3], x: [0, 10, -8, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        >
          <CocktailIllustration variant="bow-coupe" />
        </motion.div>
      </div>

      {Array.from({ length: 16 }).map((_, index) => (
        <motion.span
          key={index}
          className={`bubble bubble-${(index % 4) + 1}`}
          animate={{
            y: [0, -80 - index * 8, 0],
            x: [0, index % 2 === 0 ? 14 : -16, 0],
            opacity: [0.18, 0.58, 0.18],
            scale: [0.9, 1.18, 0.92]
          }}
          transition={{ duration: 8 + index, delay: index * 0.35, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {Array.from({ length: 18 }).map((_, index) => (
        <motion.span
          key={`spark-${index}`}
          className={`spark spark-${(index % 5) + 1}`}
          animate={{
            opacity: [0.12, 0.7, 0.18],
            scale: [0.8, 1.3, 0.9],
            y: [0, index % 2 === 0 ? -18 : 16, 0]
          }}
          transition={{ duration: 4 + (index % 6), delay: index * 0.25, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}
