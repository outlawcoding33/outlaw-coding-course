// CSS — Օր 13–17

export const day13 = {
    day: 13,
    title: "CSS Տեսողական Էֆեկտներ",
    topics: [
        {
            title: "box-shadow",
            sections: [
                {
                    heading: "Ստվեր տուփերի համար",
                    bullets: [
                        "Գրելաձև՝ `box-shadow: x y blur spread color;`",
                        "`inset` բառը ստվերը դարձնում է ներքին։",
                        "Կարելի է տալ մի քանի ստվեր՝ ստորակետով բաժանված։",
                    ],
                    examples: [
                        {
                            title: "Box Shadow",
                            html: `<div class="card">Soft</div>
<div class="card glow">Glow</div>`,
                            css: `.card {
  display: inline-block;
  padding: 24px;
  margin: 12px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
}
.glow { box-shadow: 0 0 20px gold; }`,
                            outputHeight: 130,
                        },
                    ],
                },
            ],
        },
        {
            title: "opacity և գրադիենտներ",
            sections: [
                {
                    heading: "opacity",
                    bullets: [
                        "`opacity: 0`-ից (անտեսանելի) մինչև `1` (լրիվ տեսանելի)։",
                        "Ազդում է ամբողջ element-ի և նրա երեխաների վրա։ Միայն ֆոնի համար օգտագործիր `rgba`։",
                    ],
                },
                {
                    heading: "Գրադիենտներ",
                    bullets: [
                        "`linear-gradient(ուղղություն, գույն1, գույն2)` — գծային անցում։",
                        "`radial-gradient(գույն1, գույն2)` — կենտրոնից դեպի դուրս։",
                    ],
                    examples: [
                        {
                            title: "Gradients",
                            html: `<div class="lin">linear</div>
<div class="rad">radial</div>`,
                            css: `div { display: inline-block; width: 140px; height: 90px; margin: 6px; color: white; padding: 8px; }
.lin { background: linear-gradient(to right, #f59e0b, #dc2626); }
.rad { background: radial-gradient(circle, gold, black); }`,
                            outputHeight: 130,
                        },
                    ],
                },
            ],
        },
        {
            title: "filter և transform",
            sections: [
                {
                    heading: "filter",
                    bullets: [
                        "`blur(4px)`, `grayscale(100%)`, `brightness(1.2)`, `contrast(150%)`։",
                        "`backdrop-filter: blur(10px)` — «ապակե» էֆեկտ (glassmorphism)։",
                    ],
                },
                {
                    heading: "transform",
                    bullets: [
                        "`rotate(15deg)` — պտույտ, `scale(1.2)` — մեծացում։",
                        "`translate(20px, 0)` — տեղաշարժ, `skew(10deg)` — թեքում։",
                    ],
                    examples: [
                        {
                            title: "Filter & Transform",
                            html: `<div class="b gray">grayscale</div>
<div class="b rot">rotate</div>
<div class="b big">scale</div>`,
                            css: `.b { display: inline-block; padding: 18px; margin: 14px; background: gold; }
.gray { filter: grayscale(100%); }
.rot { transform: rotate(-10deg); }
.big { transform: scale(1.2); }`,
                            outputHeight: 120,
                        },
                    ],
                },
            ],
        },
    ],
    assignment: {
        title: "Ապակե Քարտ (Glassmorphism)",
        steps: [
            "Էջի ֆոնը դարձրու գունավոր գրադիենտ։",
            "Ստեղծիր `.glass` քարտ՝ `background: rgba(255,255,255,0.15)` և `backdrop-filter: blur(10px)`։",
            "Ավելացրու `box-shadow` և կլոր անկյուններ։",
        ],
        previewHeight: 250,
        preview: `<style>body{margin:0;height:240px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#f59e0b,#7c3aed);font-family:sans-serif}.glass{padding:28px 40px;border-radius:20px;background:rgba(255,255,255,.15);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.4);box-shadow:0 8px 32px rgba(0,0,0,.25);color:white}</style>
<div class="glass"><h2 style="margin:0">Outlaw Coding</h2><p>Glass card ✨</p></div>`,
    },
};

