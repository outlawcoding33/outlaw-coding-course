// Tailwind CSS — Օր 34–35 (նախագծեր)

const ex = (title, code, outputHeight = 300) => ({ title, file: "index.html", code, output: true, tw: true, outputHeight });

const P_NAV = `<nav class="flex justify-between items-center px-6 py-4 bg-zinc-950 text-white">
  <b class="text-yellow-400 text-xl">Աննա.dev</b>
  <div class="hidden sm:flex gap-6 text-zinc-300">
    <a class="hover:text-yellow-400" href="#about">Իմ մասին</a>
    <a class="hover:text-yellow-400" href="#projects">Նախագծեր</a>
    <a class="hover:text-yellow-400" href="#contact">Կապ</a>
  </div>
</nav>`;

const P_HERO = `<section class="bg-zinc-950 text-white px-6 py-16 grid md:grid-cols-2 gap-8 items-center">
  <div>
    <p class="text-yellow-400 font-semibold">Բարև, ես</p>
    <h1 class="text-4xl md:text-6xl font-black">Աննա Պետրոսյան</h1>
    <p class="mt-4 text-zinc-400">Frontend developer, ով սիրում է գեղեցիկ և արագ կայքեր։</p>
    <a href="#projects" class="inline-block mt-6 px-6 py-3 rounded-full bg-yellow-400 text-black font-bold transition hover:-translate-y-1">Տեսնել աշխատանքները</a>
  </div>
  <div class="w-48 h-48 md:w-64 md:h-64 mx-auto rounded-full bg-gradient-to-br from-yellow-300 to-orange-500 ring-8 ring-yellow-400/20"></div>
</section>`;

const P_PROJECTS = `<section id="projects" class="px-6 py-12 bg-zinc-100">
  <h2 class="text-3xl font-bold text-center">Նախագծեր</h2>
  <div class="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
    <div class="group bg-white rounded-2xl overflow-hidden shadow transition hover:shadow-xl">
      <div class="h-32 bg-gradient-to-br from-sky-400 to-indigo-500 transition group-hover:scale-105"></div>
      <div class="p-4"><h3 class="font-bold">Եղանակի App</h3><p class="text-sm text-zinc-500">JavaScript · API</p></div>
    </div>
    <div class="group bg-white rounded-2xl overflow-hidden shadow transition hover:shadow-xl">
      <div class="h-32 bg-gradient-to-br from-pink-400 to-rose-500 transition group-hover:scale-105"></div>
      <div class="p-4"><h3 class="font-bold">Online Shop</h3><p class="text-sm text-zinc-500">React · Tailwind</p></div>
    </div>
    <div class="group bg-white rounded-2xl overflow-hidden shadow transition hover:shadow-xl">
      <div class="h-32 bg-gradient-to-br from-emerald-400 to-teal-500 transition group-hover:scale-105"></div>
      <div class="p-4"><h3 class="font-bold">Landing Page</h3><p class="text-sm text-zinc-500">HTML · CSS</p></div>
    </div>
  </div>
</section>`;

const P_SKILLS = `<section id="about" class="px-6 py-12 bg-white text-center">
  <h2 class="text-3xl font-bold">Հմտություններ</h2>
  <div class="mt-6 flex flex-wrap justify-center gap-3">
    <span class="px-4 py-2 rounded-full bg-orange-100 text-orange-700 font-semibold">HTML</span>
    <span class="px-4 py-2 rounded-full bg-sky-100 text-sky-700 font-semibold">CSS</span>
    <span class="px-4 py-2 rounded-full bg-yellow-100 text-yellow-700 font-semibold">JavaScript</span>
    <span class="px-4 py-2 rounded-full bg-cyan-100 text-cyan-700 font-semibold">React</span>
    <span class="px-4 py-2 rounded-full bg-teal-100 text-teal-700 font-semibold">Tailwind</span>
  </div>
</section>`;

const P_FOOTER = `<footer id="contact" class="px-6 py-10 bg-zinc-950 text-center text-zinc-400">
  <h2 class="text-2xl font-bold text-white">Եկեք աշխատենք միասին</h2>
  <a href="#" class="inline-block mt-4 text-yellow-400 text-lg hover:underline">anna@example.com</a>
  <p class="mt-6 text-sm">© 2026 Աննա.dev</p>
</footer>`;

