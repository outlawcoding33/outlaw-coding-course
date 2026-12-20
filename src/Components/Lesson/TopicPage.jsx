import { useNavigate, useParams } from "react-router-dom";
import { LessonShell, LessonSection, RichText } from "./LessonUI";
import { getDay } from "../../data/lessons";
import NotFoundLesson from "./NotFoundLesson";

export default function TopicPage() {
    const { course, day, topic } = useParams();
    const navigate = useNavigate();
    const data = getDay(course, Number(day));
    const index = Number(topic) - 1;
    const t = data?.topics[index];

    if (!t) return <NotFoundLesson />;

    const hasPrev = index > 0;
    const hasNext = index < data.topics.length - 1;
    const go = (n) => navigate(`/courses/${course}/day/${day}/topic/${n}`, { replace: true });

    return (
        <LessonShell title={`Թեմա ${index + 1} — ${t.title}`}>
            {t.intro && (
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-6">
                    <RichText text={t.intro} />
                </p>
            )}

            {t.sections.map((s, i) => (
                <LessonSection key={i} section={s} first={i === 0} />
            ))}

            {/* Prev / Next */}
            <div className="mt-8 flex flex-wrap justify-between gap-3">
                {hasPrev ? (
                    <button
                        type="button"
                        onClick={() => go(index)}
                        className="px-4 py-2 rounded-full bg-zinc-900/70 border border-yellow-400/40 text-yellow-300 hover:shadow-yellow-400/20 transition text-sm"
                    >
                        ← Թեմա {index}
                    </button>
                ) : (
                    <span />
                )}
                {hasNext && (
                    <button
                        type="button"
                        onClick={() => go(index + 2)}
                        className="px-4 py-2 rounded-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold transition text-sm"
                    >
                        Թեմա {index + 2} →
                    </button>
                )}
            </div>
        </LessonShell>
    );
}
