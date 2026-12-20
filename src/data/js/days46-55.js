// JavaScript — Օր 46–55
import { run } from "./helpers";

export const day46 = {
    day: 46,
    title: "Տողեր (Strings)",
    topics: [
        {
            title: "String-ի ստեղծում",
            sections: [
                {
                    heading: "3 տեսակի չակերտներ",
                    bullets: [
                        "`\"...\"` և `'...'` — նույնն են։",
                        "Backtick-եր (ստեղնաշարի ~ կոճակը) — template literal, կարող է պարունակել `${փոփոխական}` և մի քանի տող։",
                        "`str.length` — տառերի քանակ, `str[0]` — առաջին տառը։",
                    ],
                    examples: [run("Strings", `const name = "Outlaw";
console.log(name.length, name[0], name.at(-1));
console.log(\`Բարև, \${name}!\`);`, 90)],
                },
            ],
        },
        {
            title: "Հիմնական մեթոդներ",
            sections: [
                {
                    heading: "Մեթոդներ",
                    table: {
                        head: ["Մեթոդ", "Արդյունք"],
                        rows: [
                            ["`toUpperCase()` / `toLowerCase()`", "ՄԵԾԱՏԱՌ / փոքրատառ"],
                            ["`trim()`", "Հանում է բացատները սկզբից և վերջից"],
                            ["`includes(\"x\")`", "Պարունակո՞ւմ է"],
                            ["`startsWith` / `endsWith`", "Սկսվո՞ւմ / ավարտվո՞ւմ է"],
                            ["`slice(a, b)`", "Կտրում է մի մաս"],
                            ["`replace` / `replaceAll`", "Փոխարինում"],
                            ["`split(\" \")`", "Բաժանում է զանգվածի"],
                            ["`padStart(2, \"0\")`", "Լրացնում է սկզբից"],
                        ],
                    },
                    examples: [run("String Methods", `const email = "  Aram@Mail.AM  ";
const clean = email.trim().toLowerCase();
console.log(clean);
console.log(clean.includes("@"), clean.endsWith(".am"));
console.log("HTML CSS JS".split(" "));
console.log("5".padStart(2, "0"));`, 130)],
                },
            ],
        },
        {
            title: "Strings-ը անփոփոխ են",
            sections: [
                {
                    heading: "Immutable",
                    bullets: [
                        "String մեթոդները **չեն փոխում** բնօրինակը, այլ վերադարձնում են նոր string։",
                        "Արդյունքը պետք է պահես նոր փոփոխականում։",
                    ],
                    examples: [run("Immutable", `let word = "code";
word.toUpperCase();
console.log(word);       // code
word = word.toUpperCase();
console.log(word);       // CODE

// բառը շրջել
console.log("outlaw".split("").reverse().join(""));`, 110)],
                },
            ],
        },
    ],
    assignment: {
        title: "Տեքստային Գործիքներ",
        steps: [
            "Գրիր ֆունկցիա, որը հաշվում է նախադասության բառերի քանակը։",
            "Ստուգիր՝ բառը palindrome է (օր՝ «level»)։",
            "Ամեն բառի առաջին տառը դարձրու մեծատառ։",
        ],
    },
};

