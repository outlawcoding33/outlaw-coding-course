// JavaScript — Օր 56–65
import { run } from "./helpers";

export const day56 = {
    day: 56,
    title: "JavaScript Set",
    topics: [
        {
            title: "Ի՞նչ է Set-ը",
            sections: [
                {
                    heading: "Միայն եզակի արժեքներ",
                    bullets: [
                        "Set-ը հավաքածու է, որտեղ ամեն արժեք կարող է լինել **մեկ անգամ**։",
                        "`add`, `has`, `delete`, `size`, `clear`։",
                    ],
                    examples: [run("Set", `const tags = new Set();
tags.add("js").add("css").add("js");
console.log(tags.size, tags.has("css"));
tags.delete("css");
console.log([...tags]);`, 80)],
                },
            ],
        },
        {
            title: "Կրկնօրինակների հեռացում",
            sections: [
                {
                    heading: "Ամենահայտնի հնարքը",
                    examples: [run("Unique", `const visitors = ["Անի", "Արամ", "Անի", "Գոռ", "Արամ"];
const unique = [...new Set(visitors)];
console.log(unique);`, 70)],
                },
            ],
        },
        {
            title: "Set-ի հետ գործողություններ",
            sections: [
                {
                    heading: "Միավորում, հատում, տարբերություն",
                    examples: [run("Set Ops", `const a = new Set(["HTML", "CSS", "JS"]);
const b = new Set(["JS", "React"]);
const union = new Set([...a, ...b]);
const common = [...a].filter(x => b.has(x));
const onlyA = [...a].filter(x => !b.has(x));
console.log([...union]);
console.log(common, onlyA);
for (const item of a) console.log("•", item);`, 160)],
                },
            ],
        },
    ],
};

export const day57 = {
    day: 57,
    title: "JavaScript Map",
    topics: [
        {
            title: "Ի՞նչ է Map-ը",
            sections: [
                {
                    heading: "key → value՝ ցանկացած տիպի key-ով",
                    bullets: [
                        "`set(key, value)`, `get(key)`, `has`, `delete`, `size`։",
                        "Object-ի key-երը միայն string են, իսկ Map-ինը կարող են լինել թվեր, object-ներ, ֆունկցիաներ։",
                        "Map-ը պահպանում է ավելացման հերթականությունը։",
                    ],
                    examples: [run("Map", `const stock = new Map();
stock.set("apple", 12).set("banana", 5);
stock.set(42, "number key");
console.log(stock.get("apple"), stock.size);
console.log(stock.has("kiwi"));`, 80)],
                },
            ],
        },
        {
            title: "Map-ի վրայով անցում",
            sections: [
                {
                    heading: "for...of և forEach",
                    examples: [run("Iterate Map", `const scores = new Map([["Անի", 95], ["Գոռ", 82], ["Մարի", 88]]);
for (const [name, score] of scores) {
  console.log(\`\${name}: \${score}\`);
}
console.log([...scores.keys()]);`, 120)],
                },
            ],
        },
        {
            title: "Գործնական օրինակ",
            sections: [
                {
                    heading: "Բառերի հաշվիչ",
                    examples: [run("Word Count", `const text = "js css js html js css";
const count = new Map();
for (const word of text.split(" ")) {
  count.set(word, (count.get(word) || 0) + 1);
}
console.log(Object.fromEntries(count));`, 70)],
                    tip: "Object vs Map՝ եթե key-երը նախապես հայտնի են (user.name), օգտագործիր object, իսկ դինամիկ հավաքածուների համար՝ Map։",
                },
            ],
        },
    ],
};

