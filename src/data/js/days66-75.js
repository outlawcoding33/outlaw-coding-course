// JavaScript — Օր 66–75
import { run } from "./helpers";

export const day66 = {
    day: 66,
    title: "Destructuring Assignment",
    topics: [
        {
            title: "Զանգվածների destructuring",
            sections: [
                {
                    heading: "Արժեքները՝ փոփոխականների մեջ",
                    examples: [run("Array Destructuring", `const colors = ["red", "gold", "teal", "pink"];
const [first, second, ...rest] = colors;
console.log(first, second, rest);

const [, , third] = colors; // բաց թողնել
console.log(third);

let a = 1, b = 2;
[a, b] = [b, a]; // տեղերով փոխել
console.log(a, b);`, 100)],
                    tip: "React-ի `const [count, setCount] = useState(0)`-ը հենց զանգվածի destructuring է։",
                },
            ],
        },
        {
            title: "Object-ների destructuring",
            sections: [
                {
                    heading: "Ըստ անունների",
                    examples: [run("Object Destructuring", `const user = { name: "Անի", age: 20, address: { city: "Գյումրի" } };
const { name, age, country = "Հայաստան" } = user;
console.log(name, age, country);

const { name: userName } = user;          // վերանվանում
const { address: { city } } = user;       // ներդրված
console.log(userName, city);`, 80)],
                },
            ],
        },
        {
            title: "Ֆունկցիայի պարամետրերում",
            sections: [
                {
                    heading: "Props-ների ոճը",
                    examples: [run("Params", `function Card({ title, price, sale = false }) {
  return \`\${title}: \${price}֏ \${sale ? "🔥 զեղչ" : ""}\`;
}
console.log(Card({ title: "Ականջակալ", price: 15000, sale: true }));

const users = [{ id: 1, name: "Գոռ" }, { id: 2, name: "Մարի" }];
users.forEach(({ id, name }) => console.log(id, name));`, 100)],
                },
            ],
        },
    ],
};

export const day67 = {
    day: 67,
    title: "setTimeout()",
    topics: [
        {
            title: "Գործողություն ուշացումով",
            sections: [
                {
                    heading: "setTimeout(fn, ms)",
                    bullets: ["Կատարում է ֆունկցիան նշված միլիվայրկյաններից հետո (1000 մվ = 1 վ)։", "Կոդը չի «կանգնում» սպասելու համար։"],
                    examples: [run("Timeout", `console.log("Պատվերն ընդունված է");
setTimeout(() => {
  console.log("☕ Սուրճը պատրաստ է (2 վ հետո)");
}, 2000);
console.log("Սպասեք...");`, 100)],
                },
            ],
        },
        {
            title: "clearTimeout",
            sections: [
                {
                    heading: "Չեղարկում",
                    examples: [run("Cancel", `const id = setTimeout(() => console.log("Սա չի երևա"), 1000);
clearTimeout(id);
console.log("Timer-ը չեղարկվեց ❌");`, 70)],
                },
            ],
        },
        {
            title: "Գործնական օգտագործում",
            sections: [
                {
                    heading: "Ծանուցում, որն անհետանում է",
                    examples: [run("Toast", `const toast = document.querySelector("#toast");
document.querySelector("button").addEventListener("click", () => {
  toast.style.opacity = 1;
  setTimeout(() => (toast.style.opacity = 0), 2000);
});`, 130, `<button>Պահպանել</button>
<div id="toast" style="opacity:0;transition:.4s;margin-top:12px;padding:10px;background:#16a34a;color:white;border-radius:8px">✅ Պահպանված է</div>`)],
                    tip: "Սեղմիր «Պահպանել» կոճակը «Արդյունք»-ի մեջ։",
                },
            ],
        },
    ],
};

