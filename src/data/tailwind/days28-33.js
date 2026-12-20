// Tailwind CSS — Օր 28–33
// Օրինակներում `tw: true` — արդյունքը ցույց է տրվում Tailwind-ով։

const ex = (title, code, outputHeight = 160, notes) => ({ title, file: "index.html", code, output: true, tw: true, outputHeight, notes });

export const day28 = {
    day: 28,
    title: "Tailwind Ներածություն և Layout",
    topics: [
        {
            title: "Ի՞նչ է Tailwind-ը",
            intro: "Tailwind-ը utility-first CSS framework է. CSS ֆայլ գրելու փոխարեն ոճերը գրում ենք փոքր class-ներով անմիջապես HTML-ում։",
            sections: [
                {
                    heading: "Սովորական CSS vs Tailwind",
                    bullets: [
                        "CSS՝ `.btn { background: gold; padding: 8px 16px; border-radius: 8px; }`",
                        "Tailwind՝ `class=\"bg-yellow-400 px-4 py-2 rounded-lg\"`",
                        "Առավելություններ՝ արագ, չես հորինում class-ների անուններ, դիզայնը միշտ համաչափ է։",
                        "Outlaw Coding կայքը նույնպես գրված է Tailwind-ով 😉",
                    ],
                    examples: [
                        ex("First Tailwind", `<h1 class="text-3xl font-bold text-yellow-500 p-4">
  Outlaw Coding
</h1>`, 100),
                    ],
                },
            ],
        },
        {
            title: "Տեղադրում",
            sections: [
                {
                    heading: "Արագ փորձի համար (CDN)",
                    examples: [
                        {
                            title: "CDN",
                            file: "index.html",
                            code: `<head>
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
</head>`,
                        },
                    ],
                },
                {
                    heading: "Իրական նախագծում (Vite)",
                    examples: [
                        {
                            title: "Vite + Tailwind",
                            file: "terminal",
                            lang: "bash",
                            code: `npm create vite@latest my-app
cd my-app
npm install tailwindcss @tailwindcss/vite`,
                        },
                        {
                            title: "index.css",
                            file: "src/index.css",
                            lang: "css",
                            code: `@import "tailwindcss";`,
                        },
                    ],
                    tip: "VS Code-ում տեղադրիր **Tailwind CSS IntelliSense** extension-ը։ Այն կառաջարկի class-ները գրելիս։",
                },
            ],
        },
        {
            title: "Գույներ, չափեր և layout",
            sections: [
                {
                    heading: "Հիմնական class-ներ",
                    table: {
                        head: ["Class", "CSS"],
                        rows: [
                            ["`bg-zinc-900`", "background-color"],
                            ["`text-yellow-400`", "color (50–950 երանգներ)"],
                            ["`w-64`, `w-full`, `h-screen`", "width / height"],
                            ["`max-w-xl`, `mx-auto`", "max-width և կենտրոնացում"],
                            ["`block`, `inline-block`, `hidden`", "display"],
                            ["`relative`, `absolute`, `fixed`", "position"],
                        ],
                    },
                    examples: [
                        ex("Centered Card", `<div class="max-w-sm mx-auto bg-zinc-900 text-yellow-400 rounded-2xl p-6">
  <h2 class="text-xl font-bold">Քարտ</h2>
  <p class="text-zinc-300">max-w-sm + mx-auto</p>
</div>`, 150),
                    ],
                },
            ],
        },
    ],
    assignment: {
        title: "Պրոֆիլի Քարտ Tailwind-ով",
        steps: [
            "Ստեղծիր քարտ՝ մուգ ֆոնով, կլոր անկյուններով և կենտրոնում։",
            "Ավելացրու անուն, մասնագիտություն և կոճակ։",
            "Օգտագործիր միայն Tailwind class-ներ, առանց CSS-ի։",
        ],
        tw: true,
        previewHeight: 260,
        preview: `<div class="min-h-[240px] flex items-center justify-center bg-zinc-100"><div class="w-72 bg-zinc-900 rounded-2xl p-6 text-center shadow-xl"><div class="w-20 h-20 mx-auto rounded-full bg-yellow-400"></div><h2 class="mt-4 text-xl font-bold text-white">Արամ Սարգսյան</h2><p class="text-zinc-400">Frontend Developer</p><button class="mt-4 px-4 py-2 rounded-full bg-yellow-400 font-semibold">Կապվել</button></div></div>`,
    },
};

