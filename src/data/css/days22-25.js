// CSS — Օր 22–25 (Քվիզ և նախագծեր)

export const day22 = {
    day: 22,
    title: "HTML/CSS Քվիզ",
    topics: [
        {
            title: "HTML Քվիզ",
            intro: "Ընտրիր ճիշտ պատասխանը։ Սխալի դեպքում կտեսնես բացատրություն։",
            sections: [
                {
                    heading: "10 հարց HTML-ից",
                    quiz: [
                        { q: "Ո՞ր tag-ն է ամենամեծ վերնագիրը", options: ["`<h6>`", "`<h1>`", "`<head>`", "`<header>`"], answer: 1 },
                        { q: "Ո՞ր attribute-ն է պարտադիր `<img>`-ի համար՝ accessibility-ի համար", options: ["`title`", "`src` միայն", "`alt`", "`width`"], answer: 2, why: "`alt`-ը նկարագրում է նկարը screen reader-ների համար և ցույց է տրվում, եթե նկարը չբեռնվի։" },
                        { q: "Ո՞րն է համարակալված ցուցակը", options: ["`<ul>`", "`<ol>`", "`<dl>`", "`<li>`"], answer: 1 },
                        { q: "Աղյուսակի վերնագրի բջիջը՝", options: ["`<td>`", "`<tr>`", "`<th>`", "`<thead>`"], answer: 2 },
                        { q: "Ո՞ր input type-ն է թաքցնում գրածը", options: ["`hidden`", "`secret`", "`password`", "`text`"], answer: 2 },
                        { q: "Ինչպե՞ս բացել հղումը նոր tab-ում", options: ["`target=\"_blank\"`", "`new=\"tab\"`", "`href=\"_new\"`", "`open=\"true\"`"], answer: 0 },
                        { q: "Ո՞ր tag-ն է սեմանտիկ", options: ["`<div>`", "`<span>`", "`<article>`", "`<b>`"], answer: 2 },
                        { q: "`<label for=\"x\">`-ը կապվում է input-ի հետ ըստ՝", options: ["`name`-ի", "`id`-ի", "`class`-ի", "`type`-ի"], answer: 1 },
                        { q: "Ո՞րն է inline element", options: ["`<p>`", "`<div>`", "`<span>`", "`<section>`"], answer: 2 },
                        { q: "Մեկ էջում քանի՞ `<main>` պետք է լինի", options: ["0", "1", "2", "Անսահմանափակ"], answer: 1 },
                    ],
                },
            ],
        },
        {
            title: "CSS Քվիզ",
            intro: "Հիմա ստուգենք CSS-ի գիտելիքները։",
            sections: [
                {
                    heading: "10 հարց CSS-ից",
                    quiz: [
                        { q: "Ինչպե՞ս ընտրել `class=\"card\"`", options: ["`#card`", "`.card`", "`card`", "`*card`"], answer: 1 },
                        { q: "Box model-ում ո՞րն է ներքին տարածությունը", options: ["margin", "border", "padding", "outline"], answer: 2 },
                        { q: "`box-sizing: border-box`-ի դեպքում width-ը ներառում է՝", options: ["Միայն content", "content + padding + border", "content + margin", "Ամեն ինչ, ներառյալ margin"], answer: 1 },
                        { q: "Ինչպե՞ս կենտրոնացնել element-ը flex ծնողի մեջ երկու ուղղությամբ", options: ["`text-align: center`", "`margin: center`", "`justify-content: center; align-items: center`", "`position: center`"], answer: 2 },
                        { q: "Որ position-ն է կպչում էկրանին scroll-ի ժամանակ", options: ["`relative`", "`absolute`", "`fixed`", "`static`"], answer: 2 },
                        { q: "Ի՞նչ է նշանակում `1fr` Grid-ում", options: ["1 պիքսել", "1 ազատ տեղի մաս", "1 տոկոս", "1 տառի չափ"], answer: 1 },
                        { q: "Ո՞րն է ամենաուժեղ selector-ը", options: ["`p`", "`.text`", "`#main`", "`*`"], answer: 2, why: "Specificity՝ ID > class > tag > *։" },
                        { q: "Ինչպե՞ս հայտարարել CSS փոփոխական", options: ["`$main: gold`", "`--main: gold`", "`var main = gold`", "`@main: gold`"], answer: 1 },
                        { q: "Ո՞ր media query-ն է աշխատում հեռախոսներում", options: ["`@media (min-width: 1200px)`", "`@media (max-width: 600px)`", "`@media print`", "`@media (orientation: tv)`"], answer: 1 },
                        { q: "Ինչպե՞ս կլորացնել անկյունները", options: ["`corner: round`", "`border-radius`", "`border-style: round`", "`radius`"], answer: 1 },
                    ],
                },
            ],
        },
        {
            title: "Գործնական մարտահրավեր",
            intro: "Քվիզից հետո՝ փոքր գործնական առաջադրանքներ։ Փորձիր անել առանց հետ նայելու։",
            sections: [
                {
                    heading: "5 փոքր խնդիր",
                    bullets: [
                        "Կենտրոնացրու div-ը էջի մեջտեղում (երեք տարբեր եղանակով՝ margin, flex, grid)։",
                        "Ստեղծիր կլոր avatar՝ `object-fit: cover` և `border-radius: 50%`։",
                        "Ստեղծիր կոճակ, որը hover-ի ժամանակ սահուն մեծանում է։",
                        "Ստեղծիր 4 քարտ, որոնք հեռախոսում 1 սյուն են, համակարգչում՝ 4։",
                        "Ստեղծիր header, որը միշտ մնում է վերևում։",
                    ],
                    tip: "Եթե խրվես, վերադարձիր տվյալ օրվա թեման։ Կրկնությունը սովորելու մայրն է 💪",
                },
            ],
        },
    ],
};

