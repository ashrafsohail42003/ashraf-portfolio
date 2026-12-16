import type { ReactNode } from 'react';

/**
 * Per-project cover art. Each scene is drawn with the theme tokens rather
 * than shipped as a raster screenshot, so a cover costs nothing to load,
 * stays sharp at any size and follows the light/dark switch. The viewBox is
 * a 16:9 stage, 320×180; the window chrome below frames the app scenes so a
 * card reads as "a product" before the title is even read.
 */
export type ProjectArtKey =
  | 'moneylens'
  | 'radar'
  | 'video'
  | 'commerce'
  | 'planner'
  | 'vault'
  | 'community'
  | 'talent'
  | 'cms';

function Window({ children }: { children: ReactNode }) {
  return (
    <g>
      <rect
        x="40"
        y="26"
        width="240"
        height="128"
        rx="10"
        fill="var(--bg)"
        stroke="var(--border)"
        strokeWidth="1.5"
      />
      <path d="M40 44h240" stroke="var(--border)" strokeWidth="1.5" />
      <circle cx="54" cy="35" r="2.6" fill="var(--accent)" />
      <circle cx="64" cy="35" r="2.6" fill="var(--border)" />
      <circle cx="74" cy="35" r="2.6" fill="var(--border)" />
      {children}
    </g>
  );
}

/** A soft slab, used for every placeholder surface inside a window. */
function Slab(props: {
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  o?: number;
}) {
  const { x, y, w, h, r = 4, o = 1 } = props;
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={r}
      fill="var(--surface-2)"
      opacity={o}
    />
  );
}

function Lines({
  x,
  y,
  widths,
  gap = 9,
}: {
  x: number;
  y: number;
  widths: number[];
  gap?: number;
}) {
  return (
    <g fill="var(--text-muted)" opacity="0.35">
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height={4} rx="2" />
      ))}
    </g>
  );
}

