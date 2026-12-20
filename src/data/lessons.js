// Դասերի ռեեստր — նոր օր ավելացնելու համար ստեղծիր data/<course>/dayN.js
// և ավելացրու այն ստորև։ Էջերը (DayPage / TopicPage) կստեղծվեն ավտոմատ։
import htmlDay4 from "./html/day4";
import htmlDay5 from "./html/day5";
import htmlDay6 from "./html/day6";
import htmlDay7 from "./html/day7";
import * as css1 from "./css/days08-12";
import * as css2 from "./css/days13-17";
import * as css3 from "./css/days18-21";
import * as css4 from "./css/days22-25";
import * as git1 from "./git/days26-27";
import * as tw1 from "./tailwind/days28-33";
import * as tw2 from "./tailwind/days34-35";
import * as js1 from "./js/days36-45";
import * as js2 from "./js/days46-55";
import * as js3 from "./js/days56-65";
import * as js4 from "./js/days66-75";
import * as r1 from "./react/days76-83";
import * as r2 from "./react/days84-90";

const byDay = (...mods) => mods.flatMap((m) => Object.values(m)).sort((a, b) => a.day - b.day);

const lessons = {
    html: [htmlDay4, htmlDay5, htmlDay6, htmlDay7],
    css: byDay(css1, css2, css3, css4),
    github: byDay(git1),
    tailwind: byDay(tw1, tw2),
    javascript: byDay(js1, js2, js3, js4),
    react: byDay(r1, r2),
};

export function getDay(course, day) {
    return lessons[course]?.find((d) => d.day === day) || null;
}

export function dayTitle(d) {
    return `Օր ${String(d.day).padStart(2, "0")} : ${d.title}`;
}

export default lessons;
