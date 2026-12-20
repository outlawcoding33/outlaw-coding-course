// JavaScript — Օր 36–45
import { run } from "./helpers";

export const day36 = {
    day: 36,
    title: "Ներածություն JavaScript-ին",
    topics: [
        {
            title: "Ի՞նչ է JavaScript-ը",
            intro: "HTML-ը կառուցվածքն է, CSS-ը՝ տեսքը, իսկ JavaScript-ը՝ «ուղեղը»։ Այն կայքին տալիս է վարքագիծ՝ կոճակներ, ձևեր, անիմացիաներ, տվյալներ սերվերից։",
            sections: [
                {
                    heading: "Որտեղ է օգտագործվում",
                    bullets: [
                        "**Բրաուզերում** — ինտերակտիվ կայքեր (React, Vue)։",
                        "**Սերվերում** — Node.js-ով։",
                        "**Հեռախոսում** — React Native, **համակարգչում** — Electron (VS Code-ը գրված է JS-ով)։",
                        "JavaScript-ը և Java-ն տարբեր լեզուներ են 🙂",
                    ],
                    examples: [run("Hello World", `console.log("Բարև, Outlaw Coding 👋");
console.log(2 + 3);`, 90)],
                    tip: "Սեղմիր «▶ Կրկին աշխատեցնել»՝ կոդը նորից գործարկելու համար։",
                },
            ],
        },
        {
            title: "Ինչպես միացնել JS-ը HTML-ին",
            sections: [
                {
                    heading: "<script> tag-ը",
                    bullets: [
                        "Ներսում՝ `<script> ... </script>`։",
                        "Արտաքին ֆայլով՝ `<script src=\"script.js\"></script>`. ճիշտ տարբերակն է։",
                        "`defer` attribute-ը սկրիպտը գործարկում է HTML-ի բեռնվելուց հետո։",
                    ],
                    examples: [
                        {
                            title: "Script Tag",
                            file: "index.html",
                            code: `<head>
  <script src="script.js" defer></script>
</head>`,
                        },
                    ],
                },
            ],
        },
        {
            title: "Console և DevTools",
            sections: [
                {
                    heading: "Ծրագրավորողի լավագույն ընկերը",
                    bullets: [
                        "Բրաուզերում սեղմիր **F12** → **Console**. այնտեղ կարող ես գրել JS և տեսնել սխալները։",
                        "`console.log()` — տպում է արժեքը։",
                        "`console.warn()` — նախազգուշացում, `console.error()` — սխալ։",
                        "`// մեկնաբանություն` կամ `/* բազմատող */` — կոդը չի կատարվում։",
                    ],
                    examples: [run("Console", `// սա մեկնաբանություն է
console.log("Սովորական հաղորդագրություն");
console.warn("Զգույշ եղիր");
console.error("Սա սխալ է");`, 120)],
                },
            ],
        },
    ],
    assignment: {
        title: "Առաջին Սկրիպտը",
        steps: [
            "Ստեղծիր `index.html` և `script.js` և միացրու `defer`-ով։",
            "Console-ում տպիր քո անունը, տարիքը և սիրելի ուտեստը։",
            "Բացիր F12 → Console և տես արդյունքը։",
        ],
    },
};

