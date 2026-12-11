// A unique illustration for each pregnancy week, drawn from that week's own data.
// The ring shows progress through 40 weeks; colours follow the trimester; stars and hearts drift around it.
const SKY: Record<string, [string, string]> = {
  "First Trimester": ["#ef7fa8", "#c2346b"],
  "Second Trimester": ["#f09a68", "#c2562b"],
  "Third Trimester": ["#35a68e", "#1f7a68"],
};
const HEART = "M0,-6 C-4,-14 -16,-10 -16,0 C-16,10 -4,16 0,22 C4,16 16,10 16,0 C16,-10 4,-14 0,-6Z";

export default function WeekArt({ week, trimester, size, emoji }: { week: number; trimester: string; size: string; emoji: string }) {
  const [c1, c2] = SKY[trimester] ?? SKY["First Trimester"];
  const id = `wa${week}`;
  const pct = Math.min(week / 40, 1);
  const icon = 104 + pct * 40; // the size object grows a little each week
  const end = pct * 2 * Math.PI;
  const caption = `Size of ${size}`;
  const pill = Math.min(520, caption.length * 11 + 56);
  const stars = Array.from({ length: 18 }, (_, i) => ({ x: (i * 97 + week * 31) % 560 + 20, y: (i * 53 + week * 17) % 360 + 20, r: 1.5 + ((i + week) % 3), d: (i % 5) * 0.6 }));
  return (
    <svg viewBox="0 0 600 400" role="img" aria-label={`Week ${week} of 40: your baby is about the size of ${size}`} className="h-full w-full">
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></linearGradient>
        <radialGradient id={`${id}r`}><stop offset=".45" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="600" height="400" fill={`url(#${id}g)`} />
      <circle cx="40" cy="380" r="150" fill="#fff" opacity=".07" /><circle cx="570" cy="20" r="130" fill="#fff" opacity=".09" />
      {stars.map((s, i) => <circle key={i} className="tw" cx={s.x} cy={s.y} r={s.r} fill="#fff" style={{ animationDelay: `${s.d}s` }} />)}

      <circle cx="300" cy="172" r="170" fill={`url(#${id}r)`} className="aura" />
      <circle cx="300" cy="172" r="132" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="12" />
      <circle cx="300" cy="172" r="132" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" pathLength={100} strokeDasharray={`${pct * 100} 100`} transform="rotate(-90 300 172)" />
      <circle cx={300 + 132 * Math.sin(end)} cy={172 - 132 * Math.cos(end)} r="11" fill={c2} stroke="#fff" strokeWidth="5" />
      <circle cx="300" cy="172" r="110" fill="#fff" opacity=".94" />
      <g className="bob"><text x="300" y="172" textAnchor="middle" dominantBaseline="central" fontSize={icon}>{emoji}</text></g>

      {/* the outer group places each heart; the CSS animation moves the path inside it */}
      {[110, 485, 525].map((x, k) => (
        <g key={x} transform={`translate(${x},${300 - k * 25}) scale(.8)`}>
          <path className="floatup" d={HEART} fill="#fff" opacity=".85" style={{ animationDelay: `${k * 1.4}s`, ["--dx" as string]: `${(k - 1) * 20}px` } as React.CSSProperties} />
        </g>
      ))}

      <g transform="translate(24,24)">
        <rect width="132" height="36" rx="18" fill="#fff" opacity=".2" />
        <text x="66" y="23" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">Week {week} of 40</text>
      </g>
      <rect x={300 - pill / 2} y="334" width={pill} height="44" rx="22" fill="#fff" />
      <text x="300" y="362" textAnchor="middle" fontSize="19" fontWeight="700" fill={c2}>{caption}</text>
    </svg>
  );
}