export const day47 = {
    day: 47,
    title: "Օբյեկտներ (Objects)",
    topics: [
        {
            title: "Ստեղծում և մուտք",
            sections: [
                {
                    heading: "key: value",
                    bullets: [
                        "Object-ը պահում է տվյալներ անվանված հատկություններով։",
                        "Մուտք՝ `obj.key` կամ `obj[\"key\"]` (փոփոխական key-ի համար)։",
                        "Ավելացնել/փոխել՝ `obj.key = value`, ջնջել՝ `delete obj.key`։",
                    ],
                    examples: [run("Object", `const student = {
  name: "Անի",
  age: 19,
  skills: ["HTML", "CSS"],
};
console.log(student.name, student["age"]);
student.city = "Երևան";
student.skills.push("JS");
console.log(student);`, 100)],
                },
            ],
        },
        {
            title: "Մեթոդներ և this",
            sections: [
                {
                    heading: "Ֆունկցիա object-ի ներսում",
                    bullets: ["Object-ի ֆունկցիան կոչվում է **մեթոդ**։", "`this`-ը մեթոդի ներսում ցույց է տալիս հենց այդ object-ը։"],
                    examples: [run("Methods", `const user = {
  name: "Դավիթ",
  greet() {
    return \`Բարև, ես \${this.name}ն եմ\`;
  },
};
console.log(user.greet());`, 80)],
                },
            ],
        },
        {
            title: "Object-ների հետ աշխատանք",
            sections: [
                {
                    heading: "Object.keys, values, entries",
                    examples: [run("Iterate", `const prices = { coffee: 800, tea: 500, cake: 1500 };

console.log(Object.keys(prices));
console.log(Object.values(prices));
for (const [item, price] of Object.entries(prices)) {
  console.log(\`\${item}: \${price}֏\`);
}
console.log("tea" in prices);`, 170)],
                    tip: "Պատճենելու համար օգտագործիր `{ ...obj }` (spread), կսովորենք Օր 65-ում։",
                },
            ],
        },
    ],
};

export const day48 = {
    day: 48,
    title: "Ֆունկցիաներ",
    topics: [
        {
            title: "Ֆունկցիայի հայտարարում",
            sections: [
                {
                    heading: "Կրկնվող կոդը մեկ տեղում",
                    bullets: [
                        "**Parameter** — փոփոխական ֆունկցիայի հայտարարման մեջ։",
                        "**Argument** — արժեքը, որը փոխանցում ենք կանչելիս։",
                        "`return` — վերադարձնում է արդյունքը և ավարտում ֆունկցիան։",
                    ],
                    examples: [run("Function", `function add(a, b) {
  return a + b;
}
console.log(add(2, 3));
console.log(add(10, 20));`, 90)],
                },
            ],
        },
        {
            title: "Function expression",
            sections: [
                {
                    heading: "Ֆունկցիա փոփոխականում",
                    bullets: [
                        "JS-ում ֆունկցիաները արժեքներ են. կարելի է պահել փոփոխականում, փոխանցել, վերադարձնել։",
                        "Declaration-ը կարելի է կանչել հայտարարումից առաջ (hoisting), expression-ը՝ ոչ։",
                    ],
                    examples: [run("Expression", `const multiply = function (a, b) {
  return a * b;
};
console.log(multiply(4, 5));

function applyTwice(fn, x) {
  return fn(fn(x));
}
const double = (n) => n * 2;
console.log(applyTwice(double, 3));`, 90)],
                },
            ],
        },
        {
            title: "Scope և մաքուր ֆունկցիաներ",
            sections: [
                {
                    heading: "Լավ ֆունկցիայի կանոններ",
                    bullets: [
                        "Մեկ ֆունկցիա = մեկ գործ։",
                        "Անունը բայով՝ `getUser`, `calculateTotal`, `isValid`։",
                        "Մաքուր ֆունկցիան նույն մուտքի համար միշտ տալիս է նույն արդյունքը և ոչինչ դրսում չի փոխում։",
                    ],
                    examples: [run("BMI", `function calculateBMI(weight, height) {
  const bmi = weight / (height * height);
  return Math.round(bmi * 10) / 10;
}
function getCategory(bmi) {
  if (bmi < 18.5) return "Նիհար";
  if (bmi < 25) return "Նորմալ";
  return "Ավելորդ քաշ";
}
const bmi = calculateBMI(70, 1.75);
console.log(bmi, getCategory(bmi));`, 80)],
                },
            ],
        },
    ],
    assignment: {
        title: "Հաշվիչ Ֆունկցիաներով",
        steps: [
            "Գրիր `add`, `subtract`, `multiply`, `divide` ֆունկցիաներ։",
            "Գրիր `calculate(a, b, op)`, որը կանչում է ճիշտ ֆունկցիան։",
            "Բաժանումը 0-ի վրա պետք է վերադարձնի հաղորդագրություն։",
        ],
    },
};