export const day37 = {
    day: 37,
    title: "Ինչպես է աշխատում JavaScript-ը",
    topics: [
        {
            title: "JS Engine",
            intro: "Ամեն բրաուզեր ունի JS engine, որը կարդում և կատարում է կոդը։ Chrome-ում դա V8-ն է, որի վրա աշխատում է նաև Node.js-ը։",
            sections: [
                {
                    heading: "Ինչ է անում engine-ը",
                    bullets: [
                        "**Parse** — կարդում է կոդը և ստուգում սինտաքսը։",
                        "**Compile** — թարգմանում է մեքենայական կոդի (JIT)։",
                        "**Execute** — կատարում է տող առ տող՝ վերևից ներքև։",
                        "JS-ը **single-threaded** է. միաժամանակ անում է մեկ գործ։",
                    ],
                },
            ],
        },
        {
            title: "Execution Context և Call Stack",
            sections: [
                {
                    heading: "Call Stack",
                    bullets: [
                        "Call stack-ը «ափսեների դարսակ» է. ամեն կանչված ֆունկցիա դրվում է վրան։",
                        "Երբ ֆունկցիան ավարտվում է, հանվում է դարսակից։",
                        "Անվերջ կանչերի դեպքում ստանում ես `Maximum call stack size exceeded` սխալ։",
                    ],
                    examples: [run("Call Stack", `function first() {
  console.log("1. first սկսվեց");
  second();
  console.log("4. first ավարտվեց");
}
function second() {
  console.log("2. second սկսվեց");
  console.log("3. second ավարտվեց");
}
first();`, 140)],
                },
            ],
        },
        {
            title: "Event Loop",
            sections: [
                {
                    heading: "Ինչպես է JS-ը սպասում",
                    bullets: [
                        "Երկար գործողությունները (timer, սերվերի պատասխան) տրվում են բրաուզերին։",
                        "Երբ պատրաստ են, ընկնում են **queue** (հերթ)։",
                        "**Event loop**-ը ստուգում է. եթե stack-ը դատարկ է, հերթից վերցնում է հաջորդը։",
                    ],
                    examples: [run("Event Loop", `console.log("Ա");
setTimeout(() => console.log("Գ (timer)"), 0);
console.log("Բ");`, 110)],
                    tip: "Չնայած timer-ը 0 մվ է, «Գ»-ն տպվում է վերջում, որովհետև սպասում է, մինչ stack-ը դատարկվի։ Մանրամասն կսովորենք Օր 67–70-ում։",
                },
            ],
        },
    ],
};

export const day38 = {
    day: 38,
    title: "Փոփոխականներ և Հաստատուններ",
    topics: [
        {
            title: "Ի՞նչ է փոփոխականը",
            intro: "Փոփոխականը «տուփ» է, որում պահում ենք արժեք և որին տալիս ենք անուն։",
            sections: [
                {
                    heading: "let և const",
                    bullets: [
                        "`let` — արժեքը կարելի է փոխել։",
                        "`const` — արժեքը չի կարելի նորից վերագրել։",
                        "Կանոն՝ միշտ սկսիր `const`-ով, `let` գրիր միայն եթե պետք է փոխել։",
                    ],
                    examples: [run("let & const", `let score = 0;
score = score + 10;
console.log("Միավոր:", score);

const name = "Արամ";
console.log("Անուն:", name);
// name = "Անի"; // ❌ TypeError`, 110)],
                },
            ],
        },
        {
            title: "Անվանման կանոններ",
            sections: [
                {
                    heading: "Ինչպես անվանել",
                    bullets: [
                        "Կարող է պարունակել տառեր, թվեր, `_` և `$`, բայց չի կարող սկսվել թվով։",
                        "Մեծատառ-փոքրատառը կարևոր է՝ `age` և `Age` տարբեր են։",
                        "Օգտագործիր **camelCase**՝ `userName`, `totalPrice`։",
                        "Հաստատուն արժեքների համար՝ `MAX_SIZE`։",
                        "Անունը պետք է ասի, թե ինչ է պահում՝ `x`-ի փոխարեն `userAge`։",
                    ],
                },
            ],
        },
        {
            title: "Փոփոխականների հետ աշխատանք",
            sections: [
                {
                    heading: "Գործողություններ",
                    examples: [run("Shopping Cart", `const price = 2500;
let quantity = 3;
let total = price * quantity;
console.log("Ընդամենը:", total);

quantity += 2; // quantity = quantity + 2
total = price * quantity;
console.log("Նոր ընդամենը:", total);`, 110)],
                },
            ],
        },
    ],
    assignment: {
        title: "Անձնական Քարտ Console-ում",
        steps: [
            "Ստեղծիր `const` փոփոխականներ՝ անուն, ծննդյան տարի։",
            "Հաշվիր տարիքը `let age = 2026 - birthYear`-ով։",
            "Տպիր նախադասություն՝ «Ես Արամն եմ և 21 տարեկան եմ»։",
        ],
    },
};