export const day68 = {
    day: 68,
    title: "Callback Ֆունկցիաներ",
    topics: [
        {
            title: "Ի՞նչ է callback-ը",
            sections: [
                {
                    heading: "Ֆունկցիա որպես արգումենտ",
                    bullets: ["Callback-ը ֆունկցիա է, որը փոխանցում ենք մեկ այլ ֆունկցիայի, որ այն կանչի «հետո»։", "Արդեն օգտագործել ես՝ `map`, `forEach`, `setTimeout`, `addEventListener`։"],
                    examples: [run("Callback", `function processUser(name, callback) {
  const user = { name, id: Date.now() % 1000 };
  callback(user);
}
processUser("Անի", user => console.log("Ստեղծվեց:", user));
processUser("Գոռ", user => console.log("Բարև,", user.name));`, 80)],
                },
            ],
        },
        {
            title: "Asynchronous callback",
            sections: [
                {
                    heading: "Տվյալների «բեռնում»",
                    examples: [run("Async Callback", `function loadCourses(callback) {
  console.log("Բեռնում...");
  setTimeout(() => {
    callback(["HTML", "CSS", "JS"]);
  }, 1000);
}
loadCourses(courses => console.log("Ստացվեց:", courses));`, 80)],
                },
            ],
        },
        {
            title: "Callback hell",
            sections: [
                {
                    heading: "Խնդիրը",
                    bullets: ["Երբ մի async գործողությունը կախված է նախորդից, callback-ները խորանում են «բուրգի» ձևով։", "Այս խնդիրը լուծում են **Promise**-ները (Օր 69) և **async/await**-ը (Օր 70)։"],
                    examples: [
                        {
                            title: "Pyramid of Doom",
                            file: "bad.js",
                            lang: "js",
                            code: `getUser(1, user => {
  getOrders(user.id, orders => {
    getDetails(orders[0], details => {
      getShipping(details, shipping => {
        console.log(shipping); // 😵
      });
    });
  });
});`,
                        },
                    ],
                },
            ],
        },
    ],
};

export const day69 = {
    day: 69,
    title: "Promise և Promise Chaining",
    topics: [
        {
            title: "Ի՞նչ է Promise-ը",
            intro: "Promise-ը «խոստում» է, որ ապագայում կլինի արդյունք կամ սխալ։",
            sections: [
                {
                    heading: "3 վիճակ",
                    bullets: ["**pending** — սպասում է", "**fulfilled** — հաջողվեց (`resolve`)", "**rejected** — ձախողվեց (`reject`)"],
                    examples: [run("Promise", `const order = new Promise((resolve, reject) => {
  setTimeout(() => {
    const ok = Math.random() > 0.3;
    ok ? resolve("🍕 Պիցցան առաքված է") : reject(new Error("Առաքիչը ուշանում է"));
  }, 1000);
});

order
  .then(msg => console.log(msg))
  .catch(err => console.error(err.message))
  .finally(() => console.log("Պատվերի կարգավիճակը թարմացված է"));`, 90)],
                },
            ],
        },
        {
            title: "Chaining",
            sections: [
                {
                    heading: ".then().then()",
                    bullets: ["Ամեն `.then` վերադարձնում է նոր Promise, ուստի կարելի է շղթայել։", "Մեկ `.catch` վերջում բռնում է ցանկացած քայլի սխալը։"],
                    examples: [run("Chaining", `const wait = (ms, value) => new Promise(r => setTimeout(() => r(value), ms));

wait(500, 2)
  .then(n => { console.log("Քայլ 1:", n); return n * 10; })
  .then(n => { console.log("Քայլ 2:", n); return wait(500, n + 5); })
  .then(n => console.log("Արդյունք:", n));`, 110)],
                },
            ],
        },
        {
            title: "Promise.all և fetch",
            sections: [
                {
                    heading: "Զուգահեռ գործողություններ",
                    bullets: ["`Promise.all([...])` — սպասում է բոլորին։", "`Promise.race` — առաջինին։", "`fetch(url)`-ը վերադարձնում է Promise սերվերի պատասխանով։"],
                    examples: [run("Promise.all", `const wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));
Promise.all([wait(800, "Users"), wait(500, "Posts"), wait(300, "Likes")])
  .then(results => console.log("Բոլորը պատրաստ են:", results));`, 80)],
                },
            ],
        },
    ],
};

