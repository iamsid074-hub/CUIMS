import { useEffect, useRef, useState } from 'react';

// Vector outlines of the real CUIMS logo, one path per letter.
const LETTERS = {
  C: 'M149.5 4.5L310.5 4.1L317.5 4.2L318.3 4.5L318.0 5.5L283.7 54.5L278.5 59.5L270.5 63.9L264.5 65.7L258.5 66.5L149.5 66.7L141.5 67.2L132.5 69.2L126.5 71.3L112.5 78.2L101.6 86.5L92.2 96.5L85.0 107.5L80.1 119.5L77.4 132.5L78.0 144.5L81.0 154.5L86.3 163.5L92.5 169.9L98.5 173.9L108.5 177.9L117.5 179.8L221.5 180.0L234.5 178.8L242.5 176.9L251.5 173.7L257.5 170.7L264.5 166.1L275.5 156.8L274.5 174.5L275.2 185.5L278.0 197.5L281.1 205.5L284.2 211.5L291.1 221.5L301.5 231.6L311.5 238.7L330.0 247.5L316.5 247.9L105.5 247.9L91.5 246.5L80.5 244.7L69.5 241.8L58.5 237.6L48.6 232.5L34.1 222.5L25.5 214.0L20.2 207.5L11.2 192.5L6.5 180.4L4.2 171.5L2.2 159.5L1.9 144.5L3.2 129.5L7.1 113.5L12.3 99.5L21.4 81.5L33.4 64.5L43.4 53.5L59.5 39.3L75.5 28.4L92.5 19.3L110.5 12.2L129.5 7.2Z',
  U: 'M344.5 4.3L402.6 4.5L371.5 142.5L370.9 148.5L371.4 155.5L373.2 161.5L377.5 168.2L383.5 173.8L389.5 176.9L396.5 179.0L403.5 180.0L429.5 180.1L446.5 179.6L452.5 178.5L462.5 174.8L468.5 171.6L473.5 168.0L478.9 162.5L483.9 155.5L487.9 146.5L489.9 138.5L511.3 41.5L515.5 31.5L522.5 21.8L528.5 16.3L536.5 11.0L545.5 7.4L553.5 5.3L562.5 4.1L592.5 4.0L598.0 4.5L594.5 22.5L591.0 35.5L579.6 89.5L564.7 155.5L561.9 165.5L553.9 183.5L547.8 193.5L537.4 206.5L526.5 217.0L517.5 223.8L509.5 229.0L492.5 237.6L474.5 243.7L466.5 245.7L444.5 248.2L380.5 248.2L372.5 247.9L360.5 246.2L344.5 241.9L332.5 236.6L322.0 230.5L313.5 223.8L309.3 219.5L300.2 207.5L294.5 195.3L292.3 188.5L290.8 181.5L289.8 171.5L290.9 155.5L321.2 21.5L324.4 15.5L329.5 10.0L336.5 6.3Z',
  I: 'M619.5 4.2L620.5 3.7L632.5 3.5L691.5 3.7L692.5 4.5L692.4 5.5L689.9 17.5L648.3 195.5L642.0 225.5L637.9 234.5L634.8 239.5L632.1 242.5L628.5 245.1L625.5 246.1L565.5 246.0L564.9 245.5L565.0 243.5L577.0 189.5L617.1 12.5Z',
  M: 'M747.5 3.5L762.5 3.4L767.5 4.1L774.5 6.9L780.5 11.7L810.6 62.5L844.5 122.5L846.5 124.9L912.5 56.9L960.5 9.2L966.5 6.0L971.5 4.3L980.5 2.8L1027.5 2.8L1030.5 2.9L1031.4 3.5L1026.8 29.5L1010.4 106.5L987.9 217.5L984.6 228.5L982.6 232.5L979.4 236.5L975.5 239.9L970.5 242.7L964.5 244.8L959.5 245.7L914.5 245.8L913.3 245.5L912.9 244.5L937.5 132.4L942.7 107.5L943.0 105.5L942.5 104.8L899.5 146.5L840.5 206.8L835.5 209.8L830.5 210.8L825.5 209.7L823.5 208.7L820.5 206.5L819.0 204.5L782.5 141.6L759.5 104.0L752.2 132.5L728.8 235.5L726.7 242.5L724.5 244.3L719.5 245.2L661.5 245.2L659.6 244.5L673.1 182.5L708.3 30.5L713.9 20.5L718.5 15.5L723.5 11.3L730.5 7.3L736.5 5.0Z',
  S: 'M1102.5 2.4L1291.5 1.9L1303.5 1.9L1304.6 2.5L1273.8 49.5L1267.4 55.5L1263.5 57.9L1258.5 59.8L1250.5 61.0L1114.5 61.1L1108.5 62.9L1104.7 65.5L1102.3 68.5L1100.4 73.5L1100.4 78.5L1102.5 83.5L1105.9 86.5L1109.5 88.1L1121.5 88.8L1219.5 88.6L1231.5 89.8L1244.5 93.2L1252.5 97.0L1262.5 103.1L1270.8 110.5L1278.6 121.5L1282.8 130.5L1284.8 136.5L1287.3 152.5L1287.4 160.5L1286.0 171.5L1283.6 181.5L1280.6 190.5L1272.9 205.5L1262.4 218.5L1256.5 223.8L1248.5 229.8L1235.5 236.9L1227.5 239.7L1214.5 242.9L1203.5 244.1L1001.5 244.3L995.5 244.2L994.4 243.5L1026.0 193.5L1032.5 186.3L1037.5 183.1L1041.5 181.5L1047.5 180.0L1054.5 179.2L1197.5 179.0L1202.5 177.7L1206.5 175.5L1209.5 172.5L1211.9 168.5L1212.9 161.5L1211.5 156.9L1209.0 153.5L1206.4 151.5L1200.5 149.5L1091.5 149.4L1084.5 148.9L1074.5 146.9L1062.5 142.6L1052.5 136.8L1045.2 130.5L1037.4 120.5L1034.2 114.5L1030.2 103.5L1028.4 92.5L1028.1 84.5L1030.1 65.5L1032.6 56.5L1037.3 45.5L1044.3 34.5L1051.1 26.5L1059.5 19.2L1066.5 14.3L1076.5 9.1L1083.5 6.3L1091.5 4.0Z',
};
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const RED = 'url(#cuimsRed)';
const BLACK = '#181818';