export const day39 = {
    day: 39,
    title: "Տվյալների Տիպեր",
    topics: [
        {
            title: "Primitive տիպեր",
            sections: [
                {
                    heading: "7 պարզ տիպերը",
                    table: {
                        head: ["Տիպ", "Օրինակ"],
                        rows: [
                            ["`string`", "`\"Բարև\"`, `'JS'`, backtick-ով տեքստ"],
                            ["`number`", "`42`, `3.14`, `-7`, `NaN`, `Infinity`"],
                            ["`boolean`", "`true`, `false`"],
                            ["`undefined`", "Փոփոխական առանց արժեքի"],
                            ["`null`", "Միտումնավոր «դատարկ» արժեք"],
                            ["`bigint`", "`123n` — շատ մեծ ամբողջ թվեր"],
                            ["`symbol`", "Եզակի նույնացուցիչ"],
                        ],
                    },
                },
            ],
        },
        {
            title: "typeof օպերատորը",
            sections: [
                {
                    heading: "Ինչպես իմանալ տիպը",
                    examples: [run("typeof", `console.log(typeof "Outlaw");   // string
console.log(typeof 100);        // number
console.log(typeof true);       // boolean
let x;
console.log(typeof x);          // undefined
console.log(typeof null);       // object (JS-ի հին սխալ)
console.log(typeof [1, 2]);     // object
console.log(typeof {});         // object`, 190)],
                    tip: "`typeof null`-ը վերադարձնում է `\"object\"`։ Սա JS-ի պատմական սխալ է, որը պահվել է համատեղելիության համար։",
                },
            ],
        },
        {
            title: "Reference տիպեր",
            sections: [
                {
                    heading: "Object, Array, Function",
                    bullets: [
                        "Primitive-ները պահվում են **արժեքով**, object-ները՝ **հղումով**։",
                        "Եթե object-ը պատճենում ես `=`-ով, երկու փոփոխականները ցույց են տալիս նույն object-ը։",
                    ],
                    examples: [run("Value vs Reference", `let a = 5;
let b = a;
b = 10;
console.log(a, b); // 5 10

const user1 = { name: "Արամ" };
const user2 = user1;
user2.name = "Անի";
console.log(user1.name); // Անի 😮`, 110)],
                },
            ],
        },
    ],
};

export const day40 = {
    day: 40,
    title: "Տիպերի Փոխակերպում",
    topics: [
        {
            title: "Explicit (բացահայտ) փոխակերպում",
            sections: [
                {
                    heading: "Ֆունկցիաներ",
                    bullets: [
                        "`Number(\"42\")` → `42`, `parseInt(\"42px\")` → `42`, `parseFloat(\"3.5\")` → `3.5`",
                        "`String(100)` → `\"100\"`, `(100).toString()`",
                        "`Boolean(0)` → `false`, `Boolean(\"hi\")` → `true`",
                    ],
                    examples: [run("Explicit", `console.log(Number("42") + 8);
console.log(parseInt("120px"));
console.log(String(2026) + "թ.");
console.log(Number("abc")); // NaN`, 130)],
                },
            ],
        },
        {
            title: "Implicit (ավտոմատ) փոխակերպում",
            sections: [
                {
                    heading: "JS-ի «հնարքները»",
                    bullets: [
                        "`+`-ը string-ի հետ միացնում է տեքստեր՝ `\"5\" + 2 = \"52\"`։",
                        "Մյուս օպերատորները փոխակերպում են թվի՝ `\"5\" - 2 = 3`։",
                    ],
                    examples: [run("Implicit", `console.log("5" + 2);
console.log("5" - 2);
console.log("5" * "2");
console.log(true + 1);
console.log("10" / "2");`, 150)],
                    tip: "Input-ից ստացված արժեքը միշտ string է։ Հաշվարկից առաջ փոխակերպիր `Number()`-ով։",
                },
            ],
        },
        {
            title: "Truthy և Falsy",
            sections: [
                {
                    heading: "6 falsy արժեքները",
                    bullets: [
                        "`false`, `0`, `\"\"` (դատարկ string), `null`, `undefined`, `NaN`",
                        "Մնացած բոլորը truthy են, նույնիսկ `\"0\"`, `[]` և `{}`։",
                    ],
                    examples: [run("Truthy/Falsy", `const values = [0, "", "hello", null, [], "0", NaN, 42];
for (const v of values) {
  console.log(JSON.stringify(v), "→", Boolean(v));
}`, 200)],
                },
            ],
        },
    ],
};