export const day70 = {
    day: 70,
    title: "async / await",
    topics: [
        {
            title: "Գրելաձևը",
            intro: "async/await-ը Promise-ների հետ աշխատելու ամենահարմար ձևն է. asynchronous կոդը կարդացվում է որպես սովորական։",
            sections: [
                {
                    heading: "async և await",
                    bullets: ["`async` ֆունկցիան միշտ վերադարձնում է Promise։", "`await`-ը «սպասում է» Promise-ին՝ միայն async ֆունկցիայի ներսում։"],
                    examples: [run("Async/Await", `const wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));

async function loadProfile() {
  console.log("Բեռնում...");
  const user = await wait(600, { name: "Անի" });
  const posts = await wait(600, ["Post 1", "Post 2"]);
  console.log(user.name, "ունի", posts.length, "գրառում");
}
loadProfile();`, 90)],
                },
            ],
        },
        {
            title: "Սխալներ try/catch-ով",
            sections: [
                {
                    heading: "Error handling",
                    examples: [run("Try/Await", `const failing = () => new Promise((_, reject) => setTimeout(() => reject(new Error("Սերվերը չի պատասխանում")), 500));

async function main() {
  try {
    await failing();
  } catch (e) {
    console.error("⚠️", e.message);
  } finally {
    console.log("Loader-ը թաքցված է");
  }
}
main();`, 80)],
                },
            ],
        },
        {
            title: "fetch async/await-ով",
            sections: [
                {
                    heading: "Տվյալներ API-ից",
                    examples: [
                        {
                            title: "Fetch API",
                            file: "api.js",
                            lang: "js",
                            code: `async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const users = await res.json();
    users.forEach(u => console.log(u.name));
  } catch (err) {
    console.error(err.message);
  }
}
getUsers();`,
                        },
                    ],
                    tip: "Զուգահեռ բեռնման համար՝ `const [a, b] = await Promise.all([fetchA(), fetchB()])`։",
                },
            ],
        },
    ],
    assignment: {
        title: "Եղանակի / Օգտատերերի Ցուցակ",
        steps: [
            "`fetch`-ով բեռնիր jsonplaceholder.typicode.com/users։",
            "Ցույց տուր «Բեռնում...» սպասելու ընթացքում։",
            "Արդյունքը նկարիր էջում քարտերով, իսկ սխալի դեպքում՝ հաղորդագրություն։",
        ],
    },
};

export const day71 = {
    day: 71,
    title: "setInterval()",
    topics: [
        {
            title: "Կրկնվող գործողություն",
            sections: [
                {
                    heading: "setInterval(fn, ms)",
                    bullets: ["Կանչում է ֆունկցիան ամեն `ms` միլիվայրկյանը մեկ, մինչև չկանգնեցնես `clearInterval`-ով։"],
                    examples: [run("Interval", `let n = 3;
const id = setInterval(() => {
  console.log(n);
  n--;
  if (n === 0) {
    clearInterval(id);
    console.log("🚀");
  }
}, 700);`, 110)],
                },
            ],
        },
        {
            title: "Ժամացույց",
            sections: [
                {
                    heading: "Կենդանի ժամ էջում",
                    examples: [run("Clock", `const clock = document.querySelector("#clock");
function tick() {
  clock.textContent = new Date().toLocaleTimeString("hy-AM");
}
tick();
setInterval(tick, 1000);`, 100, `<div id="clock" style="font:700 40px monospace;color:#ca8a04;text-align:center"></div>`)],
                },
            ],
        },
        {
            title: "Վայրկյանաչափ (Stopwatch)",
            sections: [
                {
                    heading: "Start / Stop",
                    examples: [run("Stopwatch", `let seconds = 0, id = null;
const out = document.querySelector("#t");
document.querySelector("#start").onclick = () => {
  if (id) return;
  id = setInterval(() => (out.textContent = ++seconds + " վ"), 1000);
};
document.querySelector("#stop").onclick = () => {
  clearInterval(id);
  id = null;
};`, 110, `<div id="t" style="font:700 32px monospace">0 վ</div>
<button id="start">Start</button> <button id="stop">Stop</button>`)],
                    tip: "Միշտ մաքրիր interval-ը, երբ այն այլևս պետք չէ, թե չէ այն կշարունակի աշխատել հետին պլանում։",
                },
            ],
        },
    ],
};