const GLOW = `radial-gradient(closest-side,
  rgba(164,22,15,0.227) 2.5%,
  rgba(157,22,14,0.218) 12.5%,
  rgba(143,20,13,0.198) 22.5%,
  rgba(121,17,11,0.168) 32.5%,
  rgba(94,13,8,0.130) 42.5%,
  rgba(65,9,6,0.090) 52.5%,
  rgba(39,5,3,0.054) 62.5%,
  rgba(20,2,1,0.028) 72.5%,
  rgba(10,1,0,0.014) 82.5%,
  rgba(4,0,0,0.006) 92.5%,
  rgba(0,0,0,0) 100%)`;

const CSS = `
  .cuims-stage {
    position: absolute;
    inset: 0;
    overflow: hidden;
    container-type: inline-size;
    background: linear-gradient(to bottom right, #ffffff 0%, #f3f4f7 100%);
  }
  /* --u is 1% of the screen width, capped so it stays phone-sized on desktop */
  .cuims-art {
    --u: min(1cqw, 5px);
    position: absolute;
    left: 50%;
    top: 40.2%;
    width: 0;
    height: 0;
  }
  .cuims-art > * { position: absolute; }
  .cuims-art svg { display: block; overflow: visible; }

  @keyframes cuimsFade { from { opacity: 0; } to { opacity: 1; } }
  @keyframes cuimsWatermark {
    from { opacity: 0; transform: scale(0.94); }
    to   { opacity: 0.055; transform: scale(1); }
  }
  @keyframes cuimsFromLeft {
    from { opacity: 0; transform: translateX(-140px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes cuimsFromRight {
    from { opacity: 0; transform: translateX(140px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes cuimsDash { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  @keyframes cuimsRise {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @media (prefers-reduced-motion: reduce) {
    .cuims-stage * { animation: none !important; }
  }
`;

// Places an element by its centre, in units of 1% screen width.
const box = (width, height, centerY = 0) => ({
  width: `calc(var(--u) * ${width})`,
  height: `calc(var(--u) * ${height})`,
  left: `calc(var(--u) * ${-width / 2})`,
  top: `calc(var(--u) * ${centerY - height / 2})`,
});