export const day14 = {
    day: 14,
    title: "CSS Ձևեր և Դասավորություն",
    topics: [
        {
            title: "Ձևերի (Forms) ձևավորում",
            sections: [
                {
                    heading: "Input-ների ոճը",
                    bullets: [
                        "Տուր `padding`, `border`, `border-radius` և `width: 100%`։",
                        "`:focus` — ոճ, երբ դաշտը ակտիվ է։ `outline: none` հանելուց հետո միշտ տուր այլ նշան (օր՝ border-ի գույն)։",
                        "Attribute selector՝ `input[type=\"email\"]`։",
                    ],
                    examples: [
                        {
                            title: "Styled Input",
                            html: `<input type="text" placeholder="Անուն">
<button>Ուղարկել</button>`,
                            css: `input {
  padding: 10px 14px;
  border: 2px solid #d4d4d8;
  border-radius: 8px;
}
input:focus {
  outline: none;
  border-color: gold;
}
button {
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  background: gold;
  cursor: pointer;
}`,
                            outputHeight: 90,
                        },
                    ],
                },
            ],
        },
        {
            title: "Pseudo-class-ներ",
            intro: "Pseudo-class-ը ոճ է տալիս element-ին որոշակի վիճակում։",
            sections: [
                {
                    heading: "Ամենատարածվածները",
                    table: {
                        head: ["Pseudo-class", "Երբ է աշխատում"],
                        rows: [
                            ["`:hover`", "Մկնիկը element-ի վրա է"],
                            ["`:focus`", "Element-ը ակտիվ է (կլիկ կամ Tab)"],
                            ["`:active`", "Սեղմման պահին"],
                            ["`:first-child` / `:last-child`", "Առաջին / վերջին երեխան"],
                            ["`:nth-child(2n)`", "Ամեն երկրորդը"],
                            ["`:disabled` / `:checked`", "Անջատված / ընտրված դաշտեր"],
                        ],
                    },
                    examples: [
                        {
                            title: "Hover",
                            html: `<button class="btn">Մկնիկը բեր վրաս</button>`,
                            css: `.btn {
  padding: 12px 20px;
  background: black;
  color: gold;
  border: 2px solid gold;
  border-radius: 999px;
}
.btn:hover {
  background: gold;
  color: black;
}`,
                            outputHeight: 90,
                        },
                    ],
                },
            ],
        },
        {
            title: "Display և layout-ի հիմունքներ",
            sections: [
                {
                    heading: "display հատկությունը",
                    bullets: [
                        "`block` — նոր տող, ամբողջ լայնություն։",
                        "`inline` — տողի մեջ, `width`/`height` չի աշխատում։",
                        "`inline-block` — տողի մեջ, բայց `width`/`height` աշխատում են։",
                        "`none` — ամբողջովին թաքցնում է։",
                    ],
                    examples: [
                        {
                            title: "Inline-block menu",
                            html: `<nav>
  <a href="#">Գլխավոր</a>
  <a href="#">Դասեր</a>
  <a href="#">Կապ</a>
</nav>`,
                            css: `nav a {
  display: inline-block;
  padding: 10px 16px;
  background: #111;
  color: gold;
  text-decoration: none;
}`,
                            outputHeight: 80,
                        },
                    ],
                },
            ],
        },
    ],
    assignment: {
        title: "Մուտքի (Login) Ձև",
        steps: [
            "Կենտրոնացրու ձևը էջում `max-width`-ով և `margin: auto`-ով։",
            "Ձևավորիր input-ները և տուր `:focus` ոճ։",
            "Կոճակին ավելացրու `:hover` էֆեկտ։",
        ],
        previewHeight: 290,
        preview: `<style>body{background:#111;font-family:sans-serif}form{max-width:300px;margin:20px auto;padding:24px;background:#18181b;border:1px solid #facc1566;border-radius:16px}h2{color:gold;margin-top:0}input{display:block;width:100%;box-sizing:border-box;margin-bottom:12px;padding:10px;border-radius:8px;border:2px solid #3f3f46;background:#09090b;color:#eee}input:focus{outline:none;border-color:gold}button{width:100%;padding:10px;border:none;border-radius:8px;background:gold;font-weight:bold;cursor:pointer}button:hover{background:#eab308}</style>
<form><h2>Մուտք</h2><input placeholder="Email"><input type="password" placeholder="Գաղտնաբառ"><button type="button">Մուտք գործել</button></form>`,
    },
};