const scenes: Record<ProjectArtKey, ReactNode> = {
  /* A decision dashboard: three metric chips over a rising curve. */
  moneylens: (
    <Window>
      <Slab x={54} y={54} w={66} h={22} />
      <Slab x={127} y={54} w={66} h={22} />
      <Slab x={200} y={54} w={66} h={22} />
      <g fill="var(--accent)">
        <rect x={60} y={60} width={18} height={4} rx="2" />
        <rect x={133} y={60} width={26} height={4} rx="2" opacity="0.55" />
        <rect x={206} y={60} width={14} height={4} rx="2" opacity="0.8" />
      </g>
      <path
        d="M56 128 88 116 120 122 152 98 184 106 216 84 250 70v70H56Z"
        fill="var(--accent)"
        opacity="0.16"
      />
      <path
        d="M56 128 88 116 120 122 152 98 184 106 216 84 250 70"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g fill="var(--accent)">
        {[
          [56, 128],
          [120, 122],
          [184, 106],
          [250, 70],
        ].map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r="3.2" />
        ))}
      </g>
      <path
        d="M50 140h220"
        stroke="var(--border)"
        strokeWidth="1.5"
        strokeDasharray="3 5"
      />
    </Window>
  ),

  /* A watched feed, and the alert that fires the moment a row appears. */
  radar: (
    <Window>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Slab x={54} y={56 + i * 24} w={132} h={16} />
          <rect
            x={58}
            y={60 + i * 24}
            width={8}
            height={8}
            rx="2"
            fill="var(--accent)"
            opacity={i === 0 ? 1 : 0.4}
          />
        </g>
      ))}
      <g
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.2"
        strokeLinecap="round"
      >
        <path d="M196 98a14 14 0 0 1 20 0" opacity="0.35" />
        <path d="M190 92a22 22 0 0 1 32 0" opacity="0.18" />
      </g>
      <rect
        x={186}
        y={102}
        width={88}
        height={40}
        rx="8"
        fill="var(--surface)"
        stroke="var(--accent)"
        strokeWidth="1.6"
      />
      <g
        transform="translate(194 108) scale(0.78)"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M10.268 21a2 2 0 0 0 3.464 0" />
        <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
      </g>
      <Lines x={220} y={114} widths={[44, 30]} />
    </Window>
  ),

  /* A lesson being written on a whiteboard, with its audio track below. */
  video: (
    <Window>
      <Slab x={54} y={54} w={212} h={70} r={6} />
      <g
        fill="none"
        stroke="var(--text-muted)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.4"
      >
        <path d="M66 70h52M66 82h34" />
        <path d="M202 70h52M202 82h40" />
      </g>
      <circle cx="160" cy="89" r="19" fill="var(--accent)" />
      <path d="M155 81.5 170 89l-15 7.5Z" fill="var(--accent-fg)" />
      <g fill="var(--accent)">
        {[
          6, 13, 9, 19, 24, 15, 10, 21, 27, 17, 11, 7, 14, 22, 12, 8, 16, 10,
        ].map((h, i) => (
          <rect
            key={i}
            x={56 + i * 12}
            y={140 - h / 2}
            width={4}
            height={h}
            rx="2"
            opacity={i % 3 === 0 ? 0.9 : 0.35}
          />
        ))}
      </g>
    </Window>
  ),

  /* A storefront: search, a row of products, a filled cart. */
  commerce: (
    <Window>
      <rect
        x={54}
        y={54}
        width={150}
        height={18}
        rx="9"
        fill="var(--surface-2)"
      />
      <g
        fill="none"
        stroke="var(--text-muted)"
        strokeWidth="2"
        opacity="0.5"
      >
        <circle cx="66" cy="62" r="4.5" />
        <path d="m69.5 65.5 3 3" strokeLinecap="round" />
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Slab x={54 + i * 73} w={64} y={84} h={56} r={6} />
          <rect
            x={60 + i * 73}
            y={90}
            width={52}
            height={28}
            rx="4"
            fill="var(--accent)"
            opacity={i === 1 ? 0.85 : 0.3}
          />
          <rect
            x={60 + i * 73}
            y={124}
            width={32}
            height={4}
            rx="2"
            fill="var(--text-muted)"
            opacity="0.4"
          />
        </g>
      ))}
      <g
        transform="translate(216 50) scale(1.4)"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="8" cy="21" r="1" />
        <circle cx="19" cy="21" r="1" />
        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
      </g>
      <circle cx="252" cy="52" r="7.5" fill="var(--accent)" />
      <text
        x="252"
        y="55.5"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="var(--accent-fg)"
        fontFamily="monospace"
      >
        3
      </text>
    </Window>
  ),

  /* A term at a glance: a month grid beside the week's checklist. */
  planner: (
    <Window>
      {Array.from({ length: 28 }, (_, i) => {
        const col = i % 7;
        const row = Math.floor(i / 7);
        const marked = [3, 9, 10, 17, 24, 25].includes(i);
        return (
          <rect
            key={i}
            x={54 + col * 18}
            y={58 + row * 18}
            width={14}
            height={14}
            rx="3"
            fill={marked ? 'var(--accent)' : 'var(--surface-2)'}
            opacity={marked ? (i % 2 ? 0.55 : 1) : 1}
          />
        );
      })}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <circle
            cx={198}
            cy={64 + i * 20}
            r="6"
            fill="none"
            stroke={i < 2 ? 'var(--accent)' : 'var(--border)'}
            strokeWidth="2"
          />
          {i < 2 ? (
            <path
              d={`m195 ${64 + i * 20} 2.4 2.4 4-5`}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null}
          <rect
            x={212}
            y={62 + i * 20}
            width={i % 2 ? 42 : 56}
            height={4}
            rx="2"
            fill="var(--text-muted)"
            opacity="0.4"
          />
        </g>
      ))}
    </Window>
  ),

  /* Folders behind a lock: the workspace only its owner opens. */
  vault: (
    <Window>
      {[2, 1, 0].map((i) => (
        <g key={i} opacity={i === 0 ? 1 : 0.75 - i * 0.2}>
          <path
            d={`M${70 + i * 12} ${74 + i * 10}h26l6 8h52a6 6 0 0 1 6 6v34a6 6 0 0 1-6 6h-84a6 6 0 0 1-6-6V80a6 6 0 0 1 6-6Z`}
            fill="var(--surface-2)"
            stroke="var(--border)"
            strokeWidth="1.5"
          />
        </g>
      ))}
      <circle cx="200" cy="96" r="26" fill="var(--accent)" opacity="0.14" />
      <g
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.6"
        strokeLinecap="round"
      >
        <path d="M190 90v-6a10 10 0 0 1 20 0v6" />
        <rect
          x={186}
          y={90}
          width={28}
          height={22}
          rx="5"
          fill="var(--accent)"
          stroke="none"
        />
      </g>
      <circle cx="200" cy="100" r="3" fill="var(--accent-fg)" />
      <path
        d="M200 101v5"
        stroke="var(--accent-fg)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </Window>
  ),

  /* A community feed next to the courses it learns from. */
  community: (
    <Window>
      <Slab x={54} y={54} w={112} h={88} r={8} />
      <circle cx="70" cy="70" r="9" fill="var(--accent)" opacity="0.85" />
      <Lines x={84} y={64} widths={[52, 36]} />
      <Lines x={64} y={92} widths={[90, 78, 56]} />
      {[0, 1].map((i) => (
        <g key={i}>
          <rect
            x={176}
            y={54 + i * 46}
            width={90}
            height={42}
            rx="8"
            fill="var(--surface-2)"
            stroke={i === 0 ? 'var(--accent)' : 'var(--border)'}
            strokeWidth="1.5"
          />
          <rect
            x={186}
            y={64 + i * 46}
            width={24}
            height={6}
            rx="3"
            fill="var(--accent)"
            opacity={i === 0 ? 1 : 0.45}
          />
          <Lines x={186} y={78 + i * 46} widths={[66]} />
        </g>
      ))}
      <g>
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx={190 + i * 14}
            cy={146}
            r="7"
            fill="var(--surface-2)"
            stroke="var(--bg)"
            strokeWidth="2"
          />
        ))}
      </g>
    </Window>
  ),

  /* Two talent profiles, scored and ranked. */
  talent: (
    <Window>
      {[0, 1].map((i) => (
        <g key={i}>
          <rect
            x={54 + i * 110}
            y={54}
            width={96}
            height={88}
            rx="8"
            fill="var(--surface-2)"
            stroke={i === 0 ? 'var(--accent)' : 'var(--border)'}
            strokeWidth="1.5"
          />
          <circle
            cx={78 + i * 110}
            cy={78}
            r="11"
            fill="var(--accent)"
            opacity={i === 0 ? 0.9 : 0.35}
          />
          <Lines x={96 + i * 110} y={70} widths={[42, 28]} />
          <Lines x={66 + i * 110} y={100} widths={[72, 52]} />
          <rect
            x={66 + i * 110}
            y={124}
            width={72}
            height={6}
            rx="3"
            fill="var(--border)"
          />
          <rect
            x={66 + i * 110}
            y={124}
            width={i === 0 ? 62 : 30}
            height={6}
            rx="3"
            fill="var(--accent)"
            opacity={i === 0 ? 1 : 0.5}
          />
        </g>
      ))}
    </Window>
  ),

  /* An admin panel on the left, the page it publishes on the right. */
  cms: (
    <Window>
      <Slab x={54} y={54} w={56} h={88} r={6} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect
            x={62}
            y={64 + i * 18}
            width={8}
            height={8}
            rx="2"
            fill="var(--accent)"
            opacity={i === 0 ? 1 : 0.35}
          />
          <rect
            x={76}
            y={66 + i * 18}
            width={26}
            height={4}
            rx="2"
            fill="var(--text-muted)"
            opacity="0.4"
          />
        </g>
      ))}
      <rect
        x={126}
        y={54}
        width={140}
        height={88}
        rx="8"
        fill="var(--surface-2)"
        stroke="var(--border)"
        strokeWidth="1.5"
      />
      <rect
        x={138}
        y={66}
        width={116}
        height={26}
        rx="5"
        fill="var(--accent)"
        opacity="0.3"
      />
      <Lines x={138} y={104} widths={[108, 92, 70]} />
      <g
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M112 90h10m-4-4 4 4-4 4" />
      </g>
    </Window>
  ),
};

export function ProjectArt({ art }: { art: ProjectArtKey }) {
  /* Scenes are drawn against a 240×128 window; this opens them out to fill
     the stage, so a card is not mostly margin. */
  return (
    <g transform="translate(160 90) scale(1.16) translate(-160 -90)">
      {scenes[art]}
    </g>
  );
}
