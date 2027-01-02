import type { Motif } from "@/lib/strategic";

/**
 * Original line drawings for topics the photo library does not cover. They are plainly drawings,
 * so nothing here can be mistaken for a real property.
 */
const INK = "#171713";
const GOLD = "#b99a52";
const WASH = ["#ece7d9", "#e3ddcd", "#d8cfb8"];

const house = (x: number, y: number, w: number, h: number) => (
  <g>
    <path d={`M${x - 8} ${y} L${x + w / 2} ${y - h * 0.55} L${x + w + 8} ${y}`} />
    <path d={`M${x} ${y} V${y + h} H${x + w} V${y}`} fill="#fcfbf7" />
    <path d={`M${x + w * 0.42} ${y + h} v${-h * 0.55} h${w * 0.16} v${h * 0.55}`} />
    <path d={`M${x + w * 0.12} ${y + h * 0.25} h${w * 0.18} v${h * 0.3} h${-w * 0.18} Z M${x + w * 0.7} ${y + h * 0.25} h${w * 0.18} v${h * 0.3} h${-w * 0.18} Z`} />
  </g>
);
const tree = (x: number, y: number, r: number) => (
  <g key={`${x}-${y}`}>
    <circle cx={x} cy={y - r * 1.5} r={r} fill={WASH[2]} />
    <path d={`M${x} ${y} V${y - r * 1.2}`} />
  </g>
);