export const day58 = {
    day: 58,
    title: "Ռեկուրսիա (Recursion)",
    topics: [
        {
            title: "Ի՞նչ է ռեկուրսիան",
            sections: [
                {
                    heading: "Ֆունկցիա, որը կանչում է ինքն իրեն",
                    bullets: [
                        "**Base case** — կանգառի պայման (առանց դրա՝ անվերջ ցիկլ)։",
                        "**Recursive case** — կանչում է ինքն իրեն ավելի փոքր խնդրով։",
                    ],
                    examples: [run("Countdown", `function countdown(n) {
  if (n === 0) {
    console.log("🚀 Թռիչք");
    return;
  }
  console.log(n);
  countdown(n - 1);
}
countdown(3);`, 110)],
                },
            ],
        },
        {
            title: "Դասական օրինակներ",
            sections: [
                {
                    heading: "Factorial և Fibonacci",
                    examples: [run("Classics", `const factorial = n => (n <= 1 ? 1 : n * factorial(n - 1));
console.log("5! =", factorial(5));

const fib = n => (n < 2 ? n : fib(n - 1) + fib(n - 2));
console.log(Array.from({ length: 10 }, (_, i) => fib(i)));`, 80)],
                },
            ],
        },
        {
            title: "Ծառանման տվյալներ",
            sections: [
                {
                    heading: "Որտեղ է ռեկուրսիան իսկապես պետք",
                    bullets: ["Թղթապանակներ, մենյուներ, մեկնաբանությունների պատասխաններ. ամեն ինչ, որ ունի «ներդրված» կառուցվածք։"],
                    examples: [run("Tree", `const folder = {
  name: "src",
  children: [
    { name: "App.jsx" },
    { name: "data", children: [{ name: "lessons.js" }, { name: "js", children: [{ name: "days.js" }] }] },
  ],
};
function print(node, depth = 0) {
  console.log("  ".repeat(depth) + (node.children ? "📁 " : "📄 ") + node.name);
  node.children?.forEach(child => print(child, depth + 1));
}
print(folder);`, 160)],
                },
            ],
        },
    ],
};

export const day59 = {
    day: 59,
    title: "JavaScript Prototype",
    topics: [
        {
            title: "Prototype chain",
            intro: "JS-ում ամեն object ունի թաքնված հղում մեկ այլ object-ի՝ իր **prototype**-ին։ Եթե հատկությունը չկա object-ում, JS-ը փնտրում է prototype-ում, հետո նրա prototype-ում և այլն։",
            sections: [
                {
                    heading: "Ինչպես է աշխատում",
                    examples: [run("Chain", `const arr = [1, 2, 3];
console.log(Object.getPrototypeOf(arr) === Array.prototype);
console.log(Object.getPrototypeOf(Array.prototype) === Object.prototype);
console.log(arr.hasOwnProperty("map")); // false. map-ը prototype-ում է`, 90)],
                },
            ],
        },
        {
            title: "Class-ները prototype-ի վրա են",
            sections: [
                {
                    heading: "«Syntactic sugar»",
                    bullets: ["Class-ի մեթոդները իրականում պահվում են `ClassName.prototype`-ում և կիսվում են բոլոր object-ների միջև։"],
                    examples: [run("Prototype", `function Car(model) {
  this.model = model;
}
Car.prototype.drive = function () {
  return this.model + "-ը շարժվում է 🚗";
};
const c = new Car("Niva");
console.log(c.drive());
console.log(typeof class {}); // "function"`, 80)],
                },
            ],
        },
        {
            title: "Object.create",
            sections: [
                {
                    heading: "Prototype-ով object",
                    examples: [run("Object.create", `const animal = {
  speak() { return \`\${this.name}: ...\`; },
};
const cat = Object.create(animal);
cat.name = "Մուրկա";
console.log(cat.speak());
console.log(Object.getPrototypeOf(cat) === animal);`, 70)],
                    tip: "Built-in prototype-ները (Array.prototype և այլն) երբեք մի փոխիր իրական նախագծերում։",
                },
            ],
        },
    ],
};