export const day72 = {
    day: 72,
    title: "Closures",
    topics: [
        {
            title: "Ի՞նչ է closure-ը",
            intro: "Closure-ը ֆունկցիա է, որը «հիշում է» իր ստեղծման միջավայրի փոփոխականները, նույնիսկ երբ արտաքին ֆունկցիան արդեն ավարտվել է։",
            sections: [
                {
                    heading: "Հաշվիչ",
                    examples: [run("Counter", `function createCounter() {
  let count = 0; // «գաղտնի» փոփոխական
  return function () {
    count++;
    return count;
  };
}
const counter = createCounter();
console.log(counter(), counter(), counter());

const other = createCounter();
console.log(other()); // առանձին հիշողություն`, 80)],
                },
            ],
        },
        {
            title: "Function factory",
            sections: [
                {
                    heading: "Ֆունկցիաներ, որոնք ստեղծում են ֆունկցիաներ",
                    examples: [run("Factory", `const multiplier = factor => n => n * factor;
const double = multiplier(2);
const triple = multiplier(3);
console.log(double(5), triple(5));

const greeter = greeting => name => \`\${greeting}, \${name}!\`;
console.log(greeter("Բարև")("Անի"));`, 80)],
                },
            ],
        },
        {
            title: "Private տվյալներ",
            sections: [
                {
                    heading: "Encapsulation closure-ով",
                    examples: [run("Wallet", `function createWallet(initial) {
  let balance = initial;
  return {
    add(x) { balance += x; },
    spend(x) { if (x <= balance) balance -= x; else console.warn("Չի բավարարում"); },
    get balance() { return balance; },
  };
}
const w = createWallet(1000);
w.add(500);
w.spend(2000);
console.log(w.balance); // balance-ին ուղիղ մուտք չկա, միայն մեթոդներով`, 90)],
                    tip: "React-ի hook-երը (useState, useEffect) աշխատում են հենց closure-ների շնորհիվ։",
                },
            ],
        },
    ],
};