const YT_CSS = `* { box-sizing: border-box; margin: 0; }
body { font-family: Arial, sans-serif; background: #0f0f0f; color: #f1f1f1; }
.top { position: sticky; top: 0; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 10px 16px; background: #0f0f0f; }
.logo { font-weight: bold; color: #fff; }
.logo span { background: red; border-radius: 6px; padding: 0 6px; margin-right: 4px; }
.search { flex: 1; max-width: 420px; display: flex; }
.search input { flex: 1; padding: 8px 14px; border: 1px solid #333; border-radius: 999px 0 0 999px; background: #121212; color: #fff; }
.search button { padding: 0 16px; border: 1px solid #333; border-radius: 0 999px 999px 0; background: #222; color: #fff; }
.layout { display: flex; }
.side { width: 70px; padding: 8px 0; }
.side a { display: block; text-align: center; font-size: 10px; padding: 12px 0; color: #ddd; }
.grid { flex: 1; display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 16px; padding: 16px; }
.thumb { aspect-ratio: 16 / 9; border-radius: 10px; background: linear-gradient(135deg, #f59e0b, #7c3aed); position: relative; }
.time { position: absolute; right: 6px; bottom: 6px; background: rgba(0,0,0,.8); font-size: 11px; padding: 1px 4px; border-radius: 4px; }
.info { display: flex; gap: 8px; margin-top: 8px; }
.avatar { width: 32px; height: 32px; border-radius: 50%; background: gold; flex-shrink: 0; }
.title { font-size: 13px; font-weight: bold; }
.meta { font-size: 11px; color: #aaa; margin-top: 2px; }`;

const video = (t, m, d) =>
    `<div class="video">
      <div class="thumb"><span class="time">${d}</span></div>
      <div class="info">
        <div class="avatar"></div>
        <div><p class="title">${t}</p><p class="meta">Outlaw Coding · ${m}</p></div>
      </div>
    </div>`;