export const day49 = {
    day: 49,
    title: "Ամսաթվեր (Dates)",
    topics: [
        {
            title: "Date object",
            sections: [
                {
                    heading: "Ստեղծում",
                    bullets: [
                        "`new Date()` — հիմա։",
                        "`new Date(2026, 11, 31)` — ամիսները սկսվում են **0**-ից (11 = դեկտեմբեր)։",
                        "`new Date(\"2026-12-31\")` — string-ից։",
                    ],
                    examples: [run("Date", `const now = new Date();
console.log(now.getFullYear(), now.getMonth() + 1, now.getDate());
console.log(now.getHours() + ":" + String(now.getMinutes()).padStart(2, "0"));
const ny = new Date(2027, 0, 1);
console.log(ny.toDateString());`, 110)],
                },
            ],
        },
        {
            title: "Ձևաչափում",
            sections: [
                {
                    heading: "toLocaleDateString",
                    examples: [run("Format", `const d = new Date(2026, 11, 20);
console.log(d.toLocaleDateString("hy-AM"));
console.log(d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }));
console.log(d.toISOString().slice(0, 10));`, 100)],
                },
            ],
        },
        {
            title: "Ամսաթվերի հաշվարկ",
            sections: [
                {
                    heading: "Տարբերություն",
                    bullets: [
                        "Ամսաթվերը ներսում պահվում են որպես միլիվայրկյաններ 1970-ից (`getTime()`)։",
                        "Երկու ամսաթվի տարբերությունը՝ միլիվայրկյաններով։",
                    ],
                    examples: [run("Countdown", `const today = new Date();
const newYear = new Date(today.getFullYear() + 1, 0, 1);
const diff = newYear - today;
const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
console.log(\`Մինչև Նոր տարի մնաց \${days} օր 🎄\`);`, 80)],
                },
            ],
        },
    ],
};

export const day50 = {
    day: 50,
    title: "Math Մեթոդներ և Հատկություններ",
    topics: [
        {
            title: "Կլորացում",
            sections: [
                {
                    heading: "round, floor, ceil, trunc",
                    examples: [run("Rounding", `console.log(Math.round(4.5));  // 5
console.log(Math.floor(4.9));  // 4
console.log(Math.ceil(4.1));   // 5
console.log(Math.trunc(-4.7)); // -4
console.log((3.14159).toFixed(2)); // "3.14"`, 140)],
                },
            ],
        },
        {
            title: "Օգտակար մեթոդներ",
            sections: [
                {
                    heading: "Math-ի գործիքներ",
                    table: {
                        head: ["Մեթոդ", "Արդյունք"],
                        rows: [
                            ["`Math.max(...)` / `Math.min(...)`", "Մեծագույն / փոքրագույն"],
                            ["`Math.abs(-5)`", "5"],
                            ["`Math.sqrt(16)`", "4"],
                            ["`Math.pow(2, 3)`", "8"],
                            ["`Math.PI`", "3.14159…"],
                        ],
                    },
                    examples: [run("Math", `const scores = [72, 95, 88];
console.log(Math.max(...scores), Math.min(...scores));
console.log(Math.sqrt(144), Math.abs(-10));
const r = 5;
console.log("Շրջանի մակերես:", (Math.PI * r ** 2).toFixed(2));`, 100)],
                },
            ],
        },
        {
            title: "Պատահական թվեր",
            sections: [
                {
                    heading: "Math.random()",
                    bullets: ["Վերադարձնում է 0-ից մինչև 1 (չներառյալ)։", "Ամբողջ թիվ min-ից max՝ `Math.floor(Math.random() * (max - min + 1)) + min`։"],
                    examples: [run("Dice", `function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log("🎲", random(1, 6));
const colors = ["red", "gold", "teal"];
console.log(colors[random(0, colors.length - 1)]);`, 90)],
                    tip: "Սեղմիր «Կրկին աշխատեցնել» մի քանի անգամ և տես տարբեր արդյունքներ։",
                },
            ],
        },
    ],
    assignment: {
        title: "Գաղտնաբառի Գեներատոր",
        steps: [
            "Ստեղծիր string բոլոր տառերով, թվերով և նշաններով։",
            "Գրիր ֆունկցիա, որը վերադարձնում է `n` երկարությամբ պատահական գաղտնաբառ։",
            "Տպիր 5 տարբեր գաղտնաբառ։",
        ],
    },
};

