import { memo } from "react";

const positions = (n: number) => Array.from({ length: n }, (_, i) => i);
const glyphs = [
  "013897410", "186322693", "593000287", "674000484", "079778830", "038979630",
  "295001884", "681000497", "783000593", "289345870", "028999510",
];

function DecisionTree() {
  return <>
    <g fill="none" stroke="currentColor" strokeWidth="1.3">
      <path d="M76 16V26H47V38M76 26H105V38M47 44V55H29V69M47 55H64V69M105 44V55H89V69M105 55H123V69" />
      <path d="M76 3L84 11L76 19L68 11Z" fill="currentColor" />
      {[47, 105].map(x => <path key={x} d={`M${x} 33l8 8 -8 8 -8 -8Z`} fill="var(--page)" />)}
      {[29, 64, 89, 123].map((x, i) => <circle key={x} cx={x} cy={74} r={5} fill={i === 1 ? "currentColor" : "var(--page)"} />)}
    </g>
    <path d="M76 16V26H47V33M47 49V55H64V69" stroke="currentColor" strokeWidth="2.4" fill="none" />
  </>;
}

function Network() {
  const layers = [[24,44,64],[10,27,44,61,78],[18,35,53,70],[32,56]];
  return <>
    {layers.map((layer,i) => layer.map(y => layers[i+1]?.map(z =>
      <line key={z} x1={22+i*36} y1={y} x2={58+i*36} y2={z} stroke="currentColor" opacity={0.46} strokeWidth=".85" />
    )))}
    {layers.map((layer,i) => layer.map(y =>
      <circle key={y} cx={22+i*36} cy={y} r="4" fill={i % 2 ? "currentColor" : "var(--page)"} stroke="currentColor" strokeWidth="1.35" />
    ))}
  </>;
}

function Digit() {
  return <g fill="currentColor">{glyphs.map((row, y) => row.split("").map((digit, x) =>
    <rect key={x} x={42 + x*7.6} y={4 + y*7.6} width="6.3" height="6.3" rx=".7" opacity={.08 + +digit/10} />
  ))}</g>;
}

function Convolutions() {
  return <>
    <path d="M20 21L130 32V56L20 83Z" fill="currentColor" opacity=".06" />
    <g stroke="currentColor" strokeWidth=".9" fill="none">
      {[0,1,2,3,4].map(i => <g key={i} transform={`translate(${18 + 24*i} ${27 + i*3.2}) skewY(-28) scale(${1-i*.158})`}>
        <rect width="35" height="54" fill="var(--page)" />
        <rect width="35" height="54" fill="currentColor" opacity={.05 + i*.13} />
        {positions(4).map(n => <path key={n} d={`M${7*(n+1)} 0v54`} opacity=".55" />)}
        {positions(7).map(n => <path key={n} d={`M0 ${6.75*(n+1)}h35`} opacity=".55" />)}
        <rect x="7" y="13.5" width="14" height="13.5" fill="currentColor" opacity=".68" />
      </g>)}
    </g>
  </>;
}

function Attention() {
  return <>
    {positions(7).map(i => <g key={i}>
      <path d={`M${19+i*19} 56Q${(38+i*19+95)/2-9.5} ${-43+i*12} 95 56`} fill="none" stroke="currentColor" strokeWidth={i === 0 ? 2 : 1.3} opacity={1-i*.075} />
      <rect x={13+i*19} y="60" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.2" fill={i===4 ? "currentColor" : "var(--page)"} />
      <rect x={13+i*19} y="76" width="12" height="3" rx="1.5" fill="currentColor" opacity={[1,.4,.6,.25,.8,.3,.7][i]} />
    </g>)}
  </>;
}

function Agents() {
  return <g stroke="currentColor" fill="none" strokeWidth="1.2">
    <circle cx="76" cy="44" r="36" strokeDasharray="1 4" />
    <circle cx="76" cy="44" r="12" />
    <circle cx="76" cy="44" r="6" fill="currentColor" />
    {positions(6).map(i => <g key={i} transform={`rotate(${i*60} 76 44)`}>
      <path d="M88 44H106" />
      <path d="M110 38Q110 25 98 16" opacity=".72" />
      <rect x="106" y="38" width="12" height="12" rx={i%2 ? 6 : 2} fill={i%2 ? "currentColor" : "var(--page)"} />
    </g>)}
  </g>;
}

const diagrams = [DecisionTree, Network, Digit, Convolutions, Attention, Agents];
export const EraDiagram = memo(function EraDiagram({ index }: { index: number }) {
  const Diagram = diagrams[index];
  return <svg viewBox="0 0 152 90" className="era-figure" aria-hidden="true">
    {Diagram && <Diagram />}
  </svg>;
});
