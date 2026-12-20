// CSS — Օր 18–21

export const day18 = {
    day: 18,
    title: "CSS Անցումներ և Անիմացիաներ",
    topics: [
        {
            title: "Transition",
            intro: "Transition-ը սահուն է դարձնում ոճի փոփոխությունը (օր՝ hover-ի ժամանակ)։",
            sections: [
                {
                    heading: "transition-ի մասերը",
                    bullets: [
                        "`transition-property` — որ հատկությունը (կամ `all`)։",
                        "`transition-duration` — տևողություն, օր՝ `0.3s`։",
                        "`transition-timing-function` — `ease`, `linear`, `ease-in-out`։",
                        "Կարճ ձև՝ `transition: all 0.3s ease;`",
                    ],
                    examples: [
                        {
                            title: "Hover Transition",
                            html: `<button class="btn">Hover me</button>`,
                            css: `.btn {
  padding: 14px 24px;
  background: black;
  color: gold;
  border: 2px solid gold;
  border-radius: 12px;
  transition: all 0.4s ease;
}
.btn:hover {
  background: gold;
  color: black;
  transform: translateY(-4px) scale(1.05);
}`,
                            outputHeight: 100,
                        },
                    ],
                    tip: "Մկնիկը բեր «Արդյունք»-ի կոճակի վրա և տես սահուն անցումը։",
                },
            ],
        },
        {
            title: "@keyframes Անիմացիաներ",
            intro: "Keyframes-ով կարող ենք ստեղծել բարդ անիմացիաներ, որոնք աշխատում են ինքնուրույն։",
            sections: [
                {
                    heading: "Ստեղծում և կիրառում",
                    bullets: [
                        "`@keyframes անուն { from {...} to {...} }` կամ տոկոսներով՝ `0%`, `50%`, `100%`։",
                        "`animation: անուն 2s ease infinite;`",
                        "`animation-direction: alternate` — հետ ու առաջ։",
                    ],
                    examples: [
                        {
                            title: "Bounce",
                            html: `<div class="ball"></div>`,
                            css: `.ball {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: gold;
  animation: bounce 1s ease-in-out infinite alternate;
}
@keyframes bounce {
  from { transform: translateY(0); }
  to { transform: translateY(80px); }
}`,
                            outputHeight: 160,
                        },
                    ],
                },
            ],
        },
        {
            title: "Գործնական անիմացիաներ",
            sections: [
                {
                    heading: "Loader (պտտվող շրջան)",
                    examples: [
                        {
                            title: "Spinner",
                            html: `<div class="spinner"></div>`,
                            css: `.spinner {
  width: 50px;
  height: 50px;
  border: 6px solid #eee;
  border-top-color: gold;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}`,
                            outputHeight: 100,
                        },
                    ],
                },
                {
                    heading: "Fade in",
                    examples: [
                        {
                            title: "Fade In",
                            html: `<h2 class="fade">Բարի գալուստ</h2>`,
                            css: `.fade { animation: fadeIn 2s ease infinite; }
@keyframes fadeIn {
  0% { opacity: 0; transform: translateY(20px); }
  50%, 100% { opacity: 1; transform: translateY(0); }
}`,
                            outputHeight: 100,
                        },
                    ],
                    tip: "Անիմացիաները շատ մի օգտագործիր։ Դրանք պետք է օգնեն, ոչ թե խանգարեն։",
                },
            ],
        },
    ],
    assignment: {
        title: "Անիմացված Կոճակներ և Loader",
        steps: [
            "Ստեղծիր 3 կոճակ տարբեր hover անցումներով (գույն, scale, ստվեր)։",
            "Ստեղծիր պտտվող loader `@keyframes`-ով։",
            "Վերնագրին տուր fade-in անիմացիա։",
        ],
        previewHeight: 200,
        preview: `<style>body{font-family:sans-serif;text-align:center}h2{animation:f 1.5s ease}@keyframes f{from{opacity:0;transform:translateY(20px)}}button{margin:6px;padding:10px 18px;border-radius:10px;border:2px solid gold;background:#111;color:gold;transition:.3s}.a:hover{background:gold;color:#111}.b:hover{transform:scale(1.15)}.c:hover{box-shadow:0 0 18px gold}.s{margin:16px auto;width:36px;height:36px;border:5px solid #eee;border-top-color:gold;border-radius:50%;animation:r 1s linear infinite}@keyframes r{to{transform:rotate(360deg)}}</style>
<h2>Outlaw Animations</h2><button class="a">Color</button><button class="b">Scale</button><button class="c">Glow</button><div class="s"></div>`,
    },
};