export const day51 = {
    day: 51,
    title: "Hoisting",
    topics: [
        {
            title: "Ի՞նչ է hoisting-ը",
            intro: "Նախքան կոդը կատարելը, JS-ը «բարձրացնում» է հայտարարությունները իրենց scope-ի վերև։",
            sections: [
                {
                    heading: "Ֆունկցիաներ",
                    bullets: ["Function declaration-ը ամբողջությամբ բարձրացվում է. կարելի է կանչել հայտարարումից առաջ։"],
                    examples: [run("Function Hoisting", `sayHi();
function sayHi() {
  console.log("Բարև 👋 (կանչվեց հայտարարումից առաջ)");
}`, 70)],
                },
            ],
        },
        {
            title: "var vs let/const",
            sections: [
                {
                    heading: "Temporal Dead Zone",
                    bullets: [
                        "`var`-ը բարձրացվում է `undefined` արժեքով։",
                        "`let`/`const`-ը նույնպես բարձրացվում են, բայց մինչև հայտարարման տողը գտնվում են **TDZ**-ում, և մուտքը սխալ է տալիս։",
                    ],
                    examples: [run("TDZ", `console.log(a); // undefined
var a = 5;

try {
  console.log(b);
  let b = 10;
} catch (e) {
  console.log("Սխալ:", e.message);
}`, 90)],
                },
            ],
        },
        {
            title: "Լավ պրակտիկա",
            sections: [
                {
                    heading: "Ինչպես խուսափել խնդիրներից",
                    bullets: [
                        "Փոփոխականները միշտ հայտարարիր օգտագործելուց **առաջ**։",
                        "Մի օգտագործիր `var`։",
                        "Function expression-ները (`const fn = () => {}`) չեն կարող կանչվել հայտարարումից առաջ, ինչը կոդը դարձնում է ավելի կանխատեսելի։",
                    ],
                },
            ],
        },
    ],
};

export const day52 = {
    day: 52,
    title: "Scope և ES6 Հնարավորություններ",
    topics: [
        {
            title: "Scope-ի տեսակներ",
            sections: [
                {
                    heading: "Global, Function, Block",
                    bullets: [
                        "**Global** — հասանելի է ամենուր։",
                        "**Function** — միայն ֆունկցիայի ներսում։",
                        "**Block** — միայն `{ }`-ի ներսում (`let`, `const`)։",
                        "Ներսի scope-ը տեսնում է դրսինը, բայց ոչ հակառակը (**scope chain**)։",
                    ],
                    examples: [run("Scope Chain", `const app = "Outlaw";
function outer() {
  const lesson = "JS";
  function inner() {
    const day = 52;
    console.log(app, lesson, day);
  }
  inner();
}
outer();`, 70)],
                },
            ],
        },
        {
            title: "ES6-ի հիմնական նորույթներ",
            intro: "ES6 (2015) թարմացումը JavaScript-ը դարձրեց ժամանակակից լեզու։",
            sections: [
                {
                    heading: "Ցանկ",
                    table: {
                        head: ["Հնարավորություն", "Օր"],
                        rows: [
                            ["`let` / `const`", "41"],
                            ["Arrow functions", "53"],
                            ["Classes", "54"],
                            ["Set / Map", "56–57"],
                            ["Modules (import/export)", "62"],
                            ["Default parameters", "63"],
                            ["Template literals", "64"],
                            ["Rest / Spread", "65"],
                            ["Destructuring", "66"],
                            ["Promises", "69"],
                        ],
                    },
                },
            ],
        },
        {
            title: "Ավելի նոր հնարավորություններ",
            sections: [
                {
                    heading: "ES2020+",
                    examples: [run("Modern JS", `const user = { profile: null };
console.log(user.profile?.name ?? "Անանուն");

const nums = [1, [2, [3, 4]]];
console.log(nums.flat(Infinity));
console.log([1, 2, 3].at(-1));
console.log(Object.fromEntries([["a", 1], ["b", 2]]));`, 120)],
                },
            ],
        },
    ],
};