export const day15 = {
    day: 15,
    title: "Ցուցակներ, Աղյուսակներ, Փոփոխականներ և Ֆունկցիաներ",
    topics: [
        {
            title: "Ցուցակների և աղյուսակների ոճ",
            sections: [
                {
                    heading: "Ցուցակներ",
                    bullets: [
                        "`list-style-type` — `disc`, `circle`, `square`, `decimal`, `none`։",
                        "`list-style: none; padding: 0;` — մաքուր ցուցակ, օրինակ մենյուի համար։",
                        "`::marker` — կետի գույնը։",
                    ],
                },
                {
                    heading: "Աղյուսակներ",
                    bullets: [
                        "`border-collapse: collapse` — միացնում է բջիջների կրկնակի եզրերը։",
                        "`tr:nth-child(even)` — «զեբրա» տողեր։",
                    ],
                    examples: [
                        {
                            title: "Zebra Table",
                            html: `<table>
  <tr><th>Դաս</th><th>Օր</th></tr>
  <tr><td>HTML</td><td>1–7</td></tr>
  <tr><td>CSS</td><td>8–25</td></tr>
  <tr><td>JS</td><td>36–75</td></tr>
</table>`,
                            css: `table { border-collapse: collapse; width: 100%; }
th { background: black; color: gold; }
th, td { padding: 8px; border: 1px solid #ddd; }
tr:nth-child(even) { background: #fef9c3; }`,
                            outputHeight: 170,
                        },
                    ],
                },
            ],
        },
        {
            title: "CSS Փոփոխականներ (Variables)",
            intro: "Փոփոխականները թույլ են տալիս մեկ անգամ գրել գույնը կամ չափը և օգտագործել ամենուր։",
            sections: [
                {
                    heading: "Հայտարարում և օգտագործում",
                    bullets: [
                        "Հայտարարվում է `--` նախածանցով, սովորաբար `:root`-ում։",
                        "Օգտագործվում է `var(--անուն)`-ով։",
                        "Փոխիր մեկ տեղում, և կփոխվի ամբողջ կայքում։ Այսպես են սարքվում dark/light թեմաները։",
                    ],
                    examples: [
                        {
                            title: "Variables",
                            html: `<button class="btn">Կոճակ</button>
<p class="text">Տեքստ նույն գույնով</p>`,
                            css: `:root {
  --main: gold;
  --dark: #111;
}
.btn { background: var(--main); color: var(--dark); padding: 10px 18px; border: 0; }
.text { color: var(--dark); border-left: 4px solid var(--main); padding-left: 8px; }`,
                            outputHeight: 110,
                        },
                    ],
                },
            ],
        },
        {
            title: "CSS Ֆունկցիաներ",
            sections: [
                {
                    heading: "calc(), min(), max(), clamp()",
                    table: {
                        head: ["Ֆունկցիա", "Օրինակ", "Իմաստը"],
                        rows: [
                            ["`calc()`", "`calc(100% - 40px)`", "Հաշվարկ տարբեր միավորներով"],
                            ["`min()`", "`min(90%, 600px)`", "Վերցնում է փոքրը"],
                            ["`max()`", "`max(50%, 300px)`", "Վերցնում է մեծը"],
                            ["`clamp()`", "`clamp(1rem, 4vw, 3rem)`", "Արժեք՝ նվազագույնի և առավելագույնի միջև"],
                        ],
                    },
                    examples: [
                        {
                            title: "calc & clamp",
                            html: `<div class="box">calc(100% - 60px)</div>
<h2 class="fluid">clamp տառաչափ</h2>`,
                            css: `.box { width: calc(100% - 60px); background: gold; padding: 8px; }
.fluid { font-size: clamp(1rem, 5vw, 2.5rem); }`,
                            outputHeight: 120,
                        },
                    ],
                    tip: "`clamp()`-ը հիանալի է վերնագրերի համար. տառաչափը ինքն իրեն փոքրանում է հեռախոսում։",
                },
            ],
        },
    ],
    assignment: {
        title: "Գնացուցակի Աղյուսակ Փոփոխականներով",
        steps: [
            "`:root`-ում ստեղծիր `--main`, `--bg`, `--text` փոփոխականներ։",
            "Ստեղծիր գնացուցակի աղյուսակ «զեբրա» տողերով։",
            "Աղյուսակի լայնությունը տուր `min(100%, 500px)`։",
        ],
        previewHeight: 220,
        preview: `<style>:root{--main:#facc15;--bg:#111;--text:#eee}body{background:var(--bg);color:var(--text);font-family:sans-serif}table{width:min(100%,500px);border-collapse:collapse}th{background:var(--main);color:var(--bg)}th,td{padding:8px;border:1px solid #333}tr:nth-child(even){background:#222}</style>
<table><tr><th>Փաթեթ</th><th>Գին</th></tr><tr><td>Basic</td><td>0֏</td></tr><tr><td>Pro</td><td>9900֏</td></tr><tr><td>Team</td><td>29900֏</td></tr></table>`,
    },
};