const textRow = (centerY, size, tracking) => ({
  width: 'calc(var(--u) * 100)',
  left: 'calc(var(--u) * -50)',
  top: `calc(var(--u) * ${centerY - 2.5})`,
  lineHeight: 'calc(var(--u) * 5)',
  fontSize: size,
  letterSpacing: tracking,
  textIndent: tracking, // balances the trailing letter-space
  textAlign: 'center',
  whiteSpace: 'nowrap',
  fontFamily: 'Arial, Helvetica, "Liberation Sans", sans-serif',
});

// onDone: called when the animation ends. duration: total time in ms.
// Without onDone the screen stays visible instead of fading out.
export default function EntryAnimation({ onDone, duration = 2200 }) {
  const [leaving, setLeaving] = useState(false);
  const onDoneRef = useRef(onDone);
  const canLeave = Boolean(onDone);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    if (!canLeave) return undefined;
    const fade = setTimeout(() => setLeaving(true), Math.max(duration - 400, 0));
    const done = setTimeout(() => onDoneRef.current?.(), duration);
    return () => {
      clearTimeout(fade);
      clearTimeout(done);
    };
  }, [canLeave, duration]);

  return (
    <div
      className="app-shell"
      style={{
        position: 'relative',
        overflow: 'hidden',
        opacity: leaving ? 0 : 1,
        transition: 'opacity 400ms ease',
      }}
    >
      <style>{CSS}</style>

      <div className="cuims-stage">
        <div className="cuims-art">
          {/* Oversized watermark, cropped by the screen edges */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1306 250"
            style={{
              ...box(128, 24.5, -1.5),
              opacity: 0.055,
              animation: `cuimsWatermark 1.1s ${EASE} both`,
            }}
          >
            <path d={LETTERS.C + LETTERS.U} fill={RED} />
            <path d={LETTERS.I + LETTERS.M + LETTERS.S} fill={BLACK} />
          </svg>

          {/* Soft shading behind the logo */}
          <div
            aria-hidden="true"
            style={{ ...box(133.3, 66.7), background: GLOW, animation: 'cuimsFade 0.9s ease 0.1s both' }}
          />
          <div
            aria-hidden="true"
            style={{
              ...box(69.8, 3.1, 6.2),
              borderRadius: 999,
              background: 'rgba(12, 12, 22, 0.235)',
              filter: 'blur(calc(var(--u) * 3.1))',
              animation: 'cuimsFade 0.9s ease 0.3s both',
            }}
          />

          {/* Logo */}
          <svg role="img" aria-label="CUIMS" viewBox="0 0 1306 250" style={box(68, 13)}>
            <defs>
              <linearGradient id="cuimsRed" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="250">
                <stop offset="0.05" stopColor="rgb(238, 59, 58)" />
                <stop offset="0.25" stopColor="rgb(228, 53, 53)" />
                <stop offset="0.5" stopColor="rgb(214, 42, 44)" />
                <stop offset="0.75" stopColor="rgb(199, 34, 36)" />
                <stop offset="0.95" stopColor="rgb(187, 33, 35)" />
              </linearGradient>
            </defs>
            <g style={{ animation: `cuimsFromLeft 0.75s ${EASE} 0.15s both` }}>
              <path d={LETTERS.C} fill={RED} />
              <path d={LETTERS.U} fill={RED} />
            </g>
            <g style={{ animation: `cuimsFromRight 0.75s ${EASE} 0.22s both` }}>
              <path d={LETTERS.I} fill={BLACK} />
              <path d={LETTERS.M} fill={BLACK} />
              <path d={LETTERS.S} fill={BLACK} />
            </g>
          </svg>

          {/* Red dash */}
          <div
            style={{
              ...box(5.5, 0.55, 14.43),
              borderRadius: 999,
              background: '#d6100c',
              animation: `cuimsDash 0.45s ${EASE} 0.6s both`,
            }}
          />

          <div
            style={{
              ...textRow(20.86, 'calc(var(--u) * 2.87)', 'calc(var(--u) * 0.82)'),
              fontWeight: 700,
              color: '#2c2e3a',
              animation: `cuimsRise 0.5s ${EASE} 0.72s both`,
            }}
          >
            CHANDIGARH UNIVERSITY
          </div>
          <div
            style={{
              ...textRow(29.20, 'calc(var(--u) * 1.85)', 'calc(var(--u) * 0.12)'),
              fontWeight: 400,
              color: '#808492',
              animation: `cuimsRise 0.5s ${EASE} 0.86s both`,
            }}
          >
            Unified Information Management System
          </div>
        </div>
      </div>
    </div>
  );
}