export const day29 = {
    day: 29,
    title: "Spacing (Տարածություն)",
    topics: [
        {
            title: "Padding և Margin",
            intro: "Tailwind-ի spacing-ի 1 միավորը = `0.25rem` = 4px։ Այսինքն `p-4` = 16px։",
            sections: [
                {
                    heading: "Կողմերը",
                    table: {
                        head: ["Class", "Իմաստը"],
                        rows: [
                            ["`p-4`", "Բոլոր կողմերը"],
                            ["`px-4` / `py-2`", "Հորիզոնական / ուղղահայաց"],
                            ["`pt-2`, `pr-2`, `pb-2`, `pl-2`", "top, right, bottom, left"],
                            ["`m-4`, `mx-auto`, `mt-8`", "Նույնը margin-ի համար"],
                            ["`-mt-4`", "Բացասական margin"],
                        ],
                    },
                    examples: [
                        ex("Padding & Margin", `<div class="bg-yellow-100">
  <div class="m-6 p-6 bg-yellow-400">m-6 p-6</div>
  <div class="mx-12 px-2 py-1 bg-yellow-300">mx-12 px-2 py-1</div>
</div>`, 170),
                    ],
                },
            ],
        },
        {
            title: "space-* և gap",
            sections: [
                {
                    heading: "Տարածություն երեխաների միջև",
                    bullets: [
                        "`space-y-4` — ուղղահայաց տարածություն բոլոր երեխաների միջև։",
                        "`space-x-4` — հորիզոնական։",
                        "Flex/Grid-ում ավելի լավ է `gap-4`։",
                    ],
                    examples: [
                        ex("Space Y", `<div class="space-y-3 p-4">
  <div class="bg-yellow-400 p-3 rounded">1</div>
  <div class="bg-yellow-400 p-3 rounded">2</div>
  <div class="bg-yellow-400 p-3 rounded">3</div>
</div>`, 200),
                    ],
                },
            ],
        },
        {
            title: "Չափեր և կամայական արժեքներ",
            sections: [
                {
                    heading: "Arbitrary values",
                    bullets: [
                        "Եթե պատրաստի արժեքը չկա, գրիր քառակուսի փակագծերում՝ `w-[350px]`, `mt-[13px]`, `bg-[#1da1f2]`։",
                        "Կոտորակներ՝ `w-1/2`, `w-1/3`, `w-2/3`։",
                    ],
                    examples: [
                        ex("Arbitrary", `<div class="w-[260px] p-4 bg-[#0f172a] text-[#facc15] rounded-[20px]">
  w-[260px] · rounded-[20px]
</div>
<div class="w-1/2 mt-3 p-2 bg-yellow-300">w-1/2</div>`, 150),
                    ],
                    tip: "Կամայական արժեքները օգտագործիր հազվադեպ. համաչափ դիզայնի համար ավելի լավ է պատրաստի scale-ը։",
                },
            ],
        },
    ],
    assignment: {
        title: "Կարգավորումների Էջ",
        steps: [
            "Ստեղծիր 4 տող՝ անուն, email, լեզու, թեմա։",
            "Տողերի միջև օգտագործիր `space-y-4`, ներսում՝ `px-4 py-3`։",
            "Վերնագրի և ցանկի միջև տուր `mb-6`։",
        ],
        tw: true,
        previewHeight: 300,
        preview: `<div class="max-w-md mx-auto p-6"><h2 class="text-2xl font-bold mb-6">Կարգավորումներ</h2><div class="space-y-4"><div class="px-4 py-3 rounded-xl bg-zinc-100 flex justify-between"><span>Անուն</span><b>Արամ</b></div><div class="px-4 py-3 rounded-xl bg-zinc-100 flex justify-between"><span>Email</span><b>aram@mail.am</b></div><div class="px-4 py-3 rounded-xl bg-zinc-100 flex justify-between"><span>Լեզու</span><b>Հայերեն</b></div></div></div>`,
    },
};

