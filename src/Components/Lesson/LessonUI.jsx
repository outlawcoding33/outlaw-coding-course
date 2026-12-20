import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CodeAnimation from "../Animation/CodeAnimation";

/* ------------------------------------------------------------------
   Ընդհանուր կոմպոնենտներ դասերի էջերի համար։
   Դիզայնը նույնն է, ինչ HtmlDay1 / InfoHtml1 էջերում։
------------------------------------------------------------------- */

export function LessonShell({ title, children }) {
    const navigate = useNavigate();

    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, []);

    return (
        <section className="relative w-full h-[calc(100dvh-80px)] sm:h-[calc(100dvh-96px)] overflow-hidden">
            <CodeAnimation />

            <div className="relative z-10 h-full flex flex-col max-w-6xl mx-auto px-4 sm:px-6 overflow-x-hidden">
                {/* Back */}
                <div className="pt-4">
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="px-4 py-2 rounded-full bg-zinc-900/70 border border-yellow-400/40 text-yellow-300 hover:shadow-yellow-400/20 transition text-sm sm:text-base"
                    >
                        ← Հետ
                    </button>
                </div>

                {/* Scrollable content */}
                <div className="flex-1 overflow-y-auto overflow-x-hidden nice-scroll pt-4 pb-6 pr-2">
                    <h1 className="text-center text-2xl sm:text-4xl md:text-5xl font-extrabold text-yellow-400 mb-6">
                        {title}
                    </h1>

                    <div className="bg-zinc-900/80 border border-yellow-400/30 p-4 sm:p-6 rounded-2xl mb-6">
                        {children}
                    </div>

                    <div className="h-6" />
                </div>
            </div>
        </section>
    );
}

/* `code` → <code>, **bold** → <b> */
export function RichText({ text }) {
    const parts = String(text).split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
    return parts.map((p, i) => {
        if (p.startsWith("`") && p.endsWith("`")) {
            return (
                <span key={i} className="font-mono text-yellow-300">
                    {p.slice(1, -1)}
                </span>
            );
        }
        if (p.startsWith("**") && p.endsWith("**")) {
            return (
                <b key={i} className="text-yellow-300">
                    {p.slice(2, -2)}
                </b>
            );
        }
        return <span key={i}>{p}</span>;
    });
}

function Bullets({ items }) {
    return (
        <ul className="mt-3 space-y-2 text-zinc-200 text-sm sm:text-base">
            {items.map((b, i) => (
                <li key={i} className="flex gap-2">
                    <span className="text-yellow-400">•</span>
                    <span>
                        <RichText text={b} />
                    </span>
                </li>
            ))}
        </ul>
    );
}

