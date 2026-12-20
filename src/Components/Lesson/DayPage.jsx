import { useNavigate, useParams } from "react-router-dom";
import { LessonShell, LivePreview, RichText } from "./LessonUI";
import { getDay, dayTitle } from "../../data/lessons";
import NotFoundLesson from "./NotFoundLesson";

export default function DayPage() {
    const { course, day } = useParams();
    const navigate = useNavigate();
    const data = getDay(course, Number(day));

    if (!data) return <NotFoundLesson />;

    const { assignment } = data;

    return (
        <LessonShell title={dayTitle(data)}>
            {/* Topics as buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {data.topics.map((t, i) => (
                    <button
                        key={i}
                        type="button"
                        onClick={() => navigate(`/courses/${course}/day/${day}/topic/${i + 1}`)}
                        className="text-left bg-zinc-900/80 border border-yellow-400/30
                p-4 sm:p-6 rounded-2xl text-yellow-300 text-sm sm:text-lg font-semibold
                hover:scale-[1.02] hover:shadow-yellow-400/30 transition-all duration-300"
                    >
                        Թեմա {i + 1} — {t.title}
                    </button>
                ))}
            </div>

            {assignment && (
                <>
                    {/* Assignment line */}
                    <div className="mt-6 text-zinc-200 text-sm sm:text-base font-semibold flex items-center gap-2">
                        <span className="text-zinc-300">▶</span>
                        <span>Առաջադրանք — {assignment.title}</span>
                    </div>

                    <div className="mt-4 text-zinc-200 text-sm sm:text-base font-semibold">
                        Ահա քո Օր-{data.day} առաջադրանքը։
                    </div>

                    {assignment.steps && (
                        <ul className="mt-3 space-y-2 text-zinc-200 text-sm sm:text-base">
                            {assignment.steps.map((s, i) => (
                                <li key={i} className="flex gap-2">
                                    <span className="text-yellow-400">{i + 1}.</span>
                                    <span>
                                        <RichText text={s} />
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}

                    {/* Pills */}
                    <div className="mt-4 flex flex-wrap gap-2">
                        <span className="px-3 py-1 rounded-md bg-pink-600 text-white text-xs sm:text-sm font-bold">
                            Առաջադրանք — Օր {data.day}
                        </span>
                        <span className="px-3 py-1 rounded-md bg-green-500 text-black text-xs sm:text-sm font-extrabold">
                            @outlawcoding
                        </span>
                    </div>

                    {/* Preview */}
                    {assignment.preview && (
                        <div className="mt-4 bg-black/40 p-3 sm:p-4 rounded-2xl">
                            <LivePreview html={assignment.preview} height={assignment.previewHeight || 420} tw={assignment.tw} />
                        </div>
                    )}
                </>
            )}
        </LessonShell>
    );
}