export const day30 = {
    day: 30,
    title: "Վեբ Դիզայն Tailwind CSS-ով",
    topics: [
        {
            title: "Տիպոգրաֆիա",
            sections: [
                {
                    heading: "Տեքստի class-ներ",
                    table: {
                        head: ["Class", "Իմաստը"],
                        rows: [
                            ["`text-sm` … `text-6xl`", "font-size"],
                            ["`font-light`, `font-bold`, `font-black`", "font-weight"],
                            ["`text-center`, `text-right`", "text-align"],
                            ["`leading-relaxed`", "line-height"],
                            ["`tracking-widest`", "letter-spacing"],
                            ["`uppercase`, `italic`, `underline`", "Ձևավորում"],
                        ],
                    },
                    examples: [
                        ex("Typography", `<h1 class="text-4xl font-black tracking-tight">Վերնագիր</h1>
<p class="text-sm uppercase tracking-widest text-yellow-600">ենթավերնագիր</p>
<p class="mt-2 leading-relaxed text-zinc-600">Սա պարբերություն է relaxed line-height-ով։</p>`, 150),
                    ],
                },
            ],
        },
        {
            title: "Borders, Shadows, Rounded",
            sections: [
                {
                    heading: "Եզրեր և ստվերներ",
                    bullets: [
                        "`border`, `border-2`, `border-yellow-400`, `border-dashed`։",
                        "`rounded`, `rounded-lg`, `rounded-2xl`, `rounded-full`։",
                        "`shadow`, `shadow-lg`, `shadow-2xl`, `shadow-yellow-400/40`։",
                        "`opacity-50`, `bg-black/50` (թափանցիկություն `/`-ով)։",
                    ],
                    examples: [
                        ex("Cards", `<div class="flex gap-4 p-4">
  <div class="p-4 border-2 border-yellow-400 rounded-lg">border</div>
  <div class="p-4 shadow-xl rounded-2xl">shadow-xl</div>
  <div class="p-4 bg-black/70 text-white rounded-full">bg-black/70</div>
</div>`, 110),
                    ],
                },
            ],
        },
        {
            title: "Hover, Focus և Transition",
            sections: [
                {
                    heading: "Վիճակների prefix-ներ",
                    bullets: [
                        "`hover:bg-yellow-500` — մկնիկը վրան։",
                        "`focus:ring-2 focus:ring-yellow-400` — ակտիվ դաշտ։",
                        "`active:scale-95` — սեղմման պահին։",
                        "`transition`, `duration-300`, `ease-in-out` — սահուն անցում։",
                    ],
                    examples: [
                        ex("Hover Button", `<div class="p-6 flex gap-4">
  <button class="px-5 py-2 rounded-full bg-zinc-900 text-yellow-400 transition duration-300 hover:bg-yellow-400 hover:text-black hover:-translate-y-1 active:scale-95">
    Hover me
  </button>
  <input class="px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-yellow-400" placeholder="Focus me">
</div>`, 110),
                    ],
                },
            ],
        },
    ],
    assignment: {
        title: "Գնային Փաթեթի Քարտ",
        steps: [
            "Ստեղծիր pricing քարտ՝ անուն, գին, 4 հնարավորություն և կոճակ։",
            "Գինը `text-5xl font-black`, քարտը `shadow-xl rounded-3xl`։",
            "Կոճակին hover և active էֆեկտներ։",
        ],
        tw: true,
        previewHeight: 380,
        preview: `<div class="p-6 bg-zinc-100 flex justify-center"><div class="w-72 bg-white rounded-3xl shadow-xl p-6"><p class="uppercase tracking-widest text-sm text-yellow-600 font-bold">Pro</p><p class="mt-2 text-5xl font-black">9900֏<span class="text-base font-normal text-zinc-500">/ամիս</span></p><ul class="mt-4 space-y-2 text-zinc-600"><li>✅ Բոլոր դասերը</li><li>✅ Նախագծեր</li><li>✅ Սերտիֆիկատ</li><li>✅ Աջակցություն</li></ul><button class="mt-6 w-full py-3 rounded-xl bg-yellow-400 font-bold transition hover:bg-yellow-500 active:scale-95">Ընտրել</button></div></div>`,
    },
};

