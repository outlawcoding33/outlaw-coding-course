// Օր 06 — HTML Սեմանտիկ Էլեմենտներ
export default {
    day: 6,
    title: "Սեմանտիկ Էլեմենտներ",
    topics: [
        {
            title: "Ի՞նչ է սեմանտիկ HTML-ը",
            intro: "Սեմանտիկ (իմաստային) tag-ը իր անունով ասում է, թե ինչ բովանդակություն ունի։",
            sections: [
                {
                    heading: "Սեմանտիկ vs ոչ սեմանտիկ",
                    bullets: [
                        "Ոչ սեմանտիկ՝ `<div>`, `<span>`։ Դրանք ոչինչ չեն ասում բովանդակության մասին։",
                        "Սեմանտիկ՝ `<header>`, `<nav>`, `<article>`, `<footer>`։ Անունից արդեն պարզ է, թե ինչ կա ներսում։",
                    ],
                    examples: [
                        {
                            title: "Div vs Semantic",
                            file: "compare.html",
                            code: `<!-- Ոչ սեմանտիկ -->
<div class="header">...</div>
<div class="menu">...</div>

<!-- Սեմանտիկ -->
<header>...</header>
<nav>...</nav>`,
                        },
                    ],
                },
                {
                    heading: "Ինչու է սա կարևոր",
                    bullets: [
                        "**SEO** — Google-ը ավելի լավ է հասկանում էջը և ավելի բարձր է ցույց տալիս։",
                        "**Accessibility** — screen reader-ները օգնում են տեսողության խնդիրներ ունեցող մարդկանց արագ գտնել մենյուն կամ հիմնական տեքստը։",
                        "**Կոդի ընթեռնելիություն** — քեզ և թիմին ավելի հեշտ է հասկանալ կառուցվածքը։",
                    ],
                },
            ],
        },
        {
            title: "header, nav, main, footer",
            intro: "Գրեթե ամեն կայք ունի նույն հիմնական «կմախքը»։",
            sections: [
                {
                    heading: "Էջի հիմնական մասերը",
                    table: {
                        head: ["Tag", "Ինչ է պարունակում"],
                        rows: [
                            ["`<header>`", "Լոգո, կայքի անուն, երբեմն մենյու"],
                            ["`<nav>`", "Նավիգացիոն հղումներ"],
                            ["`<main>`", "Էջի հիմնական, եզակի բովանդակությունը (մեկ էջում միայն մեկ հատ)"],
                            ["`<footer>`", "Կոնտակտներ, հեղինակային իրավունք, լրացուցիչ հղումներ"],
                        ],
                    },
                    examples: [
                        {
                            title: "Page Skeleton",
                            file: "layout.html",
                            code: `<header>
  <h1>⚡ Outlaw Coding</h1>
  <nav>
    <a href="#">Գլխավոր</a> |
    <a href="#">Դասեր</a> |
    <a href="#">Կապ</a>
  </nav>
</header>
<main>
  <p>Բարի գալուստ։</p>
</main>
<footer>
  <p>© 2026 Outlaw Coding</p>
</footer>`,
                            output: true,
                            outputHeight: 210,
                        },
                    ],
                },
            ],
        },
        {
            title: "section, article, aside",
            intro: "`<main>`-ի ներսում բովանդակությունը բաժանում ենք ավելի փոքր իմաստային մասերի։",
            sections: [
                {
                    heading: "Տարբերությունները",
                    bullets: [
                        "`<section>` — թեմատիկ բաժին, սովորաբար ունի իր վերնագիրը (օր՝ «Մեր ծառայությունները»)։",
                        "`<article>` — ինքնուրույն բովանդակություն, որը կարելի է առանձին կարդալ (բլոգի գրառում, նորություն, մեկնաբանություն)։",
                        "`<aside>` — կողքի լրացուցիչ ինֆո (sidebar, գովազդ, «Կարդա նաև»)։",
                    ],
                    examples: [
                        {
                            title: "Article & Aside",
                            file: "blog.html",
                            code: `<main>
  <section>
    <h2>Վերջին գրառումները</h2>
    <article>
      <h3>Ինչու սովորել HTML</h3>
      <p>HTML-ը ամեն կայքի հիմքն է...</p>
    </article>
  </section>
  <aside>
    <h4>Կարդա նաև</h4>
    <p>CSS-ի առաջին քայլերը</p>
  </aside>
</main>`,
                            output: true,
                            outputHeight: 250,
                        },
                    ],
                    tip: "Հարցրու քեզ՝ «Այս մասը կարո՞ղ է առանձին հրապարակվել»։ Եթե այո՝ `<article>`, եթե ոչ՝ `<section>`։",
                },
            ],
        },
        {
            title: "figure, time, mark և SEO",
            intro: "Կան նաև փոքր սեմանտիկ tag-եր, որոնք բովանդակությանը ավելի հստակ իմաստ են տալիս։",
            sections: [
                {
                    heading: "<figure> և <figcaption>",
                    bullets: [
                        "`<figure>` — նկար, դիագրամ կամ կոդի օրինակ, որը կապված է տեքստի հետ։",
                        "`<figcaption>` — դրա նկարագրությունը։",
                    ],
                    examples: [
                        {
                            title: "Figure",
                            file: "figure.html",
                            code: `<figure>
  <img src="https://placehold.co/240x120" alt="Օրինակ նկար">
  <figcaption>Նկար 1. Կայքի դիզայնը</figcaption>
</figure>`,
                            output: true,
                            outputHeight: 200,
                        },
                    ],
                },
                {
                    heading: "<time>, <mark>, <address>",
                    bullets: [
                        "`<time datetime=\"2026-12-20\">` — ամսաթիվ, որը մեքենաները ճիշտ են հասկանում։",
                        "`<mark>` — ընդգծված (դեղին ֆոնով) տեքստ։",
                        "`<address>` — կոնտակտային տվյալներ։",
                    ],
                    examples: [
                        {
                            title: "Small Semantic Tags",
                            file: "meta.html",
                            code: `<p>Հրապարակվել է <time datetime="2026-12-20">20 դեկտեմբերի</time></p>
<p>Այսօր սովորում ենք <mark>սեմանտիկ HTML</mark>։</p>
<address>Երևան, Հայաստան</address>`,
                            output: true,
                            outputHeight: 130,
                        },
                    ],
                },
            ],
        },
    ],
    assignment: {
        title: "Վերակառուցիր Նորությունների Էջը",
        steps: [
            "Ստեղծիր `<header>` կայքի անունով և `<nav>` մենյուով։",
            "`<main>`-ի մեջ ավելացրու `<section>` «Նորություններ» վերնագրով։",
            "Ներսում գրիր 2 `<article>`, ամեն մեկը՝ վերնագրով, `<time>`-ով և տեքստով։",
            "Կողքին ավելացրու `<aside>` «Թոփ թեմաներ» ցուցակով։",
            "Վերջում՝ `<footer>` հեղինակային իրավունքով։",
        ],
        previewHeight: 470,
        preview: `<header style="border-bottom:2px solid #facc15">
  <h1>Outlaw News</h1>
  <nav><a href="#">Գլխավոր</a> | <a href="#">Տեխնոլոգիա</a> | <a href="#">Կապ</a></nav>
</header>
<main style="display:flex;gap:24px">
  <section style="flex:3">
    <h2>Նորություններ</h2>
    <article><h3>React 20-ը թողարկվեց</h3><time datetime="2026-12-18">18.12.2026</time><p>Նոր տարբերակը ավելի արագ է...</p></article>
    <article><h3>HTML-ը դեռ #1 է</h3><time datetime="2026-12-19">19.12.2026</time><p>Բոլոր կայքերը սկսվում են HTML-ից...</p></article>
  </section>
  <aside style="flex:1;background:#fef9c3;padding:8px 12px">
    <h4>Թոփ թեմաներ</h4>
    <ul><li>HTML</li><li>CSS</li><li>JavaScript</li></ul>
  </aside>
</main>
<footer><p>© 2026 Outlaw Coding</p></footer>`,
    },
};