export const day16 = {
    day: 16,
    title: "CSS Box Sizing և Object Fit",
    topics: [
        {
            title: "box-sizing",
            sections: [
                {
                    heading: "content-box vs border-box",
                    bullets: [
                        "`content-box` (լռելյայն) — `width`-ը միայն content-ն է, padding-ն ու border-ը ավելանում են։",
                        "`border-box` — `width`-ը ներառում է padding-ն ու border-ը։ Շատ ավելի հեշտ է հաշվել։",
                    ],
                    examples: [
                        {
                            title: "Box Sizing",
                            html: `<div class="a">content-box</div>
<div class="b">border-box</div>`,
                            css: `div { width: 200px; padding: 20px; border: 5px solid gold; margin: 8px 0; }
.a { box-sizing: content-box; }
.b { box-sizing: border-box; }`,
                            notes: ["a — իրականում 250px", "b — ճիշտ 200px"],
                            outputHeight: 150,
                        },
                    ],
                },
                {
                    heading: "Գլոբալ reset",
                    text: "Գրեթե բոլոր նախագծերը սկսվում են այս կանոնով՝",
                    examples: [
                        {
                            title: "Reset",
                            file: "style.css",
                            lang: "css",
                            code: `*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}`,
                        },
                    ],
                },
            ],
        },
        {
            title: "Overflow",
            sections: [
                {
                    heading: "Երբ բովանդակությունը չի տեղավորվում",
                    table: {
                        head: ["Արժեք", "Ինչ է անում"],
                        rows: [
                            ["`visible`", "Դուրս է գալիս տուփից (լռելյայն)"],
                            ["`hidden`", "Կտրում է ավելորդը"],
                            ["`scroll`", "Միշտ ցույց է տալիս scrollbar"],
                            ["`auto`", "Scrollbar միայն անհրաժեշտության դեպքում"],
                        ],
                    },
                    examples: [
                        {
                            title: "Overflow",
                            html: `<div class="box">Սա երկար տեքստ է, որը չի տեղավորվում փոքր տուփի մեջ, ուստի հայտնվում է scrollbar։ Սա երկար տեքստ է, որը չի տեղավորվում։</div>`,
                            css: `.box {
  width: 220px;
  height: 70px;
  overflow: auto;
  border: 2px solid gold;
  padding: 6px;
}`,
                            outputHeight: 110,
                        },
                    ],
                },
            ],
        },
        {
            title: "object-fit",
            intro: "Երբ նկարին տալիս ենք ֆիքսված չափ, այն կարող է ձգվել։ `object-fit`-ը որոշում է, թե ինչպես նկարը տեղավորվի։",
            sections: [
                {
                    heading: "Արժեքները",
                    bullets: [
                        "`fill` — ձգում է (լռելյայն, տգեղ է)։",
                        "`cover` — ծածկում է ամբողջ տուփը, կտրում է ավելորդը։ Ամենաշատ օգտագործվողն է։",
                        "`contain` — ամբողջ նկարը երևում է, կարող է դատարկ տեղ մնալ։",
                        "`object-position` — որ մասը երևա (`top`, `center`...)։",
                    ],
                    examples: [
                        {
                            title: "Object Fit",
                            html: `<img class="fill" src="https://picsum.photos/id/1025/400/250" alt="շուն">
<img class="cover" src="https://picsum.photos/id/1025/400/250" alt="շուն">
<img class="contain" src="https://picsum.photos/id/1025/400/250" alt="շուն">`,
                            css: `img { width: 120px; height: 120px; border: 2px solid gold; background: #eee; }
.fill { object-fit: fill; }
.cover { object-fit: cover; }
.contain { object-fit: contain; }`,
                            notes: ["fill", "cover", "contain"],
                            outputHeight: 160,
                        },
                    ],
                },
            ],
        },
    ],
    assignment: {
        title: "Նկարների Պատկերասրահ",
        steps: [
            "Ավելացրու գլոբալ `box-sizing: border-box` reset։",
            "6 տարբեր չափի նկարներ դիր նույն `200×200` քառակուսիներում։",
            "Օգտագործիր `object-fit: cover` և կլոր անկյուններ։",
        ],
        previewHeight: 260,
        preview: `<style>*{box-sizing:border-box}body{font-family:sans-serif}img{width:110px;height:110px;object-fit:cover;border-radius:12px;margin:4px;border:3px solid gold}</style>
<img src="https://picsum.photos/id/1015/400/200" alt=""><img src="https://picsum.photos/id/1025/200/400" alt=""><img src="https://picsum.photos/id/1035/500/300" alt=""><img src="https://picsum.photos/id/1043/300/300" alt=""><img src="https://picsum.photos/id/1050/600/300" alt=""><img src="https://picsum.photos/id/1062/300/500" alt="">`,
    },
};