export const day31 = {
    day: 31,
    title: "Flex և Grid Tailwind-ով",
    topics: [
        {
            title: "Flexbox",
            sections: [
                {
                    heading: "Flex class-ներ",
                    table: {
                        head: ["Class", "CSS"],
                        rows: [
                            ["`flex`", "display: flex"],
                            ["`flex-col`", "flex-direction: column"],
                            ["`justify-between`, `justify-center`", "justify-content"],
                            ["`items-center`", "align-items"],
                            ["`gap-4`", "gap"],
                            ["`flex-1`, `flex-wrap`, `shrink-0`", "item-ների կառավարում"],
                        ],
                    },
                    examples: [
                        ex("Navbar", `<nav class="flex justify-between items-center px-6 py-3 bg-zinc-900 text-yellow-400">
  <b>⚡ Outlaw</b>
  <div class="flex gap-4 text-zinc-300">
    <a>Գլխավոր</a><a>Դասեր</a><a>Կապ</a>
  </div>
</nav>`, 80),
                    ],
                },
            ],
        },
        {
            title: "Grid",
            sections: [
                {
                    heading: "Grid class-ներ",
                    bullets: [
                        "`grid grid-cols-3 gap-4` — 3 սյուն։",
                        "`col-span-2`, `row-span-2` — մի քանի բջիջ։",
                        "`grid-cols-[200px_1fr]` — կամայական սյուներ։",
                    ],
                    examples: [
                        ex("Grid", `<div class="grid grid-cols-3 gap-3 p-4">
  <div class="col-span-2 bg-yellow-400 p-4 rounded">col-span-2</div>
  <div class="bg-yellow-300 p-4 rounded">1</div>
  <div class="bg-yellow-300 p-4 rounded">2</div>
  <div class="bg-yellow-300 p-4 rounded">3</div>
  <div class="bg-yellow-300 p-4 rounded">4</div>
</div>`, 150),
                    ],
                },
            ],
        },
        {
            title: "Կենտրոնացում և dashboard layout",
            sections: [
                {
                    heading: "Կատարյալ կենտրոն",
                    bullets: ["`flex items-center justify-center` կամ `grid place-items-center`։"],
                    examples: [
                        ex("Dashboard", `<div class="grid grid-cols-[120px_1fr] h-[220px]">
  <aside class="bg-zinc-900 text-yellow-400 p-4">Menu</aside>
  <main class="p-4 grid grid-cols-2 gap-3 bg-zinc-100">
    <div class="bg-white rounded-xl shadow grid place-items-center">Users 120</div>
    <div class="bg-white rounded-xl shadow grid place-items-center">Sales 45</div>
    <div class="col-span-2 bg-white rounded-xl shadow grid place-items-center">Chart</div>
  </main>
</div>`, 240),
                    ],
                },
            ],
        },
    ],
    assignment: {
        title: "Ապրանքների Էջ",
        steps: [
            "Վերևում navbar `flex justify-between`-ով։",
            "Ներքևում 6 ապրանքի քարտ `grid grid-cols-3 gap-4`-ով։",
            "Ամեն քարտում նկարի տեղ, անուն, գին և կոճակ։",
        ],
        tw: true,
        previewHeight: 380,
        preview: `<nav class="flex justify-between items-center px-6 py-3 bg-zinc-900 text-yellow-400"><b>⚡ Shop</b><span>🛒 3</span></nav><div class="grid grid-cols-3 gap-4 p-4">${Array.from({ length: 6 }, (_, i) => `<div class="rounded-xl border p-3"><div class="h-16 rounded-lg bg-gradient-to-br from-yellow-300 to-orange-400"></div><p class="mt-2 font-semibold">Ապրանք ${i + 1}</p><p class="text-zinc-500 text-sm">${(i + 1) * 3000}֏</p></div>`).join("")}</div>`,
    },
};