/* Պարզ HTML/CSS/JS գունավորում՝ նույն գույներով, ինչ քո էջերում */
function highlightLine(line, lang) {
    if (lang === "html") {
        const out = [];
        const re = /(<!--.*?-->)|(<\/?[a-zA-Z0-9!-]+)|([a-zA-Z-:@]+)(=)("[^"]*")|(\/?>)/g;
        let last = 0;
        let m;
        let inTag = false;
        while ((m = re.exec(line))) {
            if (m.index > last) out.push({ t: line.slice(last, m.index), c: inTag ? "text-yellow-200" : "text-zinc-100" });
            if (m[1]) out.push({ t: m[1], c: "text-zinc-500 italic" });
            else if (m[2]) {
                out.push({ t: m[2], c: "text-pink-300" });
                inTag = true;
            } else if (m[3]) {
                out.push({ t: m[3], c: "text-yellow-200" });
                out.push({ t: m[4], c: "text-zinc-400" });
                out.push({ t: m[5], c: "text-green-300" });
            } else if (m[6]) {
                out.push({ t: m[6], c: "text-pink-300" });
                inTag = false;
            }
            last = re.lastIndex;
        }
        if (last < line.length) out.push({ t: line.slice(last), c: inTag ? "text-yellow-200" : "text-zinc-100" });
        return out;
    }
    if (lang === "css") {
        const out = [];
        const m = line.match(/^(\s*)([a-zA-Z-]+)(\s*:\s*)([^;]*)(;?.*)$/);
        if (/\/\*.*\*\//.test(line)) return [{ t: line, c: "text-zinc-500 italic" }];
        if (m && !line.includes("{")) {
            out.push({ t: m[1], c: "" });
            out.push({ t: m[2], c: "text-sky-300" });
            out.push({ t: m[3], c: "text-zinc-400" });
            out.push({ t: m[4], c: "text-green-300" });
            out.push({ t: m[5], c: "text-zinc-400" });
            return out;
        }
        return [{ t: line, c: line.includes("{") || line.includes("}") ? "text-pink-300" : "text-zinc-200" }];
    }
    if (lang === "js") {
        const out = [];
        const re = /(\/\/.*$)|(`(?:[^`\\]|\\.)*`|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|class|extends|super|this|typeof|instanceof|try|catch|finally|throw|async|await|import|export|from|default|of|in|null|undefined|true|false|static|get|set)\b|(\b\d+(?:\.\d+)?\b)|(<\/?[A-Za-z][\w.]*|(?<![=-])\/?>(?!=))/g;
        let last = 0;
        let m;
        while ((m = re.exec(line))) {
            if (m.index > last) out.push({ t: line.slice(last, m.index), c: "text-zinc-200" });
            if (m[1]) out.push({ t: m[1], c: "text-zinc-500 italic" });
            else if (m[2]) out.push({ t: m[2], c: "text-green-300" });
            else if (m[3]) out.push({ t: m[3], c: "text-pink-300" });
            else if (m[4]) out.push({ t: m[4], c: "text-yellow-200" });
            else if (m[5]) out.push({ t: m[5], c: "text-sky-300" });
            last = re.lastIndex;
        }
        if (last < line.length) out.push({ t: line.slice(last), c: "text-zinc-200" });
        return out;
    }
    if (lang === "bash") {
        if (/^\s*#/.test(line)) return [{ t: line, c: "text-zinc-500 italic" }];
        const m = line.match(/^(\s*)(git|npm|npx|cd|mkdir|ls|code|touch)(\s.*)?$/);
        if (m) return [{ t: m[1], c: "" }, { t: m[2], c: "text-pink-300" }, { t: m[3] || "", c: "text-green-300" }];
        return [{ t: line, c: "text-zinc-400" }];
    }
    return [{ t: line, c: "text-zinc-200" }];
}

export function CodeBlock({ code, lang = "html", file = "index.html" }) {
    const lines = code.replace(/^\n+|\s+$/g, "").split("\n");
    return (
        <div className="rounded-xl border border-zinc-700/60 bg-zinc-900/40 p-3 sm:p-4">
            <div className="flex items-center gap-2 text-zinc-300 text-xs sm:text-sm mb-2">
                <span className="text-orange-400">▣</span>
                <span>{file}</span>
            </div>
            <pre className="font-mono text-[11px] sm:text-sm leading-relaxed overflow-x-auto nice-scroll whitespace-pre">
                {lines.map((ln, i) => (
                    <div key={i}>
                        {highlightLine(ln, lang).map((tok, j) => (
                            <span key={j} className={tok.c}>
                                {tok.t}
                            </span>
                        ))}
                        {ln === "" ? " " : null}
                    </div>
                ))}
            </pre>
        </div>
    );
}

/* HTML-ի իրական արդյունքը՝ անվտանգ iframe-ի մեջ */
const TW_CDN = "https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4";

export function LivePreview({ html, height = 220, tw = false }) {
    if (tw) {
        const twDoc = `<!doctype html><html><head><meta charset="utf-8"><script src="${TW_CDN}"></script></head><body>${html}</body></html>`;
        return (
            <iframe
                title="output"
                srcDoc={twDoc}
                sandbox="allow-scripts"
                className="w-full rounded-xl border border-zinc-700/60 bg-white"
                style={{ height }}
            />
        );
    }
    const doc = `<!doctype html><html><head><meta charset="utf-8"><style>body{font-family:system-ui,Segoe UI,Arial,sans-serif;margin:16px;color:#18181b}table{border-collapse:collapse}th,td{border:1px solid #d4d4d8;padding:6px 10px;text-align:left}</style></head><body>${html}</body></html>`;
    return (
        <iframe
            title="output"
            srcDoc={doc}
            sandbox=""
            className="w-full rounded-xl border border-zinc-700/60 bg-white"
            style={{ height }}
        />
    );
}

/* JavaScript-ի կատարում անվտանգ iframe-ում, console.log-ը ցույց է տրվում ներքևում */
const CONSOLE_HOOK = `<script>
(function(){
  var box=document.createElement('pre');box.id='__console';
  function fmt(v){if(typeof v==='string')return v;try{if(v instanceof Error)return v.name+': '+v.message;if(v instanceof Set)return 'Set('+v.size+') '+JSON.stringify([...v]);if(v instanceof Map)return 'Map('+v.size+') '+JSON.stringify([...v]);if(typeof v==='function')return 'ƒ '+(v.name||'anonymous')+'()';if(v===undefined)return 'undefined';return JSON.stringify(v);}catch(e){return String(v);}}
  function add(cls,args){if(!box.isConnected)document.body.appendChild(box);var d=document.createElement('div');d.className=cls;d.textContent=Array.prototype.map.call(args,fmt).join(' ');box.appendChild(d);}
  ['log','info','table'].forEach(function(k){console[k]=function(){add('l',arguments)}});
  console.warn=function(){add('w',arguments)};console.error=function(){add('e',arguments)};
  window.onerror=function(m){add('e',['❌ '+m]);};
  window.addEventListener('unhandledrejection',function(e){add('e',['❌ '+(e.reason&&e.reason.message||e.reason)])});
})();
<\/script>`;

export function JsRunner({ html = "", js, height = 160 }) {
    const [runId, setRunId] = useState(0);
    const safeJs = js.replace(/<\/script/gi, "<\\/script");
    const doc = `<!doctype html><html><head><meta charset="utf-8"><style>
body{font-family:system-ui,Segoe UI,Arial,sans-serif;margin:12px;color:#18181b}
#__console{margin:${html ? "12px 0 0" : "0"};padding:10px 12px;background:#0a0a0a;color:#e4e4e7;border-radius:10px;font:13px/1.6 ui-monospace,Consolas,monospace;white-space:pre-wrap}
#__console .w{color:#facc15}#__console .e{color:#f87171}#__console div::before{content:'› ';color:#71717a}
</style>${CONSOLE_HOOK}</head><body>${html}<script>${safeJs}</` + `script></body></html>`;
    return (
        <div>
            <div className="flex items-center justify-between">
                <div className="inline-block px-3 py-1 rounded-md bg-green-500 text-black font-extrabold text-xs sm:text-sm">
                    {html ? "Արդյունք" : "Console"}
                </div>
                <button
                    type="button"
                    onClick={() => setRunId((n) => n + 1)}
                    className="px-3 py-1 rounded-full border border-yellow-400/40 text-yellow-300 text-xs sm:text-sm hover:bg-yellow-400 hover:text-black transition"
                >
                    ▶ Կրկին աշխատեցնել
                </button>
            </div>
            <iframe
                key={runId}
                title="js-output"
                srcDoc={doc}
                sandbox="allow-scripts allow-modals"
                className={`mt-2 w-full rounded-xl border border-zinc-700/60 ${html ? "bg-white" : "bg-zinc-950"}`}
                style={{ height }}
            />
        </div>
    );
}

/* React (JSX) օրինակների կատարում՝ React 18 UMD + Babel CDN-ից */
const REACT_CDN = [
    "https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.development.js",
    "https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.development.js",
    "https://cdn.jsdelivr.net/npm/@babel/standalone@7.26.4/babel.min.js",
];
const REACT_PRELUDE =
    "const { useState, useEffect, useRef, useMemo, useCallback, useContext, createContext, useReducer, memo, Component, Fragment, lazy, Suspense } = React;\n";

export function ReactRunner({ jsx, height = 200 }) {
    const [runId, setRunId] = useState(0);
    const code = jsx
        .split("\n")
        .filter((l) => !/^\s*import\s/.test(l))
        .join("\n")
        .replace(/export default /g, "")
        .replace(/^export /gm, "")
        .replace(/<\/script/gi, "<\\/script");
    const app = /\bfunction App\b|\bconst App\b|\bclass App\b/.test(code)
        ? "\nReactDOM.createRoot(document.getElementById('root')).render(<App />);"
        : "";
    const doc = `<!doctype html><html><head><meta charset="utf-8"><style>
body{font-family:system-ui,Segoe UI,Arial,sans-serif;margin:12px;color:#18181b}
button{padding:6px 14px;border-radius:999px;border:0;background:#facc15;font-weight:600;cursor:pointer}
input{padding:6px 10px;border:1px solid #d4d4d8;border-radius:8px}
#__console{margin:12px 0 0;padding:8px 12px;background:#0a0a0a;color:#e4e4e7;border-radius:10px;font:12px/1.6 ui-monospace,Consolas,monospace;white-space:pre-wrap}
#__console .e{color:#f87171}#__console .w{color:#facc15}#__console div::before{content:'› ';color:#71717a}
</style>${CONSOLE_HOOK}${REACT_CDN.map((u) => `<script src="${u}"></` + "script>").join("")}</head><body><div id="root"></div>
<script type="text/babel" data-presets="react">${REACT_PRELUDE}${code}${app}</` + `script></body></html>`;
    return (
        <div>
            <div className="flex items-center justify-between">
                <div className="inline-block px-3 py-1 rounded-md bg-green-500 text-black font-extrabold text-xs sm:text-sm">
                    Արդյունք
                </div>
                <button
                    type="button"
                    onClick={() => setRunId((n) => n + 1)}
                    className="px-3 py-1 rounded-full border border-yellow-400/40 text-yellow-300 text-xs sm:text-sm hover:bg-yellow-400 hover:text-black transition"
                >
                    ▶ Կրկին աշխատեցնել
                </button>
            </div>
            <iframe
                key={runId}
                title="react-output"
                srcDoc={doc}
                sandbox="allow-scripts allow-modals"
                className="mt-2 w-full rounded-xl border border-zinc-700/60 bg-white"
                style={{ height }}
            />
        </div>
    );
}

export function ExampleCard({ title, file, code, lang, notes, output, outputHeight, html, css, tw, js, jsx }) {
    if (jsx !== undefined) {
        return (
            <div className="mt-3 border border-yellow-400/25 rounded-2xl bg-zinc-950/40 overflow-hidden">
                <div className="px-4 py-3 border-b border-yellow-400/15 flex items-center justify-between gap-3">
                    <div className="text-zinc-100 font-extrabold tracking-wide uppercase">{title}</div>
                    <div className="text-zinc-400 text-xs sm:text-sm shrink-0">@outlawcoding</div>
                </div>
                <div className="p-4 sm:p-5 space-y-3">
                    <CodeBlock code={jsx} lang="js" file={file || "App.jsx"} />
                    {notes?.length ? (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] sm:text-xs">
                            {notes.map((n, i) => (
                                <div key={i} className="text-zinc-400">
                                    <span className="text-yellow-300">—</span> {n}
                                </div>
                            ))}
                        </div>
                    ) : null}
                    {output !== false && <ReactRunner jsx={jsx} height={outputHeight} />}
                </div>
            </div>
        );
    }

    if (js !== undefined) {
        return (
            <div className="mt-3 border border-yellow-400/25 rounded-2xl bg-zinc-950/40 overflow-hidden">
                <div className="px-4 py-3 border-b border-yellow-400/15 flex items-center justify-between gap-3">
                    <div className="text-zinc-100 font-extrabold tracking-wide uppercase">{title}</div>
                    <div className="text-zinc-400 text-xs sm:text-sm shrink-0">@outlawcoding</div>
                </div>
                <div className="p-4 sm:p-5 space-y-3">
                    {html && <CodeBlock code={html} lang="html" file="index.html" />}
                    <CodeBlock code={js} lang="js" file={file || "script.js"} />
                    {notes?.length ? (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] sm:text-xs">
                            {notes.map((n, i) => (
                                <div key={i} className="text-zinc-400">
                                    <span className="text-yellow-300">—</span> {n}
                                </div>
                            ))}
                        </div>
                    ) : null}
                    {output !== false && <JsRunner html={html} js={js} height={outputHeight} />}
                </div>
            </div>
        );
    }

    // html + css զույգ՝ երկու ֆայլ և ընդհանուր արդյունք
    if (html !== undefined || css !== undefined) {
        const doc = `${css ? `<style>${css}</style>` : ""}${html || ""}`;
        return (
            <div className="mt-3 border border-yellow-400/25 rounded-2xl bg-zinc-950/40 overflow-hidden">
                <div className="px-4 py-3 border-b border-yellow-400/15 flex items-center justify-between gap-3">
                    <div className="text-zinc-100 font-extrabold tracking-wide uppercase">{title}</div>
                    <div className="text-zinc-400 text-xs sm:text-sm shrink-0">@outlawcoding</div>
                </div>
                <div className="p-4 sm:p-5 space-y-3">
                    {html && <CodeBlock code={html} lang="html" file="index.html" />}
                    {css && <CodeBlock code={css} lang="css" file="style.css" />}
                    {notes?.length ? (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] sm:text-xs">
                            {notes.map((n, i) => (
                                <div key={i} className="text-zinc-400">
                                    <span className="text-yellow-300">—</span> {n}
                                </div>
                            ))}
                        </div>
                    ) : null}
                    {html && output !== false && (
                        <div className="pt-1">
                            <div className="inline-block px-3 py-1 rounded-md bg-green-500 text-black font-extrabold text-xs sm:text-sm">
                                Արդյունք
                            </div>
                            <div className="mt-2">
                                <LivePreview html={doc} height={outputHeight} />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="mt-3 border border-yellow-400/25 rounded-2xl bg-zinc-950/40 overflow-hidden">
            <div className="px-4 py-3 border-b border-yellow-400/15 flex items-center justify-between gap-3">
                <div className="text-zinc-100 font-extrabold tracking-wide uppercase">{title}</div>
                <div className="text-zinc-400 text-xs sm:text-sm shrink-0">@outlawcoding</div>
            </div>

            <div className="p-4 sm:p-5">
                <CodeBlock code={code} lang={lang} file={file} />

                {notes?.length ? (
                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] sm:text-xs">
                        {notes.map((n, i) => (
                            <div key={i} className="text-zinc-400">
                                <span className="text-yellow-300">—</span> {n}
                            </div>
                        ))}
                    </div>
                ) : null}

                {output !== undefined && (
                    <div className="mt-4">
                        <div className="inline-block px-3 py-1 rounded-md bg-green-500 text-black font-extrabold text-xs sm:text-sm">
                            Արդյունք
                        </div>
                        <div className="mt-2">
                            <LivePreview html={output === true ? code : output} height={outputHeight} tw={tw} />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

function Tip({ text }) {
    return (
        <div className="mt-4 rounded-xl border border-yellow-400/30 bg-yellow-400/5 p-3 sm:p-4 text-zinc-200 text-sm sm:text-base">
            <span className="mr-2">💡</span>
            <RichText text={text} />
        </div>
    );
}

function TableBlock({ head, rows }) {
    return (
        <div className="mt-3 overflow-x-auto nice-scroll rounded-xl border border-yellow-400/20">
            <table className="w-full text-sm text-zinc-200">
                <thead className="bg-zinc-950/60 text-yellow-300">
                    <tr>
                        {head.map((h, i) => (
                            <th key={i} className="text-left p-3 font-bold border-b border-yellow-400/20">
                                {h}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((r, i) => (
                        <tr key={i} className="border-b border-zinc-800 last:border-0">
                            {r.map((c, j) => (
                                <td key={j} className="p-3 align-top">
                                    <RichText text={c} />
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function Quiz({ questions }) {
    const [picked, setPicked] = useState({});
    const score = questions.filter((q, i) => picked[i] === q.answer).length;
    const done = Object.keys(picked).length === questions.length;
    return (
        <div className="mt-4 space-y-4">
            {questions.map((q, i) => (
                <div key={i} className="rounded-2xl border border-yellow-400/25 bg-zinc-950/40 p-4">
                    <div className="text-zinc-100 font-semibold text-sm sm:text-base">
                        {i + 1}. <RichText text={q.q} />
                    </div>
                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((o, j) => {
                            const chosen = picked[i] === j;
                            const answered = picked[i] !== undefined;
                            const right = j === q.answer;
                            let cls = "border-zinc-700/60 hover:border-yellow-400/50";
                            if (answered && right) cls = "border-green-500 bg-green-500/10";
                            else if (chosen) cls = "border-red-500 bg-red-500/10";
                            return (
                                <button
                                    key={j}
                                    type="button"
                                    disabled={answered}
                                    onClick={() => setPicked((p) => ({ ...p, [i]: j }))}
                                    className={`text-left rounded-xl border px-3 py-2 text-zinc-200 text-sm transition ${cls}`}
                                >
                                    <RichText text={o} />
                                </button>
                            );
                        })}
                    </div>
                    {picked[i] !== undefined && q.why && (
                        <div className="mt-2 text-zinc-400 text-xs sm:text-sm">
                            💡 <RichText text={q.why} />
                        </div>
                    )}
                </div>
            ))}
            {done && (
                <div className="flex flex-wrap items-center gap-3 rounded-xl border border-yellow-400/40 bg-yellow-400/10 p-4 text-yellow-300 font-bold">
                    <span>Արդյունք՝ {score} / {questions.length} {score === questions.length ? "🏆" : "💪"}</span>
                    <button
                        type="button"
                        onClick={() => setPicked({})}
                        className="px-3 py-1 rounded-full bg-yellow-500 hover:bg-yellow-600 text-black text-sm"
                    >
                        Նորից
                    </button>
                </div>
            )}
        </div>
    );
}

/* Մեկ «👉» բաժին՝ վերնագիր, կետեր, օրինակներ, հուշումներ */
export function LessonSection({ section, first }) {
    return (
        <div className={first ? "" : "mt-8"}>
            <div className="flex items-center gap-2 text-yellow-300 font-extrabold text-lg sm:text-xl">
                <span>👉</span>
                <span>{section.heading}</span>
            </div>

            {section.text && (
                <p className="mt-3 text-zinc-300 text-sm sm:text-base leading-relaxed">
                    <RichText text={section.text} />
                </p>
            )}

            {section.bullets && <Bullets items={section.bullets} />}

            {section.table && <TableBlock {...section.table} />}

            {section.examples?.map((ex, i) => (
                <div key={i}>
                    <div className="mt-4 text-zinc-300 text-sm sm:text-base font-semibold">Օրինակ՝</div>
                    <ExampleCard {...ex} />
                </div>
            ))}

            {section.quiz && <Quiz questions={section.quiz} />}

            {section.tip && <Tip text={section.tip} />}
        </div>
    );
}