export const day73 = {
    day: 73,
    title: "Regex և Debugging",
    topics: [
        {
            title: "Regular Expressions",
            sections: [
                {
                    heading: "Տեքստի ձևանմուշներ",
                    table: {
                        head: ["Նշան", "Իմաստ"],
                        rows: [
                            ["`\\d`", "Թվանշան"],
                            ["`\\w`", "Տառ, թիվ կամ _"],
                            ["`\\s`", "Բացատ"],
                            ["`.`", "Ցանկացած նշան"],
                            ["`+ * ?`", "1+, 0+, 0 կամ 1 անգամ"],
                            ["`^ $`", "Սկիզբ, վերջ"],
                            ["`[a-z]`", "Միջակայք"],
                            ["`g i`", "Flag-եր՝ global, case-insensitive"],
                        ],
                    },
                    examples: [run("Regex", `const emailRe = /^[\\w.-]+@[\\w-]+\\.[a-z]{2,}$/i;
console.log(emailRe.test("aram@mail.am"));
console.log(emailRe.test("aram@mail"));

const text = "Զանգիր 091-123-456 կամ 077-654-321";
console.log(text.match(/\\d{3}-\\d{3}-\\d{3}/g));
console.log("a1b2c3".replace(/\\d/g, "#"));`, 110)],
                },
            ],
        },
        {
            title: "Debugging-ի գործիքներ",
            sections: [
                {
                    heading: "Ինչպես գտնել սխալը",
                    bullets: [
                        "Կարդա սխալի հաղորդագրությունը. այն ասում է ֆայլը և տողը։",
                        "`console.log` կարևոր կետերում, `console.table` զանգվածների համար։",
                        "`debugger;` — կանգնեցնում է կոդը DevTools-ում։",
                        "DevTools → **Sources** → կետ դիր տողի համարի վրա (breakpoint) և քայլ առ քայլ առաջ գնա։",
                    ],
                },
            ],
        },
        {
            title: "Տիպիկ սխալներ",
            sections: [
                {
                    heading: "Ամենաշատ հանդիպողները",
                    table: {
                        head: ["Սխալ", "Պատճառ"],
                        rows: [
                            ["`Cannot read properties of undefined`", "Մուտք undefined-ի հատկությանը։ Օգտագործիր `?.`"],
                            ["`x is not defined`", "Տառասխալ կամ scope-ից դուրս"],
                            ["`x is not a function`", "Կանչում ես ոչ ֆունկցիա"],
                            ["`Unexpected token`", "Բաց թողնված փակագիծ կամ ստորակետ"],
                            ["`\"5\" + 1 = \"51\"`", "Input-ի արժեքը string է"],
                        ],
                    },
                },
            ],
        },
    ],
};

export const day74 = {
    day: 74,
    title: "Օբյեկտային Ծրագրավորում (OOP)",
    topics: [
        {
            title: "OOP-ի 4 սյուները",
            sections: [
                {
                    heading: "Հիմնական սկզբունքներ",
                    bullets: [
                        "**Encapsulation** — տվյալները թաքցնել և տալ միայն մեթոդներով (`#private`)։",
                        "**Abstraction** — ցույց տալ միայն անհրաժեշտը, բարդությունը թաքցնել։",
                        "**Inheritance** — նոր class-ը ժառանգում է գոյություն ունեցողից (`extends`)։",
                        "**Polymorphism** — նույն մեթոդը տարբեր class-ներում աշխատում է տարբեր ձևով։",
                    ],
                },
            ],
        },
        {
            title: "Polymorphism օրինակ",
            sections: [
                {
                    heading: "Նույն մեթոդ, տարբեր վարք",
                    examples: [run("Shapes", `class Shape {
  area() { return 0; }
  describe() { return \`\${this.constructor.name}: \${this.area().toFixed(1)}\`; }
}
class Circle extends Shape {
  constructor(r) { super(); this.r = r; }
  area() { return Math.PI * this.r ** 2; }
}
class Rect extends Shape {
  constructor(w, h) { super(); this.w = w; this.h = h; }
  area() { return this.w * this.h; }
}
[new Circle(2), new Rect(3, 4)].forEach(s => console.log(s.describe()));`, 80)],
                },
            ],
        },
        {
            title: "Մինի նախագիծ՝ խանութ",
            sections: [
                {
                    heading: "Class-ներ միասին",
                    examples: [run("Shop", `class Product {
  constructor(name, price) { this.name = name; this.price = price; }
}
class Cart {
  #items = [];
  add(product, qty = 1) { this.#items.push({ product, qty }); return this; }
  get total() { return this.#items.reduce((s, i) => s + i.product.price * i.qty, 0); }
  print() {
    this.#items.forEach(({ product, qty }) => console.log(\`\${product.name} × \${qty}\`));
    console.log("Ընդամենը:", this.total + "֏");
  }
}
new Cart().add(new Product("Մկնիկ", 6000), 2).add(new Product("Ստեղնաշար", 15000)).print();`, 100)],
                },
            ],
        },
    ],
    assignment: {
        title: "Կենդանաբանական Այգի",
        steps: [
            "`Animal` բազային class՝ name, `speak()`։",
            "3 ժառանգ (Dog, Cat, Bird)՝ իրենց `speak()`-ով։",
            "Ստեղծիր զանգված և ամեն կենդանու համար կանչիր `speak()`։",
        ],
    },
};