const YT_HTML = `<header class="top">
  <div class="logo"><span>▶</span>OutTube</div>
  <form class="search">
    <input placeholder="Որոնել">
    <button type="button">🔍</button>
  </form>
  <div class="avatar"></div>
</header>
<div class="layout">
  <nav class="side">
    <a>🏠<br>Գլխավոր</a><a>🔥<br>Թրենդ</a><a>📚<br>Գրադարան</a>
  </nav>
  <main class="grid">
    ${video("HTML 1 ժամում", "12K դիտում", "58:10")}
    ${video("CSS Flexbox", "8K դիտում", "21:45")}
    ${video("CSS Grid", "5K դիտում", "18:02")}
    ${video("JavaScript սկսնակների համար", "20K դիտում", "1:12:00")}
    ${video("React 2026", "3K դիտում", "45:30")}
    ${video("Git & GitHub", "9K դիտում", "33:12")}
  </main>
</div>`;

export const day23 = {
    day: 23,
    title: "CSS Նախագիծ — YouTube Կլոն Ինտերֆեյս",
    topics: [
        {
            title: "Կառուցվածք և Header",
            intro: "Ստեղծում ենք վիդեո հարթակի գլխավոր էջ (մեր անունով՝ OutTube)։ Կօգտագործենք Flexbox, Grid, position և responsive դիզայն։",
            sections: [
                {
                    heading: "Էջի մասերը",
                    bullets: [
                        "**Header** — լոգո, որոնման դաշտ, avatar (`position: sticky` + flex)։",
                        "**Sidebar** — ուղղահայաց մենյու ձախում։",
                        "**Grid** — վիդեոների քարտեր։",
                    ],
                },
                {
                    heading: "Header-ը Flexbox-ով",
                    bullets: [
                        "`justify-content: space-between` — լոգոն ձախ, avatar-ը աջ։",
                        "Որոնման դաշտին `flex: 1` և `max-width`, որ ձգվի, բայց չափից շատ չմեծանա։",
                    ],
                    examples: [
                        {
                            title: "Header",
                            file: "style.css",
                            lang: "css",
                            code: `.top {
  position: sticky;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 16px;
}
.search { flex: 1; max-width: 420px; display: flex; }`,
                        },
                    ],
                },
            ],
        },
        {
            title: "Վիդեո քարտեր Grid-ով",
            sections: [
                {
                    heading: "Thumbnail և aspect-ratio",
                    bullets: [
                        "`aspect-ratio: 16 / 9` — thumbnail-ը միշտ վիդեոյի համամասնությամբ է։",
                        "Տևողությունը `position: absolute`-ով thumbnail-ի ներքևի աջ անկյունում։",
                        "Grid՝ `repeat(auto-fill, minmax(180px, 1fr))`, որ ինքն իրեն լինի responsive։",
                    ],
                    examples: [
                        {
                            title: "Video Card",
                            html: `<div class="video" style="width:240px">
  <div class="thumb"><span class="time">12:30</span></div>
  <div class="info">
    <div class="avatar"></div>
    <div>
      <p class="title">CSS Grid 15 րոպեում</p>
      <p class="meta">Outlaw Coding · 5K դիտում</p>
    </div>
  </div>
</div>`,
                            css: YT_CSS,
                            outputHeight: 230,
                        },
                    ],
                },
            ],
        },
        {
            title: "Ամբողջական կոդ",
            sections: [
                {
                    heading: "OutTube",
                    examples: [
                        {
                            title: "YouTube Clone UI",
                            html: YT_HTML,
                            css: YT_CSS,
                            outputHeight: 520,
                        },
                    ],
                    tip: "Փոխիր գրադիենտները իսկական նկարներով (`<img>` + `object-fit: cover`) և ավելացրու hover էֆեկտ քարտերին։",
                },
            ],
        },
    ],
    assignment: {
        title: "Քո OutTube-ը",
        steps: [
            "Կրկնիր ինտերֆեյսը ինքնուրույն, առանց պատճենելու։",
            "Ավելացրու կատեգորիաների «chips» շարք grid-ի վերևում (flex + overflow-x: auto)։",
            "Հեռախոսում թաքցրու sidebar-ը (`display: none` media query-ով)։",
        ],
        previewHeight: 520,
        preview: `<style>${YT_CSS}</style>${YT_HTML}`,
    },
};