export const day53 = {
    day: 53,
    title: "JSON և Arrow Function",
    topics: [
        {
            title: "Arrow functions",
            sections: [
                {
                    heading: "Կարճ գրելաձև",
                    bullets: [
                        "`(a, b) => a + b` — մեկ արտահայտության դեպքում `return`-ը ավտոմատ է։",
                        "Մեկ պարամետր՝ փակագծեր պետք չեն՝ `x => x * 2`։",
                        "Object վերադարձնելու համար՝ `() => ({ a: 1 })`։",
                        "Arrow ֆունկցիան չունի իր սեփական `this`-ը։",
                    ],
                    examples: [run("Arrow", `const square = x => x * x;
const greet = (name = "ընկեր") => \`Բարև, \${name}\`;
const makeUser = (name, age) => ({ name, age });

console.log(square(7));
console.log(greet());
console.log(makeUser("Անի", 20));
console.log([1, 2, 3].map(n => n * 10));`, 120)],
                },
            ],
        },
        {
            title: "Ի՞նչ է JSON-ը",
            sections: [
                {
                    heading: "Տվյալների փոխանակման ձևաչափ",
                    bullets: [
                        "JSON-ը (JavaScript Object Notation) տեքստային ձևաչափ է, որով սերվերներն ու կայքերը փոխանակում են տվյալներ։",
                        "Key-երը միշտ կրկնակի չակերտներով, ֆունկցիաներ չի կարող պարունակել։",
                    ],
                    examples: [
                        {
                            title: "JSON",
                            file: "data.json",
                            lang: "js",
                            code: `{
  "name": "Outlaw Coding",
  "days": 100,
  "free": true,
  "courses": ["HTML", "CSS", "JS"]
}`,
                        },
                    ],
                },
            ],
        },
        {
            title: "JSON.parse և JSON.stringify",
            sections: [
                {
                    heading: "Փոխակերպում",
                    bullets: [
                        "`JSON.stringify(obj)` — object → string (ուղարկելու կամ պահելու համար)։",
                        "`JSON.parse(str)` — string → object։",
                        "localStorage-ում object պահելու համար՝ stringify, կարդալիս՝ parse։",
                    ],
                    examples: [run("JSON", `const user = { name: "Արամ", skills: ["JS", "React"] };
const text = JSON.stringify(user);
console.log(text, typeof text);

const back = JSON.parse(text);
console.log(back.skills[1]);
console.log(JSON.stringify(user, null, 2));`, 200)],
                },
            ],
        },
    ],
};