export const day19 = {
    day: 19,
    title: "Հարմարվող Դիզայն (Responsive)",
    topics: [
        {
            title: "Ի՞նչ է Responsive դիզայնը",
            intro: "Responsive կայքը լավ է երևում բոլոր էկրաններին՝ հեռախոս, պլանշետ, համակարգիչ։ Այսօր այցելուների կեսից ավելին հեռախոսից են։",
            sections: [
                {
                    heading: "Viewport meta tag",
                    text: "Առանց այս տողի հեռախոսը էջը ցույց կտա փոքրացված։ Միշտ դիր `<head>`-ում՝",
                    examples: [
                        {
                            title: "Viewport",
                            file: "index.html",
                            code: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`,
                        },
                    ],
                },
                {
                    heading: "Ճկուն չափեր",
                    bullets: [
                        "Ֆիքսված `width: 900px`-ի փոխարեն՝ `max-width: 900px; width: 100%;`։",
                        "Նկարների համար՝ `img { max-width: 100%; height: auto; }`։",
                        "Օգտագործիր `%`, `rem`, `vw`, `clamp()`։",
                    ],
                },
            ],
        },
        {
            title: "Media Query-ներ",
            intro: "Media query-ն թույլ է տալիս տալ տարբեր ոճեր տարբեր էկրանների համար։",
            sections: [
                {
                    heading: "Գրելաձև",
                    bullets: [
                        "`@media (max-width: 600px) { ... }` — աշխատում է 600px-ից փոքր էկրաններին։",
                        "`@media (min-width: 768px) { ... }` — աշխատում է 768px-ից մեծերին։",
                        "Տարածված breakpoint-ներ՝ `480px`, `768px`, `1024px`, `1280px`։",
                    ],
                    examples: [
                        {
                            title: "Media Query",
                            html: `<div class="box">Փոխիր պատուհանի չափը</div>`,
                            css: `.box { padding: 20px; background: gold; }
@media (max-width: 600px) {
  .box { background: crimson; color: white; }
}`,
                            outputHeight: 100,
                        },
                    ],
                    tip: "Արդյունքի պատուհանը 600px-ից լայն է, ուստի ֆոնը դեղին է։ Բացիր այս էջը հեռախոսով և այն կդառնա կարմիր։",
                },
            ],
        },
        {
            title: "Mobile-first մոտեցում",
            sections: [
                {
                    heading: "Սկզբում հեռախոս, հետո մեծ էկրաններ",
                    bullets: [
                        "Հիմնական CSS-ը գրիր հեռախոսի համար։",
                        "Հետո `min-width` media query-ներով ավելացրու ոճեր մեծ էկրանների համար։",
                        "Tailwind-ը նույնպես աշխատում է այս սկզբունքով (`sm:`, `md:`, `lg:`)։",
                    ],
                    examples: [
                        {
                            title: "Mobile First",
                            file: "style.css",
                            lang: "css",
                            code: `.cards { display: grid; grid-template-columns: 1fr; gap: 16px; }

@media (min-width: 768px) {
  .cards { grid-template-columns: 1fr 1fr; }
}

@media (min-width: 1024px) {
  .cards { grid-template-columns: repeat(3, 1fr); }
}`,
                        },
                    ],
                },
            ],
        },
    ],
    assignment: {
        title: "Responsive Քարտերի Բաժին",
        steps: [
            "Ստեղծիր 3 քարտ։ Հեռախոսում՝ իրար տակ։",
            "768px-ից հետո՝ 2 սյուն, 1024px-ից հետո՝ 3 սյուն։",
            "Ստուգիր DevTools-ի «Toggle device toolbar» (Ctrl+Shift+M) ռեժիմով։",
        ],
        previewHeight: 220,
        preview: `<style>body{font-family:sans-serif}.cards{display:grid;grid-template-columns:1fr;gap:12px}@media(min-width:500px){.cards{grid-template-columns:repeat(3,1fr)}}.c{padding:18px;border:2px solid gold;border-radius:12px;background:#fffbeb}</style>
<div class="cards"><div class="c"><b>HTML</b><p>Կառուցվածք</p></div><div class="c"><b>CSS</b><p>Դիզայն</p></div><div class="c"><b>JS</b><p>Լոգիկա</p></div></div>`,
    },
};

export const day20 = {
    day: 20,
    title: "Սյուներ և Flexbox",
    topics: [
        {
            title: "CSS Multiple Columns",
            sections: [
                {
                    heading: "Թերթի նման սյուներ",
                    bullets: [
                        "`column-count: 3` — տեքստը բաժանում է 3 սյան։",
                        "`column-gap` — սյուների միջև տարածություն։",
                        "`column-rule` — գիծ սյուների միջև։",
                    ],
                    examples: [
                        {
                            title: "Columns",
                            html: `<p class="news">CSS-ը թույլ է տալիս տեքստը բաժանել մի քանի սյան, ինչպես թերթում։ Սա հարմար է երկար հոդվածների համար։ Սյուների քանակը, միջակայքը և նրանց միջև գիծը կարելի է կարգավորել։ Փորձիր փոխել column-count արժեքը։</p>`,
                            css: `.news {
  column-count: 3;
  column-gap: 24px;
  column-rule: 1px solid gold;
}`,
                            outputHeight: 140,
                        },
                    ],
                },
            ],
        },
        {
            title: "Flexbox-ի հիմունքներ",
            intro: "Flexbox-ը ամենահարմար գործիքն է element-ները մեկ տողով կամ սյունով դասավորելու համար։",
            sections: [
                {
                    heading: "Container և Items",
                    bullets: [
                        "Ծնողին տալիս ենք `display: flex`։ Նրա երեխաները դառնում են flex items։",
                        "`flex-direction` — `row` (հորիզոնական, լռելյայն) կամ `column`։",
                        "`gap` — տարածություն item-ների միջև։",
                        "`flex-wrap: wrap` — եթե չեն տեղավորվում, անցնում են նոր տող։",
                    ],
                    examples: [
                        {
                            title: "Flex Row",
                            html: `<div class="row">
  <div>1</div><div>2</div><div>3</div>
</div>`,
                            css: `.row { display: flex; gap: 12px; }
.row div { background: gold; padding: 20px; }`,
                            outputHeight: 100,
                        },
                    ],
                },
            ],
        },
        {
            title: "Հարթեցում Flexbox-ով",
            sections: [
                {
                    heading: "justify-content և align-items",
                    table: {
                        head: ["Հատկություն", "Առանցք", "Արժեքներ"],
                        rows: [
                            ["`justify-content`", "Հիմնական (row-ում՝ հորիզոնական)", "`flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly`"],
                            ["`align-items`", "Խաչաձև (row-ում՝ ուղղահայաց)", "`stretch`, `flex-start`, `center`, `flex-end`"],
                        ],
                    },
                    examples: [
                        {
                            title: "Perfect Center",
                            html: `<div class="wrap"><div class="box">Կենտրոն</div></div>`,
                            css: `.wrap {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 140px;
  background: #111;
}
.box { background: gold; padding: 16px; }`,
                            outputHeight: 170,
                        },
                    ],
                },
                {
                    heading: "Item-ների հատկություններ",
                    bullets: [
                        "`flex: 1` — item-ը զբաղեցնում է ազատ տեղը։",
                        "`flex-grow`, `flex-shrink`, `flex-basis` — աճ, սեղմում, սկզբնական չափ։",
                        "`order` — փոխում է հերթականությունը։ `align-self` — մեկ item-ի հարթեցում։",
                    ],
                    examples: [
                        {
                            title: "Navbar",
                            html: `<nav>
  <b>⚡ Logo</b>
  <div class="links"><a>Գլխավոր</a><a>Դասեր</a><a>Կապ</a></div>
</nav>`,
                            css: `nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #111;
  color: gold;
  padding: 12px 20px;
}
.links { display: flex; gap: 16px; }`,
                            outputHeight: 90,
                        },
                    ],
                },
            ],
        },
    ],
    assignment: {
        title: "Flexbox Navbar և Քարտեր",
        steps: [
            "Navbar՝ լոգո ձախում, հղումներ աջում (`space-between`)։",
            "Տակը 3 քարտ `display: flex`-ով և `gap`-ով։",
            "Քարտերին տուր `flex: 1`, իսկ հեռախոսում `flex-direction: column`։",
        ],
        previewHeight: 230,
        preview: `<style>body{margin:0;font-family:sans-serif}nav{display:flex;justify-content:space-between;align-items:center;background:#111;color:gold;padding:12px 20px}nav div{display:flex;gap:14px}.cards{display:flex;gap:12px;padding:16px}.cards div{flex:1;border:2px solid gold;border-radius:12px;padding:16px;background:#fffbeb}</style>
<nav><b>⚡ Outlaw</b><div><span>Գլխավոր</span><span>Դասեր</span><span>Կապ</span></div></nav><div class="cards"><div>Քարտ 1</div><div>Քարտ 2</div><div>Քարտ 3</div></div>`,
    },
};

export const day21 = {
    day: 21,
    title: "CSS Grid և Կայքի Դասավորություն",
    topics: [
        {
            title: "Grid-ի հիմունքներ",
            intro: "Grid-ը երկչափ համակարգ է՝ տողեր և սյուներ միաժամանակ։ Flexbox՝ մեկ ուղղություն, Grid՝ երկու։",
            sections: [
                {
                    heading: "Սյուներ և տողեր",
                    bullets: [
                        "`display: grid` — ծնողը դառնում է grid։",
                        "`grid-template-columns: 1fr 1fr 1fr` — 3 հավասար սյուն (`fr` = ազատ տեղի մաս)։",
                        "`repeat(4, 1fr)` — կարճ գրելաձև։",
                        "`gap` — տարածություն բջիջների միջև։",
                    ],
                    examples: [
                        {
                            title: "Grid 3 Columns",
                            html: `<div class="grid">
  <div>1</div><div>2</div><div>3</div>
  <div>4</div><div>5</div><div>6</div>
</div>`,
                            css: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.grid div { background: gold; padding: 18px; text-align: center; }`,
                            outputHeight: 150,
                        },
                    ],
                },
            ],
        },
        {
            title: "Span և ավտոմատ grid",
            sections: [
                {
                    heading: "Element-ը մի քանի բջջում",
                    bullets: [
                        "`grid-column: span 2` — զբաղեցնում է 2 սյուն։",
                        "`grid-row: span 2` — զբաղեցնում է 2 տող։",
                        "`grid-column: 1 / 3` — սկսում է 1-ին գծից, ավարտվում 3-րդում։",
                    ],
                },
                {
                    heading: "Responsive առանց media query",
                    text: "Այս կախարդական տողը ինքն է որոշում սյուների քանակը՝",
                    examples: [
                        {
                            title: "Auto Fit",
                            html: `<div class="g"><div>A</div><div>B</div><div>C</div><div>D</div><div>E</div></div>`,
                            css: `.g {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 10px;
}
.g div { background: gold; padding: 20px; }`,
                            outputHeight: 150,
                        },
                    ],
                },
            ],
        },
        {
            title: "grid-template-areas՝ ամբողջ կայք",
            intro: "Areas-ով կարող ենք «նկարել» կայքի դասավորությունը անուններով։",
            sections: [
                {
                    heading: "Կայքի կմախք",
                    examples: [
                        {
                            title: "Website Layout",
                            html: `<div class="page">
  <header>Header</header>
  <aside>Sidebar</aside>
  <main>Main</main>
  <footer>Footer</footer>
</div>`,
                            css: `.page {
  display: grid;
  grid-template-columns: 150px 1fr;
  grid-template-areas:
    "header header"
    "aside main"
    "footer footer";
  gap: 8px;
}
header { grid-area: header; background: #111; color: gold; }
aside { grid-area: aside; background: #fde68a; height: 100px; }
main { grid-area: main; background: #fef9c3; }
footer { grid-area: footer; background: #111; color: gold; }
.page > * { padding: 12px; }`,
                            outputHeight: 230,
                        },
                    ],
                    tip: "Grid՝ էջի մեծ դասավորության համար, Flexbox՝ փոքր մասերի (navbar, կոճակների շարք) համար։",
                },
            ],
        },
    ],
    assignment: {
        title: "Բլոգի Layout Grid-ով",
        steps: [
            "Վերցրու Օր 7-ի բլոգը և ստեղծիր grid header, main, aside, footer area-ներով։",
            "Գրառումները դասավորիր `auto-fit` + `minmax` grid-ով։",
            "Հեռախոսում aside-ը տեղափոխիր main-ի տակ media query-ով։",
        ],
        previewHeight: 300,
        preview: `<style>body{margin:0;font-family:sans-serif}.p{display:grid;grid-template-columns:1fr 160px;grid-template-areas:"h h" "m a" "f f";gap:10px;padding:10px}header{grid-area:h;background:#111;color:gold;padding:14px}main{grid-area:m;display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}main div{border:2px solid gold;border-radius:10px;padding:12px;height:70px}aside{grid-area:a;background:#fef9c3;padding:12px}footer{grid-area:f;background:#111;color:gold;padding:10px}</style>
<div class="p"><header>Արամի Բլոգը</header><main><div>Գրառում 1</div><div>Գրառում 2</div><div>Գրառում 3</div><div>Գրառում 4</div></main><aside>Իմ մասին</aside><footer>© 2026</footer></div>`,
    },
};