export const day60 = {
    day: 60,
    title: "DOM Manipulation",
    topics: [
        {
            title: "Ի՞նչ է DOM-ը",
            intro: "DOM-ը (Document Object Model) HTML էջի ծառն է, որը JS-ը կարող է կարդալ և փոխել։",
            sections: [
                {
                    heading: "Element-ների ընտրություն",
                    table: {
                        head: ["Մեթոդ", "Վերադարձնում է"],
                        rows: [
                            ["`document.getElementById(\"id\")`", "Մեկ element"],
                            ["`document.querySelector(\".card\")`", "Առաջին համընկնողը (CSS selector)"],
                            ["`document.querySelectorAll(\"li\")`", "Բոլորը (NodeList)"],
                        ],
                    },
                    examples: [run("Select", `const title = document.querySelector("h2");
title.textContent = "Փոխված է JS-ով ✨";
title.style.color = "goldenrod";
document.querySelectorAll("li").forEach((li, i) => (li.textContent += " #" + (i + 1)));`, 160, `<h2>Վերնագիր</h2>
<ul><li>HTML</li><li>CSS</li><li>JS</li></ul>`)],
                },
            ],
        },
        {
            title: "Բովանդակություն, ոճ, class",
            sections: [
                {
                    heading: "Փոփոխություններ",
                    bullets: [
                        "`textContent` — տեքստ, `innerHTML` — HTML (զգույշ օգտագործողի տվյալներով)։",
                        "`el.style.color = \"red\"` — inline ոճ։",
                        "`classList.add / remove / toggle / contains` — class-ների կառավարում։",
                        "`setAttribute(\"href\", \"...\")` — attribute-ներ։",
                    ],
                    examples: [run("classList", `const box = document.querySelector(".box");
box.classList.add("active");
box.setAttribute("title", "Ես ակտիվ եմ");`, 110, `<style>.box{padding:20px;border:2px solid #ccc}.active{border-color:gold;background:#fef9c3}</style>
<div class="box">Box</div>`)],
                },
            ],
        },
        {
            title: "Element-ների ստեղծում և ջնջում",
            sections: [
                {
                    heading: "createElement, append, remove",
                    examples: [run("Create", `const list = document.querySelector("#list");
["React", "Vue", "Svelte"].forEach(name => {
  const li = document.createElement("li");
  li.textContent = name;
  list.append(li);
});
list.firstElementChild.remove();`, 130, `<ul id="list"><li>Ջնջվելու եմ</li></ul>`)],
                },
            ],
        },
    ],
    assignment: {
        title: "Դինամիկ Ցուցակ",
        steps: [
            "Ունենալով զանգված ապրանքներով, JS-ով ստեղծիր `<li>` ամեն մեկի համար։",
            "Թանկ ապրանքներին (> 5000) ավելացրու `.expensive` class։",
            "Վերնագրում ցույց տուր ապրանքների քանակը։",
        ],
    },
};

export const day61 = {
    day: 61,
    title: "try...catch...finally",
    topics: [
        {
            title: "Սխալների բռնում",
            sections: [
                {
                    heading: "Կառուցվածք",
                    bullets: [
                        "`try` — կոդ, որը կարող է սխալ տալ։",
                        "`catch (error)` — կատարվում է, եթե սխալ եղավ։",
                        "`finally` — կատարվում է միշտ։",
                    ],
                    examples: [run("Try/Catch", `try {
  const data = JSON.parse("{ սխալ json }");
} catch (error) {
  console.error("Չհաջողվեց կարդալ:", error.name);
} finally {
  console.log("Ստուգումն ավարտվեց");
}
console.log("Ծրագիրը շարունակում է աշխատել ✅");`, 110)],
                },
            ],
        },
        {
            title: "throw",
            sections: [
                {
                    heading: "Սեփական սխալներ",
                    examples: [run("Throw", `function withdraw(balance, amount) {
  if (amount > balance) {
    throw new Error("Բավարար գումար չկա");
  }
  return balance - amount;
}
try {
  console.log(withdraw(5000, 2000));
  console.log(withdraw(5000, 9000));
} catch (e) {
  console.warn(e.message);
}`, 90)],
                },
            ],
        },
        {
            title: "Սխալների տեսակներ",
            sections: [
                {
                    heading: "Ամենատարածվածները",
                    table: {
                        head: ["Տեսակ", "Երբ"],
                        rows: [
                            ["`ReferenceError`", "Չհայտարարված փոփոխական"],
                            ["`TypeError`", "Սխալ տիպով գործողություն (`undefined.name`)"],
                            ["`SyntaxError`", "Սխալ գրված կոդ"],
                            ["`RangeError`", "Թույլատրելիից դուրս արժեք"],
                        ],
                    },
                    examples: [run("Error Types", `try { notDefined; } catch (e) { console.log(e.name); }
try { null.x; } catch (e) { console.log(e.name); }
try { new Array(-1); } catch (e) { console.log(e.name); }`, 100)],
                },
            ],
        },
    ],
};

