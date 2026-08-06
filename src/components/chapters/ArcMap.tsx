const ROUTE = 'M96 384C170 352 215 333 292 266C355 211 396 197 448 153C478 128 496 117 516 108';

export function ArcMap() {
  return (
    <svg className="arc-map" viewBox="0 0 620 500" role="img" aria-labelledby="arc-title arc-desc">
      <title id="arc-title">The progression from exile to stewardship</title>
      <desc id="arc-desc">
        A single rising path passes through three ordered milestones: exile, restraint, and
        stewardship. The path begins with private capacity and ends with capacity turned outward.
      </desc>
      <defs>
        <marker
          id="arc-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0L10 5L0 10Z" fill="currentColor" style={{ color: '#e3be7c' }} />
        </marker>
      </defs>

      <line className="arc-map__baseline" x1="58" y1="432" x2="566" y2="432" />
      <line className="arc-map__guide" x1="96" y1="384" x2="96" y2="432" />
      <line className="arc-map__guide" x1="292" y1="266" x2="292" y2="432" />
      <line className="arc-map__guide" x1="516" y1="108" x2="516" y2="432" />

      <path className="arc-map__route-shadow" d={ROUTE} />
      <path className="arc-map__route" pathLength={1} markerEnd="url(#arc-arrow)" d={ROUTE} />

      <g transform="translate(96 384)">
        <rect
          className="arc-map__diamond"
          x="-17"
          y="-17"
          width="34"
          height="34"
          rx="2"
          transform="rotate(45)"
        />
        <text className="arc-map__numeral" y="5" textAnchor="middle">
          I
        </text>
      </g>
      <g transform="translate(292 266)">
        <rect
          className="arc-map__diamond"
          x="-18"
          y="-18"
          width="36"
          height="36"
          rx="2"
          transform="rotate(45)"
        />
        <text className="arc-map__numeral" y="5" textAnchor="middle">
          II
        </text>
      </g>
      <g transform="translate(516 108)">
        <rect
          className="arc-map__diamond arc-map__diamond--final"
          x="-20"
          y="-20"
          width="40"
          height="40"
          rx="2"
          transform="rotate(45)"
        />
        <text className="arc-map__numeral arc-map__numeral--final" y="5" textAnchor="middle">
          III
        </text>
      </g>

      {/* Label positions clear each milestone's rotated bounding box
          (half-diagonal ≈ 24/26/28px) and stay off the route. */}
      <text className="arc-map__stage" x="58" y="332">
        EXILE
      </text>
      <text className="arc-map__note" x="58" y="350">
        competence without applause
      </text>
      <text className="arc-map__stage" x="330" y="252">
        RESTRAINT
      </text>
      <text className="arc-map__note" x="330" y="270">
        force placed under code
      </text>
      <text className="arc-map__stage" x="548" y="56" textAnchor="end">
        STEWARDSHIP
      </text>
      <text className="arc-map__note" x="548" y="74" textAnchor="end">
        capacity turned outward
      </text>

      <text className="arc-map__axis" x="58" y="468">
        PRIVATE CAPACITY
      </text>
      <text className="arc-map__axis" x="566" y="468" textAnchor="end">
        USEFUL BEYOND SELF
      </text>
    </svg>
  );
}