export const day75 = {
    day: 75,
    title: "JavaScript Events",
    topics: [
        {
            title: "addEventListener",
            sections: [
                {
                    heading: "Իրադարձություններ",
                    table: {
                        head: ["Event", "Երբ"],
                        rows: [
                            ["`click`", "Սեղմում"],
                            ["`input` / `change`", "Դաշտի փոփոխություն"],
                            ["`submit`", "Ձևի ուղարկում"],
                            ["`keydown`", "Ստեղնի սեղմում"],
                            ["`mouseenter` / `mouseleave`", "Մկնիկը մտնում / դուրս է գալիս"],
                            ["`DOMContentLoaded`", "HTML-ը բեռնված է"],
                        ],
                    },
                    examples: [run("Click Counter", `let count = 0;
const btn = document.querySelector("button");
btn.addEventListener("click", () => {
  count++;
  btn.textContent = \`Սեղմել ես \${count} անգամ\`;
});`, 80, `<button style="padding:10px 18px;border-radius:999px;border:0;background:gold;font-weight:bold">Սեղմիր ինձ</button>`)],
                },
            ],
        },
        {
            title: "Event object",
            sections: [
                {
                    heading: "event, target, preventDefault",
                    bullets: ["`e.target` — element-ը, որի վրա եղավ իրադարձությունը։", "`e.preventDefault()` — կանգնեցնում է լռելյայն վարքը (օր՝ ձևի էջի թարմացումը)։", "`e.key` — սեղմված ստեղնը։"],
                    examples: [run("Live Input", `const input = document.querySelector("input");
const out = document.querySelector("#out");
input.addEventListener("input", e => {
  out.textContent = e.target.value.toUpperCase() || "...";
});
document.querySelector("form").addEventListener("submit", e => {
  e.preventDefault();
  out.textContent = "✅ Ուղարկված է: " + input.value;
});`, 120, `<form><input placeholder="Գրիր ինչ-որ բան" style="padding:8px"> <button>OK</button></form>
<p id="out" style="font-weight:bold">...</p>`)],
                },
            ],
        },
        {
            title: "Event delegation",
            sections: [
                {
                    heading: "Մեկ listener՝ բոլոր երեխաների համար",
                    bullets: ["Իրադարձությունները «բարձրանում» են ծնողներին (bubbling)։", "Մեկ listener ծնողի վրա + `e.target.closest()`. աշխատում է նաև նոր ավելացված element-ների համար։"],
                    examples: [run("Todo App", `const list = document.querySelector("#list");
const input = document.querySelector("#new");
document.querySelector("#add").addEventListener("click", () => {
  if (!input.value.trim()) return;
  const li = document.createElement("li");
  li.innerHTML = \`<span></span> <button class="del">✕</button>\`;
  li.querySelector("span").textContent = input.value;
  list.append(li);
  input.value = "";
});
list.addEventListener("click", e => {
  if (e.target.matches(".del")) e.target.closest("li").remove();
  else if (e.target.tagName === "SPAN") e.target.style.textDecoration = "line-through";
});`, 200, `<input id="new" placeholder="Նոր գործ"> <button id="add">Ավելացնել</button>
<ul id="list"><li><span>Սովորել Events</span> <button class="del">✕</button></li></ul>`)],
                    tip: "Շնորհավոր 🎉 JavaScript բաժինն ավարտված է։ Հաջորդը React-ն է։",
                },
            ],
        },
    ],
    assignment: {
        title: "Todo App",
        steps: [
            "Ավելացնել, ավարտված նշել և ջնջել գործեր (event delegation)։",
            "Ցույց տուր մնացած գործերի քանակը։",
            "Պահպանիր ցուցակը `localStorage`-ում JSON-ով, որ էջը թարմացնելուց հետո չկորի։",
        ],
    },
};