const LANDING_CSS = `* { box-sizing: border-box; margin: 0; }
:root { --main: #facc15; --dark: #0a0a0a; }
body { font-family: Arial, sans-serif; color: #18181b; }
.nav { display: flex; justify-content: space-between; align-items: center; padding: 14px 24px; background: var(--dark); color: var(--main); }
.nav ul { display: flex; gap: 18px; list-style: none; padding: 0; }
.nav a { color: #eee; text-decoration: none; }
.btn { display: inline-block; padding: 10px 20px; border-radius: 999px; background: var(--main); color: var(--dark); font-weight: bold; text-decoration: none; transition: .3s; }
.btn:hover { transform: translateY(-3px); box-shadow: 0 6px 18px rgba(250,204,21,.5); }
.hero { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 24px; padding: 48px 24px; background: linear-gradient(135deg, #0a0a0a, #3f3f46); color: #fff; }
.hero h1 { font-size: clamp(1.8rem, 4vw, 2.8rem); color: var(--main); margin-bottom: 12px; }
.hero p { margin-bottom: 20px; color: #ddd; }
.hero-img { aspect-ratio: 4 / 3; border-radius: 20px; background: radial-gradient(circle, var(--main), #92400e); }
.services { padding: 40px 24px; text-align: center; }
.services h2 { margin-bottom: 20px; }
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; }
.card { padding: 20px; border-radius: 16px; border: 2px solid #eee; transition: .3s; }
.card:hover { border-color: var(--main); transform: translateY(-4px); }
.card .icon { font-size: 32px; }
@media (max-width: 640px) {
  .hero { grid-template-columns: 1fr; }
  .nav ul { display: none; }
}`;

const LANDING_TOP = `<nav class="nav">
  <b>⚡ Outlaw Studio</b>
  <ul><li><a href="#">Գլխավոր</a></li><li><a href="#">Ծառայություններ</a></li><li><a href="#">Կապ</a></li></ul>
</nav>
<section class="hero">
  <div>
    <h1>Ստեղծում ենք կայքեր, որոնք վաճառում են</h1>
    <p>Ժամանակակից դիզայն, արագ աշխատանք և responsive էջեր ձեր բիզնեսի համար։</p>
    <a class="btn" href="#">Սկսել հիմա</a>
  </div>
  <div class="hero-img"></div>
</section>
<section class="services">
  <h2>Մեր ծառայությունները</h2>
  <div class="cards">
    <div class="card"><div class="icon">🎨</div><h3>Դիզայն</h3><p>UI/UX, որը գրավում է</p></div>
    <div class="card"><div class="icon">💻</div><h3>Ծրագրավորում</h3><p>HTML, CSS, React</p></div>
    <div class="card"><div class="icon">📱</div><h3>Responsive</h3><p>Բոլոր էկրանների համար</p></div>
  </div>
</section>`;

