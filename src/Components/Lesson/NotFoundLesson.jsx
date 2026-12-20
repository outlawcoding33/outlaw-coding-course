import { LessonShell } from "./LessonUI";

export default function NotFoundLesson() {
    return (
        <LessonShell title="Դասը շուտով 🚧">
            <p className="text-zinc-300 text-center text-sm sm:text-base">
                Այս դասը դեռ պատրաստման փուլում է։ Վերադարձիր մի փոքր ուշ։
            </p>
        </LessonShell>
    );
}