export const day32 = {
    day: 32,
    title: "Responsive Class-ներ և Modal",
    topics: [
        {
            title: "Breakpoint-ներ",
            intro: "Tailwind-ը mobile-first է. առանց prefix class-ը աշխատում է բոլոր էկրաններին, իսկ prefix-ով՝ այդ չափից մեծերին։",
            sections: [
                {
                    heading: "Prefix-ներ",
                    table: {
                        head: ["Prefix", "Նվազագույն լայնություն"],
                        rows: [
                            ["`sm:`", "640px"],
                            ["`md:`", "768px"],
                            ["`lg:`", "1024px"],
                            ["`xl:`", "1280px"],
                            ["`2xl:`", "1536px"],
                        ],
                    },
                    examples: [
                        ex("Responsive Grid", `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4">
  <div class="bg-yellow-400 p-4 rounded">1</div>
  <div class="bg-yellow-400 p-4 rounded">2</div>
  <div class="bg-yellow-400 p-4 rounded">3</div>
  <div class="bg-yellow-400 p-4 rounded">4</div>
</div>`, 120, ["հեռախոս — 1", "sm — 2", "lg — 4"]),
                    ],
                },
            ],
        },
        {
            title: "Թաքցնել և ցուցադրել",
            sections: [
                {
                    heading: "hidden md:flex",
                    bullets: [
                        "`hidden md:flex` — հեռախոսում թաքնված է, համակարգչում երևում է (desktop մենյու)։",
                        "`md:hidden` — միայն հեռախոսում (burger կոճակ)։",
                        "Նույն ձևով է աշխատում Outlaw Coding-ի header-ը։",
                    ],
                    examples: [
                        ex("Responsive Nav", `<nav class="flex justify-between items-center px-4 py-3 bg-zinc-900 text-yellow-400">
  <b>⚡ Outlaw</b>
  <div class="hidden sm:flex gap-4"><a>Դասեր</a><a>Կապ</a></div>
  <button class="sm:hidden text-2xl">☰</button>
</nav>`, 80),
                    ],
                },
            ],
        },
        {
            title: "Modal պատուհան",
            sections: [
                {
                    heading: "Modal-ի կառուցվածքը",
                    bullets: [
                        "Ֆոն՝ `fixed inset-0 bg-black/60` — ծածկում է ամբողջ էկրանը։",
                        "Կենտրոն՝ `flex items-center justify-center`։",
                        "Պատուհան՝ `bg-white rounded-2xl p-6 max-w-sm w-full`։",
                        "Բացել/փակել՝ JavaScript-ով `hidden` class-ը ավելացնելով կամ հանելով (կսովորենք JS բաժնում)։",
                    ],
                    examples: [
                        ex("Modal", `<div class="fixed inset-0 bg-black/60 flex items-center justify-center p-4">
  <div class="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
    <h3 class="text-xl font-bold">Ջնջե՞լ ֆայլը</h3>
    <p class="mt-2 text-zinc-600">Այս գործողությունը հնարավոր չէ հետ բերել։</p>
    <div class="mt-5 flex justify-end gap-2">
      <button class="px-4 py-2 rounded-lg bg-zinc-200">Չեղարկել</button>
      <button class="px-4 py-2 rounded-lg bg-red-600 text-white">Ջնջել</button>
    </div>
  </div>
</div>`, 260),
                    ],
                },
            ],
        },
    ],
    assignment: {
        title: "Responsive Header + Modal",
        steps: [
            "Header՝ desktop մենյու `hidden md:flex` և burger `md:hidden`։",
            "Hero բաժին, որտեղ տեքստը հեռախոսում `text-3xl`, իսկ `md:text-6xl`։",
            "«Գրանցվել» կոճակի համար ստեղծիր modal ձևով։",
        ],
        tw: true,
        previewHeight: 320,
        preview: `<div class="relative h-[300px] bg-zinc-900"><nav class="flex justify-between items-center px-4 py-3 text-yellow-400"><b>⚡ Outlaw</b><div class="hidden sm:flex gap-4 text-zinc-300"><a>Դասեր</a><a>Կապ</a></div><button class="sm:hidden text-2xl">☰</button></nav><h1 class="px-4 mt-6 text-3xl md:text-6xl font-black text-white">Սովորիր կոդ</h1><div class="absolute inset-0 bg-black/60 flex items-center justify-center"><div class="bg-white rounded-2xl p-5 w-64"><h3 class="font-bold text-lg">Գրանցում</h3><input class="mt-3 w-full border rounded-lg px-3 py-2" placeholder="Email"><button class="mt-3 w-full py-2 rounded-lg bg-yellow-400 font-bold">Գրանցվել</button></div></div></div>`,
    },
};