export const day62 = {
    day: 62,
    title: "JavaScript Modules",
    topics: [
        {
            title: "Ինչու մոդուլներ",
            sections: [
                {
                    heading: "Կոդի բաժանում ֆայլերի",
                    bullets: [
                        "Ամեն ֆայլ = առանձին մոդուլ՝ իր scope-ով։",
                        "`export`-ով տալիս ենք, `import`-ով վերցնում։",
                        "HTML-ում՝ `<script type=\"module\" src=\"main.js\"></script>`։",
                        "Outlaw Coding կայքի բոլոր ֆայլերը մոդուլներ են։",
                    ],
                },
            ],
        },
        {
            title: "Named export",
            sections: [
                {
                    heading: "Մի քանի բան մեկ ֆայլից",
                    examples: [
                        {
                            title: "math.js",
                            file: "math.js",
                            lang: "js",
                            code: `export const PI = 3.14;
export function add(a, b) {
  return a + b;
}`,
                        },
                        {
                            title: "main.js",
                            file: "main.js",
                            lang: "js",
                            code: `import { PI, add } from "./math.js";
import { add as sum } from "./math.js"; // վերանվանում
import * as MathUtils from "./math.js";

console.log(add(2, PI), MathUtils.PI);`,
                        },
                    ],
                },
            ],
        },
        {
            title: "Default export",
            sections: [
                {
                    heading: "Մեկ հիմնական բան",
                    bullets: ["Ֆայլում կարող է լինել միայն մեկ `export default`։", "Import-ի ժամանակ անունը կարող ես ինքդ ընտրել, `{}` պետք չեն։", "React կոմպոնենտները սովորաբար default export են։"],
                    examples: [
                        {
                            title: "Default",
                            file: "Header.jsx",
                            lang: "js",
                            code: `export default function Header() {
  return "⚡ Outlaw Coding";
}

// App.jsx
import Header from "./Header.jsx";`,
                        },
                    ],
                },
            ],
        },
    ],
};

export const day63 = {
    day: 63,
    title: "Default Parameters",
    topics: [
        {
            title: "Լռելյայն արժեքներ",
            sections: [
                {
                    heading: "param = value",
                    bullets: ["Եթե արգումենտը չի փոխանցվել (կամ `undefined` է), օգտագործվում է default-ը։", "`null`-ի դեպքում default-ը չի աշխատում։"],
                    examples: [run("Default", `function greet(name = "ընկեր", emoji = "👋") {
  return \`Բարև, \${name} \${emoji}\`;
}
console.log(greet());
console.log(greet("Անի"));
console.log(greet("Գոռ", "🔥"));
console.log(greet(undefined, "😎"));`, 120)],
                },
            ],
        },
        {
            title: "Արտահայտություններ որպես default",
            sections: [
                {
                    heading: "Նախորդ պարամետրերից",
                    examples: [run("Expressions", `function createRect(width = 10, height = width) {
  return { width, height, area: width * height };
}
console.log(createRect());
console.log(createRect(5));
console.log(createRect(4, 8));`, 100)],
                },
            ],
        },
        {
            title: "Default + destructuring",
            sections: [
                {
                    heading: "Կարգավորումների object",
                    examples: [run("Options", `function createButton({ text = "Սեղմել", color = "gold", size = "md" } = {}) {
  return \`[\${size}] \${text} (\${color})\`;
}
console.log(createButton());
console.log(createButton({ text: "Ուղարկել", size: "lg" }));`, 80)],
                    tip: "Այս ձևը շատ ես տեսնելու React-ում՝ props-ների համար։",
                },
            ],
        },
    ],
};