export const day41 = {
    day: 41,
    title: "var, let և const",
    topics: [
        {
            title: "Տարբերությունները",
            sections: [
                {
                    heading: "Համեմատություն",
                    table: {
                        head: ["", "var", "let", "const"],
                        rows: [
                            ["Scope", "Function", "Block `{}`", "Block `{}`"],
                            ["Վերահայտարարում", "✅", "❌", "❌"],
                            ["Վերագրում", "✅", "✅", "❌"],
                            ["Hoisting", "`undefined`", "TDZ սխալ", "TDZ սխալ"],
                        ],
                    },
                },
            ],
        },
        {
            title: "Block scope",
            sections: [
                {
                    heading: "Ինչու var-ը վտանգավոր է",
                    examples: [run("Block Scope", `if (true) {
  var a = "var-ը դուրս է «փախչում»";
  let b = "let-ը մնում է ներսում";
}
console.log(a);
try {
  console.log(b);
} catch (e) {
  console.log("Սխալ:", e.message);
}`, 110)],
                },
            ],
        },
        {
            title: "const և object-ներ",
            sections: [
                {
                    heading: "const ≠ անփոփոխ",
                    bullets: [
                        "`const`-ը արգելում է **վերագրել**, բայց object-ի ներսը կարելի է փոխել։",
                        "Լրիվ սառեցնելու համար՝ `Object.freeze(obj)`։",
                    ],
                    examples: [run("const Object", `const user = { name: "Արամ", age: 20 };
user.age = 21;           // ✅ թույլատրված է
console.log(user);

const list = [1, 2];
list.push(3);            // ✅
console.log(list);`, 100)],
                    tip: "Ժամանակակից JS-ում `var` չենք գրում։ Օգտագործիր `const`, իսկ անհրաժեշտության դեպքում՝ `let`։",
                },
            ],
        },
    ],
};

export const day42 = {
    day: 42,
    title: "Օպերատորներ",
    topics: [
        {
            title: "Թվաբանական և վերագրման",
            sections: [
                {
                    heading: "Թվաբանական",
                    table: {
                        head: ["Օպերատոր", "Իմաստ", "Օրինակ"],
                        rows: [
                            ["`+ - * /`", "Գումար, հանում, բազմապատկում, բաժանում", "`10 / 4 = 2.5`"],
                            ["`%`", "Մնացորդ", "`10 % 3 = 1`"],
                            ["`**`", "Աստիճան", "`2 ** 3 = 8`"],
                            ["`++ --`", "Ավելացնել/պակասեցնել 1-ով", "`i++`"],
                            ["`+= -= *=`", "Վերագրում գործողությամբ", "`x += 5`"],
                        ],
                    },
                    examples: [run("Math", `let x = 10;
console.log(x % 3, 2 ** 5);
x += 5;
x++;
console.log(x);
console.log(7 % 2 === 0 ? "զույգ" : "կենտ");`, 110)],
                },
            ],
        },
        {
            title: "Համեմատման օպերատորներ",
            sections: [
                {
                    heading: "== vs ===",
                    bullets: [
                        "`===` ստուգում է արժեքը **և** տիպը։ Միշտ օգտագործիր սա։",
                        "`==` նախ փոխակերպում է տիպը, ինչը բերում է անսպասելի արդյունքների։",
                        "`!==`, `>`, `<`, `>=`, `<=`",
                    ],
                    examples: [run("Equality", `console.log(5 == "5");   // true 😬
console.log(5 === "5");  // false ✅
console.log(0 == false); // true
console.log(null === undefined); // false`, 120)],
                },
            ],
        },
        {
            title: "Տրամաբանական օպերատորներ",
            sections: [
                {
                    heading: "&&, ||, !, ??",
                    bullets: [
                        "`&&` — ԵՎ, `||` — ԿԱՄ, `!` — ՈՉ։",
                        "`??` — «nullish», default արժեք միայն `null`/`undefined`-ի դեպքում։",
                        "`?.` — optional chaining՝ անվտանգ մուտք `user?.address?.city`։",
                    ],
                    examples: [run("Logical", `const age = 20, hasTicket = true;
console.log(age >= 18 && hasTicket);
console.log(false || "default");
const count = 0;
console.log(count || 10, count ?? 10);
const user = {};
console.log(user.address?.city);`, 130)],
                },
            ],
        },
    ],
};

