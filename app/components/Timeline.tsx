const moments = [
  ["1956", "达特茅斯会议", "dartmouth"], ["2012", "深度学习突破", "alexnet"],
  ["2017", "Transformer", "transformer"], ["2022", "ChatGPT", "chatgpt"],
  ["2026", "多智能体协作", "agent-teams"],
];

export function Timeline() {
  return (
    <section className="timeline reveal" aria-label="人工智能发展时间轴">
      <div className="timeline-head"><p>AI 发展时间线</p><a href="/history">查看完整时间线</a></div>
      <div className="timeline-track">
        {moments.map(([year, event, id]) =>
          <article key={year}><a href={`/history#${id}`}><i /><strong>{year}</strong><span>{event}</span></a></article>
        )}
      </div>
    </section>
  );
}