export const day64 = {
    day: 64,
    title: "Template Literals",
    topics: [
        {
            title: "Ինտերպոլացիա",
            sections: [
                {
                    heading: "${ } backtick-երի մեջ",
                    examples: [run("Interpolation", `const item = "Սուրճ", price = 800, qty = 3;
console.log("Հին ձև: " + qty + " " + item + " = " + price * qty + "֏");
console.log(\`Նոր ձև: \${qty} \${item} = \${price * qty}֏\`);
console.log(\`Կարգավիճակ: \${qty > 2 ? "մեծածախ" : "մանրածախ"}\`);`, 90)],
                },
            ],
        },
        {
            title: "Բազմատող string-եր",
            sections: [
                {
                    heading: "HTML-ի կաղապարներ",
                    examples: [run("HTML Template", `const course = { title: "JavaScript", days: 40, level: "Միջին" };
const card = \`
  <div style="border:2px solid gold;padding:12px;border-radius:12px">
    <h3>\${course.title}</h3>
    <p>\${course.days} օր · \${course.level}</p>
  </div>\`;
document.querySelector("#app").innerHTML = card;`, 140, `<div id="app"></div>`)],
                },
            ],
        },
        {
            title: "Tagged templates",
            sections: [
                {
                    heading: "Հատուկ մշակում",
                    bullets: ["Ֆունկցիան կարող է ստանալ template-ի մասերը և արժեքները առանձին։ Օգտագործվում է գրադարաններում (օր՝ styled-components)։"],
                    examples: [run("Tagged", `function highlight(strings, ...values) {
  return strings.reduce((out, str, i) => out + str + (values[i] !== undefined ? \`[\${values[i]}]\` : ""), "");
}
const name = "Անի", score = 95;
console.log(highlight\`\${name}-ը ստացավ \${score} միավոր\`);`, 70)],
                },
            ],
        },
    ],
};

export const day65 = {
    day: 65,
    title: "Rest և Spread Օպերատորներ",
    topics: [
        {
            title: "Spread (...) զանգվածներով",
            sections: [
                {
                    heading: "«Բացել» զանգվածը",
                    examples: [run("Spread Arrays", `const front = ["HTML", "CSS"];
const back = ["Node", "SQL"];
const all = [...front, "JS", ...back];
console.log(all);

const copy = [...front];
copy.push("Tailwind");
console.log(front, copy);
console.log(Math.max(...[4, 9, 2]));`, 100)],
                },
            ],
        },
        {
            title: "Spread object-ներով",
            sections: [
                {
                    heading: "Պատճենում և միավորում",
                    bullets: ["`{ ...obj }` — մակերեսային պատճեն։", "Հետագա հատկությունները վերագրում են նախորդներին։", "React-ում state-ը թարմացնում ենք հենց այսպես։"],
                    examples: [run("Spread Objects", `const user = { name: "Արամ", age: 20, city: "Երևան" };
const updated = { ...user, age: 21 };
console.log(user.age, updated.age);

const defaults = { theme: "dark", lang: "hy" };
const settings = { ...defaults, lang: "en" };
console.log(settings);`, 90)],
                },
            ],
        },
        {
            title: "Rest պարամետրեր",
            sections: [
                {
                    heading: "«Հավաքել» մնացածը",
                    bullets: ["Ֆունկցիայի պարամետրերում `...args`-ը հավաքում է բոլոր արգումենտները զանգվածի մեջ։", "Rest-ը միշտ վերջինն է։"],
                    examples: [run("Rest", `function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2), sum(5, 10, 15, 20));

function team(leader, ...members) {
  console.log("Ղեկավար:", leader, "| Անդամներ:", members);
}
team("Անի", "Գոռ", "Մարի");`, 90)],
                },
            ],
        },
    ],
};