const PORTFOLIO = [P_NAV, P_HERO, P_SKILLS, P_PROJECTS, P_FOOTER].join("\n");

export const day34 = {
    day: 34,
    title: "Tailwind Նախագիծ — Պորտֆոլիո Կայք",
    topics: [
        {
            title: "Navbar և Hero",
            intro: "Պորտֆոլիոն քո առցանց ռեզյումեն է։ Ստեղծում ենք այն միայն Tailwind-ով։",
            sections: [
                {
                    heading: "Կառուցվածքը",
                    bullets: [
                        "Navbar → Hero → Հմտություններ → Նախագծեր → Կապ։",
                        "Hero-ում՝ `grid md:grid-cols-2`, որ հեռախոսում լինի մեկ սյուն։",
                        "Վերնագիր՝ `text-4xl md:text-6xl`։",
                    ],
                    examples: [ex("Navbar + Hero", `${P_NAV}\n${P_HERO}`, 460)],
                },
            ],
        },
        {
            title: "Հմտություններ և նախագծեր",
            sections: [
                {
                    heading: "Badge-եր և քարտեր",
                    bullets: [
                        "Հմտությունները՝ `flex flex-wrap gap-3` և կլոր «pill»-եր։",
                        "Նախագծերի քարտերը՝ `group` + `group-hover:scale-105`։",
                        "Grid՝ `sm:grid-cols-2 lg:grid-cols-3`։",
                    ],
                    examples: [ex("Skills + Projects", `${P_SKILLS}\n${P_PROJECTS}`, 520)],
                },
            ],
        },
        {
            title: "Footer և ամբողջական կոդ",
            sections: [
                {
                    heading: "Ամբողջ պորտֆոլիոն",
                    examples: [ex("Portfolio", PORTFOLIO, 620)],
                    tip: "Փոխիր անունը, գույները և նախագծերը քո սեփականով, հետո հրապարակիր GitHub Pages-ում (Օր 26)։",
                },
            ],
        },
    ],
    assignment: {
        title: "Քո Պորտֆոլիոն",
        steps: [
            "Ստեղծիր պորտֆոլիո քո տվյալներով և նախագծերով (Օր 7, 23, 25)։",
            "Ստուգիր 3 էկրանի չափով։",
            "Push արա GitHub և միացրու Pages-ը։",
        ],
        tw: true,
        previewHeight: 620,
        preview: PORTFOLIO,
    },
};

const L_HERO = `<header class="bg-gradient-to-br from-zinc-950 via-zinc-900 to-yellow-900 text-white">
  <nav class="flex justify-between items-center px-6 py-4">
    <b class="text-xl">☕ Outlaw Coffee</b>
    <a href="#order" class="px-4 py-2 rounded-full border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black transition">Պատվիրել</a>
  </nav>
  <div class="px-6 py-16 text-center max-w-2xl mx-auto">
    <h1 class="text-4xl md:text-6xl font-black leading-tight">Լավագույն սուրճը <span class="text-yellow-400">Երևանում</span></h1>
    <p class="mt-4 text-zinc-300">Թարմ բոված հատիկներ, հարմարավետ միջավայր և արագ առաքում։</p>
    <div class="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
      <a href="#menu" class="px-6 py-3 rounded-full bg-yellow-400 text-black font-bold hover:bg-yellow-300">Մենյու</a>
      <a href="#order" class="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20">Առաքում</a>
    </div>
  </div>
</header>`;

const L_FEATURES = `<section id="menu" class="px-6 py-14 bg-white">
  <h2 class="text-3xl font-bold text-center">Ինչու ընտրել մեզ</h2>
  <div class="mt-10 grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
    <div class="p-6 rounded-2xl bg-yellow-50 text-center"><div class="text-4xl">🌱</div><h3 class="mt-3 font-bold text-lg">Բնական</h3><p class="text-zinc-500">100% արաբիկա</p></div>
    <div class="p-6 rounded-2xl bg-yellow-50 text-center"><div class="text-4xl">⚡</div><h3 class="mt-3 font-bold text-lg">Արագ</h3><p class="text-zinc-500">Առաքում 30 րոպեում</p></div>
    <div class="p-6 rounded-2xl bg-yellow-50 text-center"><div class="text-4xl">💛</div><h3 class="mt-3 font-bold text-lg">Սիրով</h3><p class="text-zinc-500">Ամեն բաժակ՝ ձեռքով</p></div>
  </div>
</section>`;