export const day24 = {
    day: 24,
    title: "CSS Նախագիծ — Navbar, Hero և Services",
    topics: [
        {
            title: "Navbar",
            intro: "Երկու օրում ստեղծում ենք ամբողջական landing page։ Այսօր՝ վերևի 3 բաժինները։",
            sections: [
                {
                    heading: "Navbar Flexbox-ով",
                    bullets: [
                        "Լոգո ձախում, `<ul>` հղումները աջում (`space-between`)։",
                        "`<ul>`-ին `display: flex; list-style: none;`։",
                        "Գույները պահում ենք `:root` փոփոխականներում։",
                    ],
                    examples: [
                        {
                            title: "Navbar",
                            html: `<nav class="nav">
  <b>⚡ Outlaw Studio</b>
  <ul><li><a href="#">Գլխավոր</a></li><li><a href="#">Ծառայություններ</a></li><li><a href="#">Կապ</a></li></ul>
</nav>`,
                            css: LANDING_CSS,
                            outputHeight: 90,
                        },
                    ],
                },
            ],
        },
        {
            title: "Hero բաժին",
            sections: [
                {
                    heading: "Երկու սյուն Grid-ով",
                    bullets: [
                        "Ձախում՝ վերնագիր, տեքստ, CTA կոճակ։ Աջում՝ նկար։",
                        "Վերնագրի չափը `clamp()`-ով, որ հեռախոսում փոքրանա։",
                        "Հեռախոսում `grid-template-columns: 1fr`։",
                    ],
                    examples: [
                        {
                            title: "Hero",
                            html: LANDING_TOP.split("<section class=\"services\">")[0],
                            css: LANDING_CSS,
                            outputHeight: 340,
                        },
                    ],
                },
            ],
        },
        {
            title: "Services բաժին",
            sections: [
                {
                    heading: "Քարտեր hover էֆեկտով",
                    bullets: [
                        "Grid `auto-fit` + `minmax(180px, 1fr)`։",
                        "Hover-ի ժամանակ քարտը բարձրանում է և border-ը դառնում է դեղին։",
                    ],
                    examples: [
                        {
                            title: "Navbar + Hero + Services",
                            html: LANDING_TOP,
                            css: LANDING_CSS,
                            outputHeight: 560,
                        },
                    ],
                },
            ],
        },
    ],
    assignment: {
        title: "Landing Page — Մաս 1",
        steps: [
            "Ընտրիր քո բիզնես թեման (սրճարան, մարզասրահ, ստուդիա)։",
            "Ստեղծիր navbar, hero և 3+ ծառայության քարտ։",
            "Ստուգիր հեռախոսի ռեժիմում (Ctrl+Shift+M)։",
        ],
        previewHeight: 560,
        preview: `<style>${LANDING_CSS}</style>${LANDING_TOP}`,
    },
};

const LANDING_BOTTOM_CSS = `${LANDING_CSS}
.testimonials { padding: 40px 24px; background: #fafafa; text-align: center; }
.testimonials h2 { margin-bottom: 20px; }
.quotes { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
.quote { background: #fff; padding: 20px; border-radius: 16px; box-shadow: 0 4px 14px rgba(0,0,0,.08); text-align: left; }
.quote p { font-style: italic; margin-bottom: 12px; }
.who { display: flex; align-items: center; gap: 10px; font-weight: bold; }
.who span { width: 36px; height: 36px; border-radius: 50%; background: var(--main); }
.contact { padding: 40px 24px; max-width: 520px; margin: 0 auto; }
.contact h2 { text-align: center; margin-bottom: 16px; }
.contact input, .contact textarea { width: 100%; padding: 10px 14px; margin-bottom: 10px; border: 2px solid #e4e4e7; border-radius: 10px; font: inherit; }
.contact input:focus, .contact textarea:focus { outline: none; border-color: var(--main); }
.contact .btn { border: 0; width: 100%; cursor: pointer; }
.footer { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; padding: 20px 24px; background: var(--dark); color: #aaa; }
.footer a { color: var(--main); margin-left: 12px; text-decoration: none; }`;