export const day33 = {
    day: 33,
    title: "Կարգավորումներ, Ֆունկցիաներ և Directive-ներ",
    topics: [
        {
            title: "@theme՝ սեփական գույներ և տառատեսակներ",
            intro: "Tailwind v4-ում կարգավորումները գրվում են անմիջապես CSS-ում՝ `@theme` directive-ով (v3-ում դա `tailwind.config.js` ֆայլն էր)։",
            sections: [
                {
                    heading: "Սեփական թեմա",
                    examples: [
                        {
                            title: "@theme",
                            file: "src/index.css",
                            lang: "css",
                            code: `@import "tailwindcss";

@theme {
  --color-outlaw: #facc15;
  --color-night: #0a0a0a;
  --font-display: "Noto Sans Armenian", sans-serif;
}`,
                        },
                    ],
                    bullets: [
                        "Հիմա կարող ես գրել `bg-outlaw`, `text-night`, `font-display`։",
                    ],
                },
            ],
        },
        {
            title: "@apply և @layer",
            sections: [
                {
                    heading: "Կրկնվող class-ների խմբավորում",
                    bullets: [
                        "Եթե նույն 10 class-ը կրկնվում է ամեն կոճակի վրա, կարող ես ստեղծել սեփական class `@apply`-ով։",
                        "Օգտագործիր չափավոր. React-ում ավելի լավ է ստեղծել `<Button>` կոմպոնենտ։",
                    ],
                    examples: [
                        {
                            title: "@apply",
                            file: "src/index.css",
                            lang: "css",
                            code: `@layer components {
  .btn-outlaw {
    @apply px-4 py-2 rounded-full bg-yellow-400 font-bold transition hover:bg-yellow-500;
  }
}`,
                        },
                    ],
                },
            ],
        },
        {
            title: "Dark mode, group և peer",
            sections: [
                {
                    heading: "Օգտակար հնարավորություններ",
                    bullets: [
                        "`dark:bg-zinc-900` — ոճ մուգ ռեժիմի համար։",
                        "`group` + `group-hover:` — երեխան փոխվում է, երբ մկնիկը ծնողի վրա է։",
                        "`peer` + `peer-checked:` — element-ը փոխվում է հարևան checkbox-ի վիճակից։",
                    ],
                    examples: [
                        ex("Group Hover", `<div class="group m-4 p-5 rounded-2xl border-2 border-zinc-200 transition hover:border-yellow-400 w-64">
  <h3 class="font-bold transition group-hover:text-yellow-600">Դաս 1</h3>
  <p class="text-zinc-500">Մկնիկը բեր քարտի վրա</p>
  <span class="inline-block mt-2 transition group-hover:translate-x-2">→</span>
</div>`, 160),
                    ],
                    tip: "Փորձիր `group`-ը. սա այն էֆեկտն է, որը տեսնում ես ժամանակակից կայքերի քարտերում։",
                },
            ],
        },
    ],
    assignment: {
        title: "Սեփական Դիզայն Համակարգ",
        steps: [
            "`@theme`-ում ավելացրու 3 գույն և 1 տառատեսակ։",
            "`@apply`-ով ստեղծիր `.btn-primary` և `.card` class-ներ։",
            "Ստեղծիր քարտեր `group-hover` էֆեկտով։",
        ],
    },
};
