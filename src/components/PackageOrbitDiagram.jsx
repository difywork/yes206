import styles from "./PackageOrbitDiagram.module.css";

const nodes = [
  {
    label: "Tipy",
    cx: 500,
    cy: 172,
    fill: "url(#nodeTipy)",
    callout: { anchor: "start", x: 642, y: 116, lines: ["Co dávat,", "co raději vynechat"], path: "M574 134 L616 116 L634 116" },
  },
  {
    label: "Triky",
    cx: 784,
    cy: 336,
    fill: "url(#nodeTriky)",
    callout: { anchor: "start", x: 892, y: 286, lines: ["Jak změnit", "chaos v postup"], path: "M884 322 L914 306 L914 290 L898 290" },
  },
  {
    label: "Metody",
    cx: 784,
    cy: 664,
    fill: "url(#nodeMetody)",
    callout: { anchor: "start", x: 892, y: 724, lines: ["Vysvětlené", "jednoduše"], path: "M884 688 L914 704 L914 720 L898 720" },
  },
  {
    label: "Návody",
    cx: 500,
    cy: 828,
    fill: "url(#nodeNavody)",
    callout: { anchor: "start", x: 642, y: 900, lines: ["Na každou", "fázi práce"], path: "M574 866 L616 898 L634 898" },
  },
  {
    label: "Prompty",
    cx: 216,
    cy: 664,
    fill: "url(#nodePrompty)",
    callout: { anchor: "end", x: 108, y: 724, lines: ["Součástí jsou", "ověřené prompty"], path: "M116 688 L86 704 L86 720 L102 720" },
  },
  {
    label: "Příklady",
    cx: 216,
    cy: 336,
    fill: "url(#nodePriklady)",
    callout: { anchor: "end", x: 108, y: 286, lines: ["Všechno je", "ukázané na příkladech"], path: "M116 322 L86 306 L86 290 L102 290" },
  },
];

const arrows = [
  "M500 286 L500 342",
  "M687 392 L638 420",
  "M687 608 L638 580",
  "M500 714 L500 658",
  "M313 608 L362 580",
  "M313 392 L362 420",
];

export default function PackageOrbitDiagram({ centerTitle = "BALÍČKY", centerSubtitle = "SOUČÁSTI" }) {
  return (
    <div className={styles.component} aria-label="Vizuální diagram obsahu balíčků">
      <svg className={styles.svg} viewBox="0 0 1000 1000" role="img" aria-labelledby="orbitTitle orbitDesc" xmlns="http://www.w3.org/2000/svg">
        <title id="orbitTitle">Balíčky a jejich součásti</title>
        <desc id="orbitDesc">Kruhový diagram se šesti součástmi balíčku: Tipy, Triky, Metody, Návody, Prompty a Příklady.</desc>
        <defs>
          <linearGradient id="orbitRingGradient" x1="110" y1="190" x2="890" y2="810" gradientUnits="userSpaceOnUse"><stop stopColor="#8b7dff"/><stop offset=".28" stopColor="#58c3d0"/><stop offset=".52" stopColor="#6c73ff"/><stop offset=".76" stopColor="#6bc7d0"/><stop offset="1" stopColor="#8e70ff"/></linearGradient>
          <radialGradient id="orbitCenterFill" cx="50%" cy="38%" r="70%"><stop stopColor="#fff"/><stop offset=".58" stopColor="#f3f6ff"/><stop offset="1" stopColor="#e5ebf8"/></radialGradient>
          <linearGradient id="nodeTipy" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b39cff"/><stop offset="1" stopColor="#735eea"/></linearGradient>
          <linearGradient id="nodeTriky" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#85aaff"/><stop offset="1" stopColor="#5168e9"/></linearGradient>
          <linearGradient id="nodeMetody" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#79cdf1"/><stop offset="1" stopColor="#5768d9"/></linearGradient>
          <linearGradient id="nodeNavody" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#7ee0e6"/><stop offset="1" stopColor="#4a9ad7"/></linearGradient>
          <linearGradient id="nodePrompty" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#9a7cff"/><stop offset="1" stopColor="#7b58dd"/></linearGradient>
          <linearGradient id="nodePriklady" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#c695e4"/><stop offset="1" stopColor="#9870d7"/></linearGradient>
          <radialGradient id="orbitGloss" cx="38%" cy="28%" r="70%"><stop stopColor="rgba(255,255,255,.62)"/><stop offset=".46" stopColor="rgba(255,255,255,.10)"/><stop offset="1" stopColor="rgba(255,255,255,0)"/></radialGradient>
          <filter id="orbitSoftShadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#6372b9" floodOpacity=".12"/></filter>
          <filter id="orbitNodeShadow" x="-35%" y="-35%" width="170%" height="170%"><feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#5a68aa" floodOpacity=".18"/><feDropShadow dx="0" dy="0" stdDeviation="8" floodColor="#ffffff" floodOpacity=".35"/></filter>
          <filter id="orbitCenterShadow" x="-25%" y="-25%" width="150%" height="150%"><feDropShadow dx="0" dy="20" stdDeviation="22" floodColor="#6b75b8" floodOpacity=".12"/></filter>
          <filter id="orbitArrowGlow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="1" floodColor="#7588d0" floodOpacity=".16"/></filter>
          <marker id="orbitArrowHead" markerWidth="11" markerHeight="11" refX="9" refY="5.5" orient="auto" markerUnits="strokeWidth"><path d="M1.5 1.5 L9 5.5 L1.5 9.5 Z" fill="rgba(84, 103, 156, .58)"/></marker>
        </defs>
        <circle className={styles.ringBase} cx="500" cy="500" r="318"/>
        <circle className={styles.ringGradient} cx="500" cy="500" r="318"/>
        <circle className={styles.ringHairline} cx="500" cy="500" r="228"/>
        <circle className={styles.centerDisc} cx="500" cy="500" r="152"/>
        <circle className={styles.centerRing} cx="500" cy="500" r="124"/>
        <text className={styles.centerTitle} x="500" y="486" textAnchor="middle">{centerTitle}</text>
        <text className={styles.centerSubtitle} x="500" y="532" textAnchor="middle">{centerSubtitle}</text>
        {arrows.map((d) => <path key={d} className={styles.arrow} d={d} markerEnd="url(#orbitArrowHead)"/>)}
        {nodes.map((node) => (
          <g key={node.label} transform={`translate(${node.cx} ${node.cy})`}>
            <circle className={styles.nodeRim} r="112"/>
            <circle className={styles.nodeInner} r="88" fill={node.fill}/>
            <circle className={styles.nodeGloss} r="88"/>
            <text className={styles.nodeText} y="2">{node.label}</text>
          </g>
        ))}
        {nodes.map((node) => (
          <g key={`${node.label}-callout`} className={styles.callout}>
            <path className={styles.calloutLine} d={node.callout.path}/>
            <circle className={styles.calloutDot} cx={node.callout.anchor === "start" ? node.callout.x - 10 : node.callout.x + 10} cy={node.callout.y - 4} r="3.2"/>
            <text className={styles.calloutText} x={node.callout.x} y={node.callout.y} textAnchor={node.callout.anchor}>
              {node.callout.lines.map((line, index) => <tspan key={line} x={node.callout.x} dy={index === 0 ? 0 : 14}>{line}</tspan>)}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