const LANDING_BOTTOM = `<section class="testimonials">
  <h2>Ինչ են ասում հաճախորդները</h2>
  <div class="quotes">
    <div class="quote"><p>«Կայքը պատրաստ էր 1 շաբաթում, վաճառքները կրկնապատկվեցին»</p><div class="who"><span></span>Աննա, սրճարան</div></div>
    <div class="quote"><p>«Շատ գեղեցիկ և արագ կայք է»</p><div class="who"><span></span>Դավիթ, մարզասրահ</div></div>
    <div class="quote"><p>«Թիմը միշտ կապի մեջ էր»</p><div class="who"><span></span>Մարի, ստուդիա</div></div>
  </div>
</section>
<section class="contact">
  <h2>Կապ մեզ հետ</h2>
  <form>
    <input type="text" placeholder="Անուն" required>
    <input type="email" placeholder="Email" required>
    <textarea rows="4" placeholder="Հաղորդագրություն"></textarea>
    <button class="btn" type="button">Ուղարկել</button>
  </form>
</section>
<footer class="footer">
  <span>© 2026 Outlaw Studio</span>
  <div><a href="#">Instagram</a><a href="#">GitHub</a><a href="#">Telegram</a></div>
</footer>`;

export const day25 = {
    day: 25,
    title: "CSS Նախագիծ — Testimonials, Contact և Footer",
    topics: [
        {
            title: "Testimonials բաժին",
            intro: "Ավարտում ենք Օր 24-ի landing page-ը։",
            sections: [
                {
                    heading: "Կարծիքների քարտեր",
                    bullets: [
                        "Սպիտակ քարտեր `box-shadow`-ով բաց մոխրագույն ֆոնի վրա։",
                        "Մեջբերումը `font-style: italic`, հեղինակը՝ flex-ով avatar-ի կողքին։",
                    ],
                    examples: [
                        {
                            title: "Testimonials",
                            html: LANDING_BOTTOM.split("<section class=\"contact\">")[0],
                            css: LANDING_BOTTOM_CSS,
                            outputHeight: 300,
                        },
                    ],
                },
            ],
        },
        {
            title: "Contact ձև",
            sections: [
                {
                    heading: "Ձևի ոճը",
                    bullets: [
                        "Ձևը կենտրոնում՝ `max-width` + `margin: 0 auto`։",
                        "Դաշտերին `width: 100%` և `:focus` ոճ։",
                        "`font: inherit` — textarea-ն վերցնում է էջի տառատեսակը։",
                    ],
                    examples: [
                        {
                            title: "Contact",
                            html: `<section class="contact">${LANDING_BOTTOM.split("<section class=\"contact\">")[1].split("</section>")[0]}</section>`,
                            css: LANDING_BOTTOM_CSS,
                            outputHeight: 330,
                        },
                    ],
                },
            ],
        },
        {
            title: "Footer և ամբողջական էջ",
            sections: [
                {
                    heading: "Footer",
                    bullets: [
                        "Flex + `space-between` + `flex-wrap: wrap`, որ հեռախոսում իջնի նոր տող։",
                    ],
                },
                {
                    heading: "Ամբողջ landing page-ը",
                    examples: [
                        {
                            title: "Full Landing Page",
                            html: `${LANDING_TOP}\n${LANDING_BOTTOM}`,
                            css: LANDING_BOTTOM_CSS,
                            outputHeight: 620,
                        },
                    ],
                    tip: "Շնորհավոր 🎉 Դու ավարտեցիր HTML և CSS բաժինները։ Հաջորդը՝ Git & GitHub, որ քո նախագծերը հրապարակես ինտերնետում։",
                },
            ],
        },
    ],
    assignment: {
        title: "Landing Page — Ավարտ",
        steps: [
            "Օր 24-ի էջին ավելացրու testimonials, contact և footer։",
            "Օգտագործիր միայն CSS փոփոխականներ գույների համար։",
            "Ստուգիր 3 էկրանի չափով՝ 375px, 768px, 1280px։",
            "Պահպանիր նախագիծը. Օր 26-ին այն կհրապարակենք GitHub-ում։",
        ],
        previewHeight: 620,
        preview: `<style>${LANDING_BOTTOM_CSS}</style>${LANDING_TOP}${LANDING_BOTTOM}`,
    },
};
