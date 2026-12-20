// Օր 07 — HTML Նախագիծ՝ Անձնական Բլոգ
const BLOG = `<!DOCTYPE html>
<html lang="hy">
<head>
  <meta charset="UTF-8">
  <title>Իմ Բլոգը</title>
</head>
<body>
  <header>
    <h1>Արամի Բլոգը</h1>
    <nav>
      <a href="#posts">Գրառումներ</a> |
      <a href="#about">Իմ մասին</a> |
      <a href="#contact">Կապ</a>
    </nav>
  </header>

  <main>
    <section id="posts">
      <h2>Վերջին գրառումները</h2>

      <article>
        <h3>Իմ առաջին կայքը</h3>
        <p><time datetime="2026-12-01">1 դեկտեմբեր 2026</time></p>
        <img src="https://placehold.co/400x150" alt="Կայքի նկար">
        <p>Այսօր ես ստեղծեցի իմ առաջին HTML էջը...</p>
      </article>

      <article>
        <h3>5 HTML tag, որ պետք է իմանաս</h3>
        <ul>
          <li>&lt;h1&gt; — վերնագիր</li>
          <li>&lt;p&gt; — պարբերություն</li>
          <li>&lt;a&gt; — հղում</li>
          <li>&lt;img&gt; — նկար</li>
          <li>&lt;ul&gt; — ցուցակ</li>
        </ul>
      </article>
    </section>

    <aside id="about">
      <h3>Իմ մասին</h3>
      <p>Ես սովորում եմ վեբ ծրագրավորում Outlaw Coding-ի հետ։</p>
    </aside>
  </main>

  <footer id="contact">
    <form>
      <input type="email" placeholder="Քո email-ը" required>
      <button type="submit">Բաժանորդագրվել</button>
    </form>
    <p>© 2026 Արամի Բլոգը</p>
  </footer>
</body>
</html>`;

export default {
    day: 7,
    title: "HTML Նախագիծ — Անձնական Բլոգ",
    topics: [
        {
            title: "Նախագծի պլան և կառուցվածք",
            intro: "HTML բաժնի վերջին օրն է։ Միավորում ենք այն ամենը, ինչ սովորել ենք, և ստեղծում ենք իսկական բլոգի էջ։",
            sections: [
                {
                    heading: "Ինչ ենք օգտագործելու",
                    bullets: [
                        "Օր 1–2 — վերնագրեր, պարբերություններ, տեքստի ձևավորում։",
                        "Օր 3 — հղումներ և նկարներ։",
                        "Օր 4 — ցուցակներ։",
                        "Օր 5 — բաժանորդագրման ձև։",
                        "Օր 6 — սեմանտիկ կառուցվածք։",
                    ],
                },
                {
                    heading: "Էջի սխեման",
                    text: "Նախքան կոդ գրելը, թղթի վրա նկարիր էջի բլոկները։",
                    examples: [
                        {
                            title: "Blog Structure",
                            file: "plan.html",
                            code: `<header>   → անուն + nav
<main>
  <section> → գրառումներ
    <article> × 2
  <aside>   → իմ մասին
<footer>   → ձև + ©`,
                        },
                    ],
                    tip: "Ստեղծիր `my-blog` թղթապանակ և դրա մեջ `index.html` ֆայլ։ Բացիր այն VS Code-ով։",
                },
            ],
        },
        {
            title: "Header և Navigation",
            intro: "Սկսում ենք էջի վերևից։",
            sections: [
                {
                    heading: "Հիմնական HTML կաղապար",
                    bullets: [
                        "`<!DOCTYPE html>` — բրաուզերին ասում է, որ սա HTML5 է։",
                        "`lang=\"hy\"` — էջի լեզուն հայերեն է։",
                        "`<meta charset=\"UTF-8\">` — որպեսզի հայերեն տառերը ճիշտ երևան։",
                    ],
                },
                {
                    heading: "Header-ը հղումներով",
                    bullets: [
                        "`href=\"#posts\"` — հղում նույն էջի այն մասին, որի `id`-ն `posts` է։",
                    ],
                    examples: [
                        {
                            title: "Blog Header",
                            file: "index.html",
                            code: `<header>
  <h1>Արամի Բլոգը</h1>
  <nav>
    <a href="#posts">Գրառումներ</a> |
    <a href="#about">Իմ մասին</a> |
    <a href="#contact">Կապ</a>
  </nav>
</header>`,
                            output: true,
                            outputHeight: 130,
                        },
                    ],
                },
            ],
        },
        {
            title: "Գրառումներ (Articles)",
            intro: "Բլոգի սիրտը գրառումներն են։ Ամեն գրառում առանձին `<article>` է։",
            sections: [
                {
                    heading: "Գրառման կառուցվածքը",
                    bullets: [
                        "Վերնագիր `<h3>`, ամսաթիվ `<time>`, նկար `<img>` (մի մոռացիր `alt`-ը) և տեքստ։",
                        "Երկրորդ գրառման մեջ օգտագործիր ցուցակ։",
                        "`&lt;` և `&gt;` — այսպես ենք էջում ցույց տալիս `<` և `>` նշանները։",
                    ],
                    examples: [
                        {
                            title: "Blog Post",
                            file: "index.html",
                            code: `<article>
  <h3>Իմ առաջին կայքը</h3>
  <p><time datetime="2026-12-01">1 դեկտեմբեր 2026</time></p>
  <img src="https://placehold.co/400x150" alt="Կայքի նկար">
  <p>Այսօր ես ստեղծեցի իմ առաջին HTML էջը...</p>
</article>`,
                            output: true,
                            outputHeight: 280,
                        },
                    ],
                },
            ],
        },
        {
            title: "Aside, Footer և ամբողջական կոդ",
            intro: "Ավարտում ենք էջը և նայում ամբողջ կոդին։",
            sections: [
                {
                    heading: "Ամբողջական կոդը",
                    examples: [
                        {
                            title: "Personal Blog",
                            file: "index.html",
                            code: BLOG,
                            output: BLOG,
                            outputHeight: 520,
                        },
                    ],
                },
                {
                    heading: "Ինչ հաջորդ",
                    bullets: [
                        "Փոխիր անունը, գրառումները և նկարները քո սեփականով։",
                        "Ավելացրու ևս մեկ գրառում տեսանյութով (`<video>`) կամ աղյուսակով։",
                        "Հաջորդ բաժնում՝ **CSS**, այս բլոգը կդարձնենք գեղեցիկ 🎨",
                    ],
                },
            ],
        },
    ],
    assignment: {
        title: "Քո Անձնական Բլոգը",
        steps: [
            "Կրկնիր այս օրվա 4 թեմաների քայլերը և ստեղծիր քո բլոգը։",
            "Առնվազն 3 գրառում, ամեն մեկը՝ նկարով կամ ցուցակով։",
            "Ավելացրու «Իմ մասին» բաժին և բաժանորդագրման ձև։",
            "Ստուգիր, որ բոլոր tag-երը սեմանտիկ են և ճիշտ փակված։",
        ],
        previewHeight: 560,
        preview: BLOG,
    },
};
