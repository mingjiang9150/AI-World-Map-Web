"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { BookOpen, ChevronLeft, ChevronRight, FileText, Search, X } from "lucide-react";
import { eras, eraFor, milestones, searchHistory, type Milestone } from "../../content/history";
import { EraDiagram } from "./EraDiagram";

const lastYear = milestones[milestones.length - 1].year;
const chapters = eras.map((era, i) => ({
  ...era,
  end: eras[i+1] ? eras[i+1].start - 1 : lastYear,
  events: milestones.filter(event => eraFor(event) === era),
}));

function listenToLocation(update: () => void) {
  window.addEventListener("hashchange", update);
  return () => window.removeEventListener("hashchange", update);
}

const getHash = () => window.location.hash.slice(1);
const getServerHash = () => "";
const accent = (color: string) => ({ "--era": color }) as CSSProperties;

export function HistoryExplorer() {
  const hash = useSyncExternalStore(listenToLocation, getHash, getServerHash);
  const [query, setQuery] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const readingRef = useRef<HTMLElement>(null);
  const searching = Boolean(query.trim());
  const sequence = searching ? searchHistory(query) : milestones;
  const active = sequence.find(item => item.id === hash) ?? sequence[0];
  const index = sequence.indexOf(active);
  const chapter = active ? chapters.find(c => c.events.includes(active))! : null;
  const entries = searching ? sequence : chapter?.events ?? [];

  useEffect(() => {
    if (hash === "search") inputRef.current?.focus();
  }, [hash]);

  // Only move the event rail, not the whole page, when following a deep link.
  useEffect(() => {
    const list = listRef.current;
    const current = list?.querySelector<HTMLElement>('[aria-current="step"]');
    if (!list || !current) return;
    const box = list.getBoundingClientRect();
    const row = current.getBoundingClientRect();
    if (row.left < box.left || row.right > box.right) {
      list.scrollLeft += row.left - box.left - (box.width - row.width) / 2;
    }
    if (row.top < box.top || row.bottom > box.bottom) {
      list.scrollTop += row.top - box.top - (box.height - row.height) / 2;
    }
  }, [active, searching, query]);

  function revealReading() {
    const reading = readingRef.current;
    if (reading && reading.getBoundingClientRect().top < -12) {
      reading.scrollIntoView({ block: "start" });
    }
  }

  const resetSearch = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  return <main className="history-page">
    <header className="history-header">
      <div className="history-width">
        <a className="brand" href="/"><span className="brand-mark"><i /><b /></span>AI WORLD MAP</a>
        <nav aria-label="网站导航">
          <a href="/">首页</a>
          <a href="/history" aria-current="page">AI 发展历史</a>
          <a href="/concepts">核心术语</a>
        </nav>
      </div>
    </header>

    <div className="history-width">
      <section className="history-mast">
        <div>
          <p className="history-kicker">HISTORY OF AI <span /> {eras[0].start} — {lastYear}</p>
          <h1>AI 发展历史</h1>
        </div>
        <div className="history-find" role="search">
          <Search size={19} strokeWidth={1.65} aria-hidden="true" />
          <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Escape") resetSearch();
              if (e.key === "Enter" && active) {
                window.location.hash = active.id;
                e.currentTarget.blur();
                readingRef.current?.scrollIntoView({ block: "start" });
              }
            }}
            placeholder="搜索年份、事件或关键词" aria-label="搜索全部历史事件" />
          {query && <button type="button" aria-label="清空搜索" onClick={resetSearch}><X size={18} /></button>}
        </div>
      </section>

      <nav className="era-track" aria-label="按阶段浏览">
        {chapters.map((c, i) => <a key={c.start} style={accent(c.color)}
          href={`#${c.events[0].id}`} aria-current={chapter === c && !searching ? "true" : undefined}
          onClick={() => setQuery("")}>
          <EraDiagram index={i} />
          <span className="era-axis"><i /></span>
          <span className="era-years">{c.start} – {c.end}</span>
          <strong>{c.title}</strong>
        </a>)}
      </nav>

      {chapter && active ? <section className="history-reading" ref={readingRef} style={accent(chapter.color)}>
        <div className="history-index">
          <div className="index-heading">
            <h2 aria-live="polite">{searching ? "搜索结果" : chapter.title}</h2>
            <span>{entries.length} 个事件</span>
            {searching && <button type="button" onClick={resetSearch}>清除</button>}
          </div>
          {!searching && <p className="era-intro">{chapter.intro}</p>}
          <div className="event-rail" ref={listRef} role="navigation" aria-label="历史事件">
            {entries.map(entry =>
              <a href={`#${entry.id}`} key={entry.id} aria-current={entry === active ? "step" : undefined}
                onClick={revealReading}>
                <time>{entry.year}</time><i /><span>{entry.name}</span>
              </a>
            )}
          </div>
        </div>
        <div className="history-paper">
          <EventStory key={active.id} event={active} followRelation={() => {
            setQuery("");
            revealReading();
          }} />
          <nav className="event-pager" aria-label={searching ? "浏览搜索结果" : "按时间顺序浏览"}>
            {index > 0 ? <a href={`#${sequence[index-1].id}`} onClick={revealReading} title={sequence[index-1].name}>
              <ChevronLeft size={16} /> 上一事件
            </a> : <span />}
            <span>{index + 1} / {sequence.length}</span>
            {index < sequence.length - 1 ? <a href={`#${sequence[index+1].id}`} onClick={revealReading} title={sequence[index+1].name}>
              下一事件 <ChevronRight size={16} />
            </a> : <a href={`#${sequence[0].id}`} onClick={revealReading}>回到开头</a>}
          </nav>
        </div>
      </section> : <section className="history-empty" role="status">
        <h2>没有匹配的历史事件</h2>
        <p>可以试试「2017」「神经网络」或「智能体」。</p>
        <button type="button" onClick={resetSearch}>清空搜索</button>
      </section>}
    </div>
  </main>;
}

function EventStory({ event, followRelation }: { event: Milestone; followRelation: () => void }) {
  const related = milestones.find(item => item.id === event.related)!;
  return <article className="event-story" aria-labelledby="event-question">
    <div className="event-heading" aria-live="polite" aria-atomic="true">
      <p><time>{event.year}</time><span />{event.name}</p>
      <h2 id="event-question">{event.question}</h2>
    </div>
    <p>{event.story}</p>
    <p>{event.impact}</p>
    <div className="event-sources">
      <a href={event.source[1]} target="_blank" rel="noopener noreferrer">
        <FileText size={16} aria-hidden="true" />{event.source[0]}
      </a>
      {event.id === "transformer" && <a href="/concepts/transformer">
        <BookOpen size={16} aria-hidden="true" />图解 Transformer
      </a>}
    </div>
    <div className="history-relation">
      <span>关联事件</span>
      <a href={`#${related.id}`} onClick={followRelation}>{related.year} · {related.name}</a>
    </div>
  </article>;
}