export const day17 = {
    day: 17,
    title: "CSS Display և Position",
    topics: [
        {
            title: "Position-ի տեսակներ",
            sections: [
                {
                    heading: "5 արժեքները",
                    table: {
                        head: ["Արժեք", "Ինչպես է աշխատում"],
                        rows: [
                            ["`static`", "Լռելյայն, սովորական հոսք"],
                            ["`relative`", "Տեղաշարժվում է իր սովորական տեղից, տեղը պահպանվում է"],
                            ["`absolute`", "Դուրս է գալիս հոսքից, դիրքավորվում է մոտակա `relative` ծնողի նկատմամբ"],
                            ["`fixed`", "Կպած է էկրանին, scroll-ի ժամանակ չի շարժվում"],
                            ["`sticky`", "Սովորական է, մինչև scroll-ով հասնի նշված դիրքին, հետո կպչում է"],
                        ],
                    },
                    text: "Դիրքը տրվում է `top`, `right`, `bottom`, `left` հատկություններով։",
                },
            ],
        },
        {
            title: "relative + absolute",
            intro: "Ամենաօգտակար համադրությունը. ծնողը `relative` է, երեխան՝ `absolute`։",
            sections: [
                {
                    heading: "Badge քարտի անկյունում",
                    examples: [
                        {
                            title: "Badge",
                            html: `<div class="card">
  Նոր դասընթաց
  <span class="badge">NEW</span>
</div>`,
                            css: `.card {
  position: relative;
  width: 220px;
  padding: 30px 20px;
  border: 2px solid gold;
  border-radius: 12px;
}
.badge {
  position: absolute;
  top: -10px;
  right: -10px;
  background: crimson;
  color: white;
  padding: 4px 8px;
  border-radius: 999px;
  font-size: 12px;
}`,
                            outputHeight: 140,
                        },
                    ],
                },
            ],
        },
        {
            title: "fixed, sticky և z-index",
            sections: [
                {
                    heading: "fixed և sticky",
                    bullets: [
                        "`position: fixed; top: 0;` — header, որը միշտ վերևում է (ինչպես Outlaw Coding-ի header-ը)։",
                        "`position: sticky; top: 0;` — վերնագիր, որը կպչում է scroll անելիս։",
                    ],
                },
                {
                    heading: "z-index",
                    bullets: [
                        "Որոշում է, թե որ element-ն է «վերևում», երբ դրանք իրար վրա են։",
                        "Աշխատում է միայն position ունեցող element-ների վրա (ոչ `static`)։",
                        "Մեծ թիվ = ավելի վերև։",
                    ],
                    examples: [
                        {
                            title: "Z-index",
                            html: `<div class="b one">1</div>
<div class="b two">2</div>`,
                            css: `.b { position: absolute; width: 90px; height: 90px; color: white; font-size: 30px; padding: 8px; }
.one { background: crimson; top: 10px; left: 10px; z-index: 2; }
.two { background: teal; top: 40px; left: 50px; z-index: 1; }`,
                            outputHeight: 160,
                        },
                    ],
                },
            ],
        },
    ],
    assignment: {
        title: "Fixed Header և Ապրանքի Քարտ",
        steps: [
            "Ստեղծիր `position: fixed` header։",
            "Ավելացրու ապրանքի քարտ `relative` և «-20%» badge `absolute`-ով։",
            "Header-ին տուր `z-index: 10`, որ միշտ վերևում լինի։",
        ],
        previewHeight: 240,
        preview: `<style>body{margin:0;font-family:sans-serif;padding-top:60px}header{position:fixed;top:0;left:0;right:0;z-index:10;background:#111;color:gold;padding:14px 20px;font-weight:bold}.card{position:relative;width:200px;margin:20px;border:2px solid gold;border-radius:12px;padding:16px}.badge{position:absolute;top:-12px;left:-12px;background:crimson;color:white;border-radius:999px;padding:6px 10px;font-size:13px}</style>
<header>⚡ Outlaw Shop</header><div class="card"><span class="badge">-20%</span><h3 style="margin:0">Ականջակալ</h3><p>24000֏</p></div>`,
    },
};