const L_PRICING = `<section class="px-6 py-14 bg-zinc-100">
  <h2 class="text-3xl font-bold text-center">Մենյու</h2>
  <div class="mt-8 max-w-md mx-auto divide-y divide-zinc-300 bg-white rounded-2xl shadow">
    <div class="flex justify-between p-4"><span>Էսպրեսո</span><b>700֏</b></div>
    <div class="flex justify-between p-4"><span>Կապուչինո</span><b>1200֏</b></div>
    <div class="flex justify-between p-4"><span>Լատտե</span><b>1300֏</b></div>
    <div class="flex justify-between p-4"><span>Հայկական սուրճ</span><b>600֏</b></div>
  </div>
</section>`;

const L_CTA = `<section id="order" class="px-6 py-14 bg-yellow-400 text-center">
  <h2 class="text-3xl font-black">Պատվիրիր հիմա և ստացիր 20% զեղչ</h2>
  <form class="mt-6 flex flex-col sm:flex-row gap-3 justify-center max-w-lg mx-auto">
    <input class="flex-1 px-4 py-3 rounded-full outline-none focus:ring-4 focus:ring-black/20" placeholder="Հեռախոսահամար">
    <button type="button" class="px-6 py-3 rounded-full bg-black text-yellow-400 font-bold hover:bg-zinc-800">Պատվիրել</button>
  </form>
</section>
<footer class="px-6 py-6 bg-zinc-950 text-zinc-500 text-center text-sm">© 2026 Outlaw Coffee · Երևան</footer>`;

const LANDING = [L_HERO, L_FEATURES, L_PRICING, L_CTA].join("\n");

export const day35 = {
    day: 35,
    title: "Tailwind Նախագիծ — Landing Էջ",
    topics: [
        {
            title: "Hero գրադիենտով",
            intro: "Ստեղծում ենք սրճարանի landing page։ Համեմատիր Օր 24–25-ի CSS տարբերակի հետ և տես, թե որքան ավելի արագ է Tailwind-ով։",
            sections: [
                {
                    heading: "Hero",
                    bullets: [
                        "`bg-gradient-to-br from-... via-... to-...` — եռագույն գրադիենտ։",
                        "Կոճակները հեռախոսում իրար տակ են, համակարգչում կողք կողքի՝ `flex-col sm:flex-row`։",
                    ],
                    examples: [ex("Hero", L_HERO, 420)],
                },
            ],
        },
        {
            title: "Առավելություններ և Մենյու",
            sections: [
                {
                    heading: "Feature քարտեր և ցուցակ",
                    bullets: [
                        "`grid md:grid-cols-3` — 3 առավելություն։",
                        "`divide-y` — գծեր ցուցակի տողերի միջև՝ առանց ամեն տողին border տալու։",
                    ],
                    examples: [ex("Features + Menu", `${L_FEATURES}\n${L_PRICING}`, 560)],
                },
            ],
        },
        {
            title: "CTA և ամբողջական էջ",
            sections: [
                {
                    heading: "Call to Action",
                    bullets: [
                        "Վառ ֆոն, մեծ վերնագիր և պարզ ձև։",
                        "Input-ին `focus:ring-4`, կոճակին hover։",
                    ],
                    examples: [ex("Full Landing", LANDING, 640)],
                    tip: "Շնորհավոր 🎉 Tailwind բաժինն ավարտված է։ Հաջորդը JavaScript-ն է, որը կայքերին կյանք կտա։",
                },
            ],
        },
    ],
    assignment: {
        title: "Քո Landing Page-ը Tailwind-ով",
        steps: [
            "Ընտրիր թեմա (մարզասրահ, գրախանութ, ստուդիա)։",
            "Hero, առավելություններ, գներ, CTA և footer բաժիններ։",
            "Ամբողջը responsive, միայն Tailwind class-ներով։",
            "Հրապարակիր GitHub Pages-ում։",
        ],
        tw: true,
        previewHeight: 640,
        preview: LANDING,
    },
};