export const day54 = {
    day: 54,
    title: "JavaScript Classes",
    topics: [
        {
            title: "Class և constructor",
            sections: [
                {
                    heading: "Object-ների «գծագիր»",
                    bullets: [
                        "Class-ը կաղապար է, որից ստեղծում ենք շատ նման object-ներ։",
                        "`constructor`-ը կանչվում է `new`-ով ստեղծելիս։",
                        "Class-ի անունը սկսվում է մեծատառով։",
                    ],
                    examples: [run("Class", `class Student {
  constructor(name, course) {
    this.name = name;
    this.course = course;
  }
  introduce() {
    return \`\${this.name}-ը սովորում է \${this.course}\`;
  }
}
const s1 = new Student("Անի", "React");
const s2 = new Student("Գոռ", "CSS");
console.log(s1.introduce());
console.log(s2.introduce());`, 90)],
                },
            ],
        },
        {
            title: "Ժառանգում (extends)",
            sections: [
                {
                    heading: "extends և super",
                    examples: [run("Inheritance", `class Animal {
  constructor(name) { this.name = name; }
  speak() { return \`\${this.name}-ը ձայն է հանում\`; }
}
class Dog extends Animal {
  constructor(name, breed) {
    super(name);
    this.breed = breed;
  }
  speak() { return \`\${this.name}-ը հաչում է 🐶\`; }
}
const d = new Dog("Ջեկ", "Գամփռ");
console.log(d.speak(), d instanceof Animal);`, 80)],
                },
            ],
        },
        {
            title: "Static և private",
            sections: [
                {
                    heading: "Հատուկ անդամներ",
                    bullets: [
                        "`static` — պատկանում է class-ին, ոչ թե object-ին (`Math.max`-ի նման)։",
                        "`#field` — private, հասանելի է միայն class-ի ներսում։",
                    ],
                    examples: [run("Private", `class BankAccount {
  #balance = 0;
  static bankName = "Outlaw Bank";
  deposit(amount) { this.#balance += amount; return this; }
  get balance() { return this.#balance; }
}
const acc = new BankAccount().deposit(5000).deposit(2000);
console.log(BankAccount.bankName, acc.balance);`, 80)],
                },
            ],
        },
    ],
    assignment: {
        title: "Գրադարանի Class",
        steps: [
            "Ստեղծիր `Book` class՝ title, author, year։",
            "Ստեղծիր `Library` class՝ `addBook`, `findByAuthor`, `list` մեթոդներով։",
            "Ավելացրու 3 գիրք և տպիր ցուցակը։",
        ],
    },
};

export const day55 = {
    day: 55,
    title: "Getter և Setter",
    topics: [
        {
            title: "get",
            sections: [
                {
                    heading: "Հաշվարկվող հատկություն",
                    bullets: ["`get`-ը թույլ է տալիս մեթոդը կանչել որպես հատկություն՝ առանց `()`-ի։"],
                    examples: [run("Getter", `class User {
  constructor(first, last) {
    this.first = first;
    this.last = last;
  }
  get fullName() {
    return \`\${this.first} \${this.last}\`;
  }
}
const u = new User("Արամ", "Խաչատրյան");
console.log(u.fullName);`, 70)],
                },
            ],
        },
        {
            title: "set",
            sections: [
                {
                    heading: "Վերահսկվող փոփոխություն",
                    bullets: ["`set`-ը կանչվում է արժեք վերագրելիս. հարմար է ստուգումների համար։"],
                    examples: [run("Setter", `class Product {
  #price = 0;
  set price(value) {
    if (value < 0) {
      console.warn("Գինը չի կարող բացասական լինել");
      return;
    }
    this.#price = value;
  }
  get price() { return this.#price + "֏"; }
}
const p = new Product();
p.price = 1500;
p.price = -10;
console.log(p.price);`, 90)],
                },
            ],
        },
        {
            title: "Object literal-ներում",
            sections: [
                {
                    heading: "Առանց class-ի",
                    examples: [run("Object Getter", `const temp = {
  celsius: 25,
  get fahrenheit() { return this.celsius * 9 / 5 + 32; },
  set fahrenheit(f) { this.celsius = (f - 32) * 5 / 9; },
};
console.log(temp.fahrenheit);
temp.fahrenheit = 212;
console.log(temp.celsius);`, 80)],
                },
            ],
        },
    ],
};