const SCENES: Record<Motif, React.ReactNode> = {
  acreage: (
    <>
      <path d="M0 330 C140 250 280 260 420 320 S700 360 800 280 V500 H0 Z" fill={WASH[1]} />
      <path d="M0 400 C180 340 360 360 520 390 S720 400 800 370 V500 H0 Z" fill={WASH[2]} />
      {house(330, 300, 150, 70)}
      {tree(270, 370, 24)}
      {tree(520, 366, 30)}
      {tree(566, 372, 20)}
      <path d="M40 452 H360 M40 438 H360 M70 426 V466 M130 426 V466 M190 426 V466 M250 426 V466 M310 426 V466" />
      <path d="M404 370 C410 420 470 440 520 500" stroke={GOLD} />
    </>
  ),
  farmland: (
    <>
      <path d="M0 300 C200 270 520 320 800 280 V500 H0 Z" fill={WASH[1]} />
      {[-360, -250, -140, -30, 80, 190, 300, 410].map((dx) => (
        <path key={dx} d={`M400 306 L${400 + dx * 1.4} 500`} />
      ))}
      <path d="M0 304 H800" />
      {house(120, 246, 110, 54)}
      <path d="M620 300 L645 160 L670 300 M630 245 H660 M637 205 H653" />
      <circle cx="645" cy="160" r="34" stroke={GOLD} />
      <path d="M645 126 V194 M611 160 H679 M621 136 L669 184 M669 136 L621 184" stroke={GOLD} />
    </>
  ),
  vineyard: (
    <>
      <path d="M0 280 C160 220 300 260 420 262 S660 220 800 250 V500 H0 Z" fill={WASH[1]} />
      {house(340, 210, 124, 58)}
      {tree(312, 270, 18)}
      {tree(494, 268, 22)}
      {[0, 1, 2, 3].map((row) => {
        const y = 320 + row * 46;
        const step = 46 + row * 12;
        return (
          <g key={row}>
            <path d={`M30 ${y} H770`} />
            {Array.from({ length: Math.floor(720 / step) + 1 }, (_, i) => (
              <g key={i}>
                <path d={`M${40 + i * step} ${y} v${22 + row * 4}`} />
                <circle cx={40 + i * step} cy={y} r={8 + row * 2.5} fill={WASH[2]} stroke={GOLD} />
              </g>
            ))}
          </g>
        );
      })}
    </>
  ),
  resort: (
    <>
      <path d="M0 360 H800 V500 H0 Z" fill={WASH[1]} />
      <path d="M230 360 V230 H590 V360" fill="#fcfbf7" />
      <path d="M200 230 L410 150 L620 230 Z" fill={WASH[2]} />
      {[260, 330, 400, 470, 540].map((x) => (
        <path key={x} d={`M${x} 360 V270 a18 18 0 0 1 36 0 V360`} />
      ))}
      <path d="M160 360 H660 M190 378 H630" />
      {[110, 700].map((x) => (
        <g key={x}>
          <path d={`M${x} 360 C${x - 6} 310 ${x + 4} 260 ${x + 2} 220`} />
          <path d={`M${x + 2} 220 c-30 -22 -52 -8 -62 14 M${x + 2} 220 c-20 -34 -48 -34 -64 -20 M${x + 2} 220 c30 -22 52 -8 62 14 M${x + 2} 220 c20 -34 48 -34 64 -20`} stroke={GOLD} />
        </g>
      ))}
      <path d="M120 420 H300 M380 445 H620 M200 472 H420 M560 408 H700" stroke={GOLD} />
    </>
  ),
  village: (
    <>
      <path d="M0 250 C220 210 560 270 800 220 V500 H0 Z" fill={WASH[1]} />
      {[110, 250, 390, 530].map((x) => (
        <g key={x}>{house(x, 262, 96, 50)}</g>
      ))}
      {[70, 240, 410, 580].map((x) => (
        <g key={x}>{house(x, 400, 130, 64)}</g>
      ))}
      <path d="M0 344 H800 M0 380 H800" />
      <path d="M20 362 H780" stroke={GOLD} strokeDasharray="18 16" />
      {tree(70, 318, 22)}
      {tree(690, 318, 28)}
      {tree(750, 466, 24)}
    </>
  ),
  commercial: (
    <>
      <path d="M0 400 H800 V500 H0 Z" fill={WASH[1]} />
      <path d="M110 400 V130 H330 V400" fill="#fcfbf7" />
      {[165, 210, 255, 300, 345].map((y) => (
        <path key={y} d={`M130 ${y} H310`} />
      ))}
      <path d="M175 165 V345 M220 165 V345 M265 165 V345" />
      <path d="M195 400 V368 H245 V400" stroke={GOLD} />
      <path d="M330 400 V250 L440 200 V250 L550 200 V250 L660 200 V400" fill={WASH[2]} />
      {[370, 470, 570].map((x) => (
        <path key={x} d={`M${x} 400 V310 H${x + 60} V400 M${x} 332 H${x + 60} M${x} 354 H${x + 60} M${x} 376 H${x + 60}`} />
      ))}
      {tree(712, 400, 30)}
      {tree(64, 400, 24)}
      <path d="M40 440 H760" stroke={GOLD} />
    </>
  ),
  energy: (
    <>
      <path d="M0 330 C200 290 520 350 800 300 V500 H0 Z" fill={WASH[1]} />
      <path d="M170 345 L182 120 L194 345" />
      <circle cx="182" cy="120" r="9" fill={GOLD} />
      <path d="M182 111 L176 30 M190 124 L262 162 M174 124 L104 166" />
      {[370, 415].map((y, row) => (
        <g key={y}>
          {[250, 360, 470].map((x) => {
            const left = x - row * 40 + row * 20;
            return (
              <g key={x}>
                <path d={`M${left} ${y} l18 -34 h78 l-18 34 Z`} fill={WASH[2]} />
                <path d={`M${left + 9} ${y - 17} h78 M${left + 44} ${y - 34} l-18 34 M${left + 40} ${y} v14`} />
              </g>
            );
          })}
        </g>
      ))}
      <path d="M655 380 L680 160 L705 380 M662 320 L698 320 M668 260 L692 260 M650 190 H710 M655 215 H705" />
      <path d="M710 190 C750 215 780 215 800 205 M650 190 C560 240 480 240 420 225" stroke={GOLD} />
    </>
  ),
  datacentre: (
    <>
      <path d="M0 390 H800 V500 H0 Z" fill={WASH[1]} />
      <path d="M90 390 V230 H520 V390" fill="#fcfbf7" />
      <path d="M90 258 H520" />
      {Array.from({ length: 14 }, (_, i) => (
        <path key={i} d={`M${118 + i * 28} 282 V366`} />
      ))}
      {[130, 220, 310, 400].map((x) => (
        <path key={x} d={`M${x} 230 V206 H${x + 64} V230 M${x + 12} 216 H${x + 52}`} />
      ))}
      <path d="M590 390 V300 M640 390 V270 M690 390 V300 M590 300 H690 M575 270 H705" />
      {[590, 640, 690].map((x) => (
        <circle key={x} cx={x} cy="262" r="8" stroke={GOLD} />
      ))}
      <path d="M520 340 H590 M690 300 C730 320 760 320 800 310" stroke={GOLD} />
      <path d="M90 430 H300 V462 H620 V430 H800" stroke={GOLD} strokeDasharray="6 8" />
    </>
  ),
};

export default function Illustration({ motif, alt }: { motif: Motif; alt: string }) {
  return (
    <svg
      role="img"
      aria-label={alt}
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full bg-paper"
      fill="none"
      stroke={INK}
      strokeOpacity="0.68"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="650" cy="110" r="52" fill={GOLD} fillOpacity="0.22" stroke={GOLD} />
      {SCENES[motif]}
    </svg>
  );
}
