"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { BookOpen, ChevronDown, FileText, House, List, Search, X } from "lucide-react";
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
const compact = () => window.matchMedia("(max-width: 760px)").matches;
function listenToWidth(update: () => void) {
  const media = window.matchMedia("(max-width: 760px)");
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

function EventLinks({ entries, active, follow }: {
  entries: Milestone[];
  active?: Milestone;
  follow: () => void;
}) {
  return <div className="event-rail">
    {entries.map(entry =>
      <a href={`#${entry.id}`} key={entry.id} aria-current={entry === active ? "step" : undefined}
        onClick={follow}>
        <i /><time>{entry.year}</time><span>{entry.name}</span>
      </a>
    )}
  </div>;
}

export function HistoryExplorer() {
  const hash = useSyncExternalStore(listenToLocation, getHash, getServerHash);
  const mobile = useSyncExternalStore(listenToWidth, compact, () => false);
  const [query, setQuery] = useState("");
  const [preview, setPreview] = useState(false);
  const [openEra, setOpenEra] = useState<number | null>();
  const listRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const searching = Boolean(query.trim());
  const matches = searching ? searchHistory(query) : [];
  const hit = (!preview && matches.find(item => item.id === hash)) || matches[0];
  // Browsing the phone drawer must not change the story underneath it.
  const inResults = searching && !mobile;
  const sequence = inResults ? matches : milestones;
  const active = inResults ? hit : milestones.find(item => item.id === hash) ?? milestones[0];
  const index = sequence.indexOf(active);
  const chapter = active && chapters.find(c => c.events.includes(active));

  function showDirectory(focusSearch: boolean) {
    const dialog = drawer.current;
    if (dialog && !dialog.open) dialog.showModal();
    if (focusSearch) inputRef.current?.focus();
    revealCurrent();
  }

  useEffect(() => {
    if (hash === "search" && compact() === mobile) showDirectory(true);
  }, [hash, mobile]);

  function revealCurrent() {
    const list = listRef.current;
    if (!list?.clientHeight) return;
    const group = list.querySelector<HTMLElement>('[aria-expanded="true"]')?.parentElement;
    const current = group && group.offsetHeight <= list.clientHeight
      ? group
      : list.querySelector<HTMLElement>('[aria-current="step"]') ?? group?.firstElementChild;
    if (!current) return;
    const box = list.getBoundingClientRect();
    const row = current.getBoundingClientRect();
    if (row.top < box.top || row.bottom > box.bottom) {
      list.scrollTop += row.top < box.top ? row.top - box.top : row.bottom - box.bottom;
    }
  }

  useEffect(() => {
    if (searching && preview && listRef.current) listRef.current.scrollTop = 0;
    revealCurrent();
  }, [active, searching, preview, openEra, mobile, query]);

  function readStory() {
    drawer.current?.close();
    setPreview(false);
    setOpenEra(undefined);
    if (mobile) setQuery("");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function resetSearch() {
    setQuery("");
    setOpenEra(undefined);
    inputRef.current?.focus();
  }

  const directory = <aside className="history-index" aria-label="历史目录">
    <div className="index-top">
      <a className="brand" href="/"><span className="brand-mark"><i /><b /></span>AI WORLD MAP</a>
      {mobile && <button type="button" aria-label="关闭目录" onClick={() => drawer.current?.close()}><X size={21} /></button>}
    </div>
    <div className="index-title">
      <h1>AI 发展历史</h1>
      <span>{eras[0].start} — {lastYear}</span>
    </div>
    <div className="history-find" role="search">
      <Search size={18} strokeWidth={1.65} aria-hidden="true" />
      <input ref={inputRef} value={query} onChange={e => {
        setQuery(e.target.value);
        setPreview(true);
        setOpenEra(undefined);
        if (!mobile) window.scrollTo({ top: 0, behavior: "instant" });
      }}
        onKeyDown={e => {
          if (e.nativeEvent.isComposing) return;
          if (e.key === "Escape" && query) {
            e.preventDefault();
            resetSearch();
          }
          const target = searching ? hit : active;
          if (e.key === "Enter" && target) {
            window.location.hash = target.id;
            e.currentTarget.blur();
            readStory();
          }
        }}
        placeholder="搜索年份、事件或关键词" aria-label="搜索全部历史事件" />
      {query && <button type="button" aria-label="清空搜索" onClick={resetSearch}><X size={17} /></button>}
    </div>
    <nav className="history-contents" ref={listRef} aria-label={searching ? "搜索结果" : "按阶段浏览"}>
      {searching ? <div style={accent(hit ? eraFor(hit).color : eras[0].color)}>
        <p className="result-count" role="status">{matches.length ? `找到 ${matches.length} 个事件` : "没有匹配的历史事件"}</p>
        <EventLinks entries={matches} active={hit} follow={readStory} />
        {!matches.length && <button className="reset-query" type="button" onClick={resetSearch}>清空搜索，查看全部</button>}
      </div> : chapters.map((c, i) => {
        const expanded = openEra === undefined ? c === chapter : openEra === c.start;
        return <div key={c.start} className="history-chapter" style={accent(c.color)}>
          <button type="button" className="era-label" aria-expanded={expanded}
            aria-controls={`era-${c.start}`} onClick={() => {
              if (expanded) setOpenEra(null);
              else if (chapter === c) setOpenEra(undefined);
              else if (mobile) setOpenEra(c.start);
              else {
                setOpenEra(undefined);
                window.location.hash = c.events[0].id;
                window.scrollTo({ top: 0, behavior: "instant" });
              }
            }}>
            <EraDiagram index={i} />
            <span><strong>{c.title}</strong><small>{c.start} – {c.end}</small></span>
            <ChevronDown size={16} strokeWidth={1.6} aria-hidden="true" />
          </button>
          <div hidden={!expanded} id={`era-${c.start}`}>
            <EventLinks entries={c.events} active={active} follow={readStory} />
          </div>
        </div>;
      })}
    </nav>
    <nav className="index-footer" aria-label="网站导航">
      <a href="/"><House size={16} />首页</a>
      <a href="/concepts"><BookOpen size={16} />核心术语</a>
    </nav>
  </aside>;

  const prev = sequence[index - 1];
  const next = sequence[index + 1];
  return <main className="history-page">
    <header className="mobile-history">
      <button type="button" onClick={() => showDirectory(false)} aria-haspopup="dialog"><List size={20} />目录</button>
      <span>AI 发展历史</span>
      <button type="button" onClick={() => showDirectory(true)} aria-label="搜索历史事件" aria-haspopup="dialog"><Search size={20} /></button>
    </header>
    {mobile ? <dialog className="history-drawer" ref={drawer} aria-label="AI 发展历史目录"
      onClose={() => { setOpenEra(undefined); setQuery(""); }}
      onClick={e => { if (e.target === e.currentTarget) drawer.current?.close(); }}>
      {directory}
    </dialog> : directory}
    {chapter && active ? <div className="history-paper" style={accent(chapter.color)}>
      <EventStory key={active.id} event={active} followRelation={() => {
        setQuery("");
        readStory();
      }} />
      <nav className="event-pager" aria-label={inResults ? "浏览搜索结果" : "按时间顺序浏览"}>
        {prev ? <a href={`#${prev.id}`} onClick={readStory}>
          <span>{inResults ? "上一条结果" : "上一事件"}</span>{prev.name}
        </a> : <span />}
        {next ? <a href={`#${next.id}`} onClick={readStory}>
          <span>{inResults ? "下一条结果" : "下一事件"}</span>{next.name}
        </a> : <a href={`#${sequence[0].id}`} onClick={readStory}><span>回到开头</span>{sequence[0].name}</a>}
      </nav>
    </div> : <section className="history-empty">
      <h2>没有匹配的历史事件</h2>
      <p>可以试试「2017」「神经网络」或「智能体」。</p>
      <button type="button" onClick={resetSearch}>返回时间线</button>
    </section>}
  </main>;
}

function EventStory({ event, followRelation }: { event: Milestone; followRelation: () => void }) {
  const related = milestones.find(item => item.id === event.related)!;
  return <article className="event-story" aria-labelledby="event-question">
    <div className="event-heading" aria-live="polite" aria-atomic="true">
      <div className="event-meta">
        <time>{event.year}</time><i />{event.name}
        <span>{milestones.indexOf(event) + 1} / {milestones.length}</span>
      </div>
      <h2 id="event-question">{event.question}</h2>
    </div>
    {event.story.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    <h3>{event.turn}</h3>
    {event.impact.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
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