export const day43 = {
    day: 43,
    title: "Պայմաններ",
    topics: [
        {
            title: "if, else if, else",
            sections: [
                {
                    heading: "Որոշումների կայացում",
                    examples: [run("Grades", `const score = 78;

if (score >= 90) {
  console.log("Գերազանց 🏆");
} else if (score >= 70) {
  console.log("Լավ 👍");
} else if (score >= 50) {
  console.log("Բավարար");
} else {
  console.log("Փորձիր նորից 💪");
}`, 80)],
                },
            ],
        },
        {
            title: "Ternary օպերատոր",
            sections: [
                {
                    heading: "Կարճ if/else",
                    bullets: ["Գրելաձև՝ `պայման ? եթե_այո : եթե_ոչ`", "Հարմար է պարզ դեպքերի համար, React-ում շատ ես տեսնելու։"],
                    examples: [run("Ternary", `const age = 16;
const status = age >= 18 ? "Չափահաս" : "Անչափահաս";
console.log(status);

const isOnline = true;
console.log(\`Կարգավիճակ: \${isOnline ? "🟢 online" : "⚪ offline"}\`);`, 90)],
                },
            ],
        },
        {
            title: "switch",
            sections: [
                {
                    heading: "Շատ տարբերակների համար",
                    bullets: ["Ամեն `case`-ից հետո `break`, թե չէ կկատարվի նաև հաջորդը։", "`default` — եթե ոչ մի case չհամընկավ։"],
                    examples: [run("Switch", `const day = 3;
switch (day) {
  case 1: console.log("Երկուշաբթի"); break;
  case 2: console.log("Երեքշաբթի"); break;
  case 3: console.log("Չորեքշաբթի"); break;
  case 6:
  case 7: console.log("Հանգստյան օր 🎉"); break;
  default: console.log("Այլ օր");
}`, 80)],
                },
            ],
        },
    ],
    assignment: {
        title: "Եղանակի Խորհրդատու",
        steps: [
            "Ստեղծիր `temperature` փոփոխական։",
            "Եթե < 0՝ «Հագիր վերարկու», 0–20՝ «Բաճկոն», > 20՝ «Շորտեր»։",
            "`switch`-ով ըստ ամսվա համարի տպիր տարվա եղանակը։",
        ],
    },
};

export const day44 = {
    day: 44,
    title: "Ցիկլեր (Loops)",
    topics: [
        {
            title: "for ցիկլ",
            sections: [
                {
                    heading: "Կառուցվածք",
                    bullets: ["`for (սկիզբ; պայման; քայլ) { ... }`"],
                    examples: [run("For", `for (let i = 1; i <= 5; i++) {
  console.log("Օր", i);
}

// բազմապատկման աղյուսակ 7-ի համար
for (let i = 1; i <= 3; i++) {
  console.log(\`7 × \${i} = \${7 * i}\`);
}`, 190)],
                },
            ],
        },
        {
            title: "while և do...while",
            sections: [
                {
                    heading: "Երբ քայլերի քանակը հայտնի չէ",
                    bullets: [
                        "`while` — ստուգում է պայմանը **նախքան** կատարելը։",
                        "`do...while` — կատարում է **առնվազն մեկ անգամ**։",
                        "Զգույշ եղիր անվերջ ցիկլերից. պայմանը պետք է մի պահ դառնա `false`։",
                    ],
                    examples: [run("While", `let money = 10000;
let months = 0;
while (money < 15000) {
  money *= 1.1;
  months++;
}
console.log(\`\${months} ամսում՝ \${Math.round(money)}֏\`);`, 80)],
                },
            ],
        },
        {
            title: "break, continue, for...of",
            sections: [
                {
                    heading: "Կառավարում",
                    bullets: [
                        "`break` — դուրս գալ ցիկլից, `continue` — անցնել հաջորդ քայլին։",
                        "`for...of` — զանգվածի արժեքների համար, `for...in` — object-ի key-երի համար։",
                    ],
                    examples: [run("for...of", `const langs = ["HTML", "CSS", "JS", "PHP", "React"];
for (const lang of langs) {
  if (lang === "PHP") continue;
  console.log(lang);
}`, 130)],
                },
            ],
        },
    ],
    assignment: {
        title: "FizzBuzz",
        steps: [
            "Տպիր 1-ից 30 թվերը։",
            "3-ի բազմապատիկների փոխարեն՝ «Fizz», 5-ի՝ «Buzz», երկուսի՝ «FizzBuzz»։",
            "Սա հարցազրույցների ամենահայտնի խնդիրներից է 😉",
        ],
    },
};

export const day45 = {
    day: 45,
    title: "Զանգվածներ (Arrays)",
    topics: [
        {
            title: "Ստեղծում և մուտք",
            sections: [
                {
                    heading: "Հիմունքներ",
                    bullets: [
                        "Զանգվածը արժեքների դասավորված ցուցակ է՝ `[1, 2, 3]`։",
                        "Ինդեքսները սկսվում են **0**-ից։ `arr.length`-ը քանակն է։",
                        "`arr.at(-1)` — վերջին տարրը։",
                    ],
                    examples: [run("Array Basics", `const fruits = ["🍎", "🍌", "🍇"];
console.log(fruits[0], fruits.length, fruits.at(-1));
fruits[1] = "🍓";
console.log(fruits);`, 90)],
                },
            ],
        },
        {
            title: "Ավելացնել և հեռացնել",
            sections: [
                {
                    heading: "Մեթոդներ",
                    table: {
                        head: ["Մեթոդ", "Ինչ է անում"],
                        rows: [
                            ["`push(x)` / `pop()`", "Ավելացնել / հանել վերջից"],
                            ["`unshift(x)` / `shift()`", "Ավելացնել / հանել սկզբից"],
                            ["`splice(i, n)`", "Հանել n տարր i դիրքից"],
                            ["`slice(a, b)`", "Կտրել պատճեն (բնօրինակը չի փոխվում)"],
                            ["`includes(x)` / `indexOf(x)`", "Որոնում"],
                            ["`join(\", \")`", "Միացնել string-ի"],
                        ],
                    },
                    examples: [run("Mutations", `const todo = ["HTML"];
todo.push("CSS", "JS");
todo.unshift("Git");
console.log(todo);
todo.pop();
console.log(todo.includes("JS"), todo.join(" → "));`, 100)],
                },
            ],
        },
        {
            title: "map, filter, reduce",
            sections: [
                {
                    heading: "Ամենակարևոր մեթոդները",
                    bullets: [
                        "`map` — ամեն տարրը փոխում է և վերադարձնում նոր զանգված։",
                        "`filter` — թողնում է միայն պայմանին համապատասխանողները։",
                        "`reduce` — ամբողջ զանգվածից ստանում է մեկ արժեք։",
                        "`find`, `some`, `every`, `sort`, `forEach` — նույնպես շատ օգտակար են։",
                    ],
                    examples: [run("Map/Filter/Reduce", `const prices = [1200, 800, 3500, 450];

const withTax = prices.map(p => p * 1.2);
const cheap = prices.filter(p => p < 1000);
const total = prices.reduce((sum, p) => sum + p, 0);

console.log(withTax);
console.log(cheap);
console.log("Ընդամենը:", total);
console.log([...prices].sort((a, b) => a - b));`, 140)],
                    tip: "React-ում ցուցակները նկարում ենք հենց `map`-ով։ Այս 3 մեթոդը սովորիր շատ լավ։",
                },
            ],
        },
    ],
    assignment: {
        title: "Գնումների Զամբյուղ",
        steps: [
            "Ստեղծիր ապրանքների զանգված (անուն + գին object-ներով)։",
            "`filter`-ով գտիր 5000֏-ից թանկերը։",
            "`map`-ով ստացիր միայն անունները, `reduce`-ով՝ ընդհանուր գումարը։",
        ],
    },
};
