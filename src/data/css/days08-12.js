// CSS — Օր 08–12

export const day8 = {
    day: 8,
    title: "Ներածություն CSS-ին",
    topics: [
        {
            title: "Ի՞նչ է CSS-ը",
            intro: "Եթե HTML-ը կայքի կմախքն է, ապա CSS-ը նրա «հագուստն» է։ CSS (Cascading Style Sheets) որոշում է գույները, չափերը, դասավորությունը և անիմացիաները։",
            sections: [
                {
                    heading: "CSS-ի կանոնի կառուցվածքը",
                    bullets: [
                        "**Selector** — որ element-ին ենք ձևավորում։",
                        "**Property** — ինչ ենք փոխում (օր՝ `color`)։",
                        "**Value** — ինչ արժեք ենք տալիս (օր՝ `gold`)։",
                        "Ամեն հայտարարություն ավարտվում է `;`-ով, իսկ բոլորը գրվում են `{ }`-ի մեջ։",
                    ],
                    examples: [
                        {
                            title: "CSS Syntax",
                            html: `<h1>Outlaw Coding</h1>`,
                            css: `h1 {
  color: gold;
  background-color: black;
}`,
                            notes: ["h1 — selector", "color — property", "gold — value"],
                            outputHeight: 110,
                        },
                    ],
                },
            ],
        },
        {
            title: "CSS ավելացնելու 3 եղանակ",
            intro: "CSS-ը կարելի է միացնել HTML-ին երեք ձևով։",
            sections: [
                {
                    heading: "Inline, Internal, External",
                    table: {
                        head: ["Եղանակ", "Որտեղ է գրվում", "Երբ օգտագործել"],
                        rows: [
                            ["Inline", "`style=\"...\"` attribute-ում", "Արագ փորձերի համար"],
                            ["Internal", "`<style>` tag-ում՝ `<head>`-ի մեջ", "Մեկ էջի համար"],
                            ["External", "Առանձին `style.css` ֆայլում", "**Միշտ** իրական նախագծերում"],
                        ],
                    },
                    examples: [
                        {
                            title: "External CSS",
                            file: "index.html",
                            code: `<head>
  <link rel="stylesheet" href="style.css">
</head>`,
                        },
                    ],
                    tip: "External CSS-ի դեպքում մեկ `style.css` ֆայլը կարող է ձևավորել կայքի բոլոր էջերը։",
                },
            ],
        },
        {
            title: "Selector-ներ",
            intro: "Selector-ը ասում է, թե որ element-ներին է վերաբերում կանոնը։",
            sections: [
                {
                    heading: "Հիմնական selector-ները",
                    table: {
                        head: ["Selector", "Օրինակ", "Ում է ընտրում"],
                        rows: [
                            ["Tag", "`p`", "Բոլոր `<p>`-երին"],
                            ["Class", "`.card`", "Բոլոր `class=\"card\"` ունեցողներին"],
                            ["ID", "`#logo`", "Միակ `id=\"logo\"` ունեցողին"],
                            ["Խումբ", "`h1, h2`", "Եվ h1-երին, և h2-երին"],
                            ["Ներդրված", "`nav a`", "`<nav>`-ի ներսի `<a>`-երին"],
                            ["Բոլորը", "`*`", "Բոլոր element-ներին"],
                        ],
                    },
                    examples: [
                        {
                            title: "Selectors",
                            html: `<h2 id="title">Դասեր</h2>
<p class="note">Սա class-ով պարբերություն է</p>
<p>Սա սովորական պարբերություն է</p>`,
                            css: `#title { color: crimson; }
.note { background: gold; }
p { font-style: italic; }`,
                            outputHeight: 150,
                        },
                    ],
                },
                {
                    heading: "Cascade և Specificity",
                    bullets: [
                        "Երբ երկու կանոն հակասում են, հաղթում է ավելի «ուժեղը»՝ **ID > class > tag**։",
                        "Եթե ուժը հավասար է, հաղթում է վերջում գրվածը։",
                    ],
                },
            ],
        },
    ],
    assignment: {
        title: "Ձևավորիր Քո Պրոֆիլի Էջը",
        steps: [
            "Վերցրու Օր 1-ի պրոֆիլի էջը և ստեղծիր `style.css` ֆայլ։",
            "Միացրու այն `<link>`-ով։",
            "Վերնագրերին տուր գույն, պարբերություններին՝ այլ գույն։",
            "Ստեղծիր `.highlight` class և կիրառիր 2 տեղում։",
        ],
        previewHeight: 260,
        preview: `<style>body{background:#111;color:#ddd}h1{color:gold}h2{color:#facc15;border-bottom:1px solid #444}.highlight{background:gold;color:#000;padding:0 4px}</style>
<h1>Outlaw Coding</h1><h2>Իմ մասին</h2><p>Ես <span class="highlight">վեբ ծրագրավորող</span> եմ։</p><h2>Հմտություններ</h2><p><span class="highlight">HTML</span>, CSS, JavaScript</p>`,
    },
};

export const day9 = {
    day: 9,
    title: "Գույներ, Ֆոներ, Սահմաններ և Չափեր",
    topics: [
        {
            title: "Գույներ (Colors)",
            intro: "CSS-ում գույնը կարելի է գրել մի քանի ձևով։",
            sections: [
                {
                    heading: "Գույնի ձևաչափերը",
                    table: {
                        head: ["Ձևաչափ", "Օրինակ"],
                        rows: [
                            ["Անուն", "`red`, `gold`, `tomato`"],
                            ["HEX", "`#facc15`"],
                            ["RGB", "`rgb(250, 204, 21)`"],
                            ["RGBA (թափանցիկությամբ)", "`rgba(0, 0, 0, 0.5)`"],
                            ["HSL", "`hsl(48, 96%, 53%)`"],
                        ],
                    },
                    examples: [
                        {
                            title: "Color Formats",
                            html: `<p class="a">color: tomato</p>
<p class="b">color: #2563eb</p>
<p class="c">color: rgb(22, 163, 74)</p>`,
                            css: `.a { color: tomato; }
.b { color: #2563eb; }
.c { color: rgb(22, 163, 74); }`,
                            outputHeight: 140,
                        },
                    ],
                },
            ],
        },
        {
            title: "Ֆոներ (Backgrounds)",
            intro: "Ֆոնը կարող է լինել գույն, նկար կամ գրադիենտ։",
            sections: [
                {
                    heading: "Background հատկություններ",
                    bullets: [
                        "`background-color` — ֆոնի գույն։",
                        "`background-image: url(...)` — ֆոնի նկար։",
                        "`background-size: cover` — նկարը ծածկում է ամբողջ տուփը։",
                        "`background-repeat: no-repeat` — նկարը չի կրկնվում։",
                        "`background-position: center` — նկարը կենտրոնում է։",
                    ],
                    examples: [
                        {
                            title: "Background",
                            html: `<div class="hero">Բարի գալուստ</div>`,
                            css: `.hero {
  background-color: #111;
  background-image: linear-gradient(135deg, #111, #854d0e);
  color: gold;
  padding: 40px;
  font-size: 24px;
}`,
                            outputHeight: 150,
                        },
                    ],
                },
            ],
        },
        {
            title: "Սահմաններ (Borders)",
            sections: [
                {
                    heading: "border և border-radius",
                    bullets: [
                        "Կարճ ձև՝ `border: 2px solid gold;` (հաստություն, ոճ, գույն)։",
                        "Ոճեր՝ `solid`, `dashed`, `dotted`, `double`։",
                        "`border-radius` — կլորացնում է անկյունները։ `50%`-ը քառակուսին դարձնում է շրջան։",
                    ],
                    examples: [
                        {
                            title: "Borders",
                            html: `<div class="box solid">solid</div>
<div class="box dashed">dashed</div>
<div class="box round">radius</div>`,
                            css: `.box { display: inline-block; padding: 16px; margin: 6px; }
.solid { border: 3px solid gold; }
.dashed { border: 3px dashed crimson; }
.round { border: 3px solid teal; border-radius: 50%; }`,
                            outputHeight: 120,
                        },
                    ],
                },
            ],
        },
        {
            title: "Չափեր և միավորներ",
            sections: [
                {
                    heading: "width, height և միավորներ",
                    table: {
                        head: ["Միավոր", "Իմաստը"],
                        rows: [
                            ["`px`", "Ֆիքսված պիքսելներ"],
                            ["`%`", "Ծնողի չափից տոկոս"],
                            ["`em`", "Ծնողի font-size-ի նկատմամբ"],
                            ["`rem`", "html-ի font-size-ի նկատմամբ (սովորաբար 16px)"],
                            ["`vw` / `vh`", "Էկրանի լայնության / բարձրության 1%-ը"],
                        ],
                    },
                    examples: [
                        {
                            title: "Sizes",
                            html: `<div class="half">width: 50%</div>
<div class="fixed">width: 200px</div>`,
                            css: `div { background: gold; margin: 8px 0; padding: 8px; }
.half { width: 50%; }
.fixed { width: 200px; }`,
                            outputHeight: 120,
                        },
                    ],
                    tip: "Տառաչափերի համար օգտագործիր `rem`, որպեսզի կայքը հարգի օգտատիրոջ բրաուզերի կարգավորումները։",
                },
            ],
        },
    ],
    assignment: {
        title: "Գունավոր Բիզնես Քարտ",
        steps: [
            "Ստեղծիր `.card` div՝ անունով, մասնագիտությամբ և email-ով։",
            "Տուր ֆոնի գրադիենտ, `border` և `border-radius`։",
            "Լայնությունը դարձրու `320px`, տեքստերին տուր տարբեր գույներ։",
        ],
        previewHeight: 230,
        preview: `<style>.card{width:320px;padding:20px;border-radius:16px;border:2px solid gold;background:linear-gradient(135deg,#111,#3f3f46);color:#eee;font-family:sans-serif}.card h2{color:gold;margin:0}.card p{margin:6px 0}.card a{color:#38bdf8}</style>
<div class="card"><h2>Աննա Պետրոսյան</h2><p>Frontend Developer</p><a href="#">anna@example.com</a></div>`,
    },
};

export const day10 = {
    day: 10,
    title: "CSS Box Model",
    topics: [
        {
            title: "Ի՞նչ է Box Model-ը",
            intro: "Էջի յուրաքանչյուր element ուղղանկյուն «տուփ» է, որը բաղկացած է 4 շերտից։",
            sections: [
                {
                    heading: "4 շերտերը (ներսից դուրս)",
                    bullets: [
                        "**Content** — բուն բովանդակությունը (տեքստ, նկար)։",
                        "**Padding** — ներքին տարածություն content-ի և border-ի միջև։",
                        "**Border** — եզրագիծը։",
                        "**Margin** — արտաքին տարածություն՝ մյուս element-ներից։",
                    ],
                    examples: [
                        {
                            title: "Box Model",
                            html: `<div class="box">Content</div>`,
                            css: `.box {
  width: 150px;
  padding: 20px;
  border: 5px solid gold;
  margin: 30px;
  background: #fef9c3;
}`,
                            notes: ["padding — ներսում", "border — եզր", "margin — դրսում"],
                            outputHeight: 160,
                        },
                    ],
                    tip: "Բրաուզերի DevTools-ում (F12) սեղմիր element-ի վրա, և կտեսնես նրա box model-ը գունավոր սխեմայով։",
                },
            ],
        },
        {
            title: "Padding և Margin",
            sections: [
                {
                    heading: "Կարճ գրելաձևեր",
                    table: {
                        head: ["Գրելաձև", "Իմաստը"],
                        rows: [
                            ["`margin: 10px;`", "Բոլոր 4 կողմերը"],
                            ["`margin: 10px 20px;`", "վերև/ներքև 10, ձախ/աջ 20"],
                            ["`margin: 5px 10px 15px 20px;`", "վերև, աջ, ներքև, ձախ (ժամացույցի սլաքով)"],
                            ["`margin: 0 auto;`", "Block element-ը կենտրոնում է հորիզոնական"],
                        ],
                    },
                    examples: [
                        {
                            title: "Centering",
                            html: `<div class="center">Ես կենտրոնում եմ</div>`,
                            css: `.center {
  width: 200px;
  margin: 20px auto;
  padding: 12px 24px;
  background: gold;
  text-align: center;
}`,
                            outputHeight: 110,
                        },
                    ],
                },
                {
                    heading: "Margin collapse",
                    bullets: [
                        "Երկու block element-ների ուղղահայաց margin-ները չեն գումարվում. վերցվում է մեծը։",
                        "Օր՝ `margin-bottom: 20px` և `margin-top: 30px` → միջև կլինի 30px, ոչ թե 50px։",
                    ],
                },
            ],
        },
        {
            title: "Ընդհանուր չափի հաշվարկ",
            sections: [
                {
                    heading: "Ինչքա՞ն տեղ է զբաղեցնում տուփը",
                    text: "Լռելյայն `width`-ը վերաբերում է միայն content-ին։ Իրական լայնությունը՝",
                    examples: [
                        {
                            title: "Formula",
                            file: "math.txt",
                            lang: "text",
                            code: `ընդհանուր լայնություն = width + padding(ձախ+աջ) + border(ձախ+աջ)
օրինակ՝ 150 + 20 + 20 + 5 + 5 = 200px`,
                        },
                    ],
                    tip: "Այս հաշվարկը հեշտացնում է `box-sizing: border-box`-ը, որը կսովորենք Օր 16-ում։",
                },
            ],
        },
    ],
    assignment: {
        title: "Երեք Քարտեր Box Model-ով",
        steps: [
            "Ստեղծիր 3 `.card` element իրար տակ։",
            "Տուր `padding: 20px`, `border` և `margin-bottom: 16px`։",
            "Կենտրոնացրու քարտերը `margin: 0 auto`-ով և `max-width: 400px`-ով։",
        ],
        previewHeight: 330,
        preview: `<style>.card{max-width:400px;margin:0 auto 16px;padding:20px;border:2px solid gold;border-radius:12px;background:#fffbeb;font-family:sans-serif}</style>
<div class="card"><b>HTML</b> — կառուցվածք</div><div class="card"><b>CSS</b> — ձևավորում</div><div class="card"><b>JS</b> — ինտերակտիվություն</div>`,
    },
};

export const day11 = {
    day: 11,
    title: "Տեքստի Ձևավորում և Փոխակերպում",
    topics: [
        {
            title: "Տեքստի հարթեցում և տարածություններ",
            sections: [
                {
                    heading: "Հիմնական հատկություններ",
                    table: {
                        head: ["Հատկություն", "Արժեքներ"],
                        rows: [
                            ["`text-align`", "`left`, `center`, `right`, `justify`"],
                            ["`line-height`", "Տողերի բարձրություն, օր՝ `1.6`"],
                            ["`letter-spacing`", "Տառերի միջև տարածություն"],
                            ["`word-spacing`", "Բառերի միջև տարածություն"],
                            ["`text-indent`", "Առաջին տողի նահանջ"],
                        ],
                    },
                    examples: [
                        {
                            title: "Text Spacing",
                            html: `<h2>OUTLAW</h2>
<p>Սա պարբերություն է մեծ line-height-ով, որը տեքստը դարձնում է ավելի հեշտ կարդացվող։</p>`,
                            css: `h2 { text-align: center; letter-spacing: 8px; }
p { line-height: 1.9; text-indent: 30px; }`,
                            outputHeight: 150,
                        },
                    ],
                },
            ],
        },
        {
            title: "Text Decoration",
            sections: [
                {
                    heading: "Գծեր տեքստի վրա",
                    bullets: [
                        "`text-decoration: underline` — ընդգծում ներքևից։",
                        "`overline` — վերևից, `line-through` — վրայից (հին գին)։",
                        "`none` — հանում է, օր՝ հղումների ընդգծումը։",
                        "Կարելի է տալ գույն և ոճ՝ `underline wavy red`։",
                    ],
                    examples: [
                        {
                            title: "Decoration",
                            html: `<p class="old">12000֏</p>
<p class="new">9000֏</p>
<a href="#">Հղում առանց գծի</a>`,
                            css: `.old { text-decoration: line-through; color: gray; }
.new { text-decoration: underline wavy crimson; }
a { text-decoration: none; color: teal; }`,
                            outputHeight: 150,
                        },
                    ],
                },
            ],
        },
        {
            title: "Text Transform և Shadow",
            sections: [
                {
                    heading: "text-transform",
                    bullets: [
                        "`uppercase` — ԲՈԼՈՐԸ ՄԵԾԱՏԱՌ։",
                        "`lowercase` — բոլորը փոքրատառ։",
                        "`capitalize` — Ամեն Բառի Առաջին Տառը Մեծ։",
                    ],
                },
                {
                    heading: "text-shadow",
                    bullets: ["Գրելաձև՝ `text-shadow: x y blur color;`"],
                    examples: [
                        {
                            title: "Transform & Shadow",
                            html: `<h1>outlaw coding</h1>`,
                            css: `h1 {
  text-transform: uppercase;
  color: gold;
  text-shadow: 3px 3px 6px black;
}`,
                            outputHeight: 100,
                        },
                    ],
                },
            ],
        },
    ],
    assignment: {
        title: "Ձևավորիր Հոդված",
        steps: [
            "Վերնագիրը `uppercase` և `letter-spacing`-ով։",
            "Պարբերություններին տուր `line-height: 1.7` և `text-align: justify`։",
            "Հղումներից հանիր ընդգծումը, իսկ «հին գինը» գծիր `line-through`-ով։",
        ],
        previewHeight: 230,
        preview: `<style>body{font-family:Georgia,serif;max-width:520px}h1{text-transform:uppercase;letter-spacing:4px;text-shadow:2px 2px 0 gold}p{line-height:1.7;text-align:justify}a{text-decoration:none;color:#b45309}.old{text-decoration:line-through;color:#999}</style>
<h1>Ինչու սովորել CSS</h1><p>CSS-ը կայքին տալիս է կյանք։ Առանց դրա բոլոր էջերը կլինեին սև ու սպիտակ։ <a href="#">Կարդալ ավելին</a></p><p>Դասընթացի գինը՝ <span class="old">50000֏</span> <b>0֏</b></p>`,
    },
};

export const day12 = {
    day: 12,
    title: "CSS Տառատեսակներ (Fonts)",
    topics: [
        {
            title: "font-family",
            sections: [
                {
                    heading: "Տառատեսակների ընտանիքներ",
                    bullets: [
                        "`serif` — «պոչերով» տառեր (Times, Georgia)։",
                        "`sans-serif` — առանց պոչերի (Arial, Inter)։",
                        "`monospace` — բոլոր տառերը նույն լայնության (կոդի համար)։",
                        "Միշտ գրիր մի քանի տարբերակ (fallback)՝ վերջում ընդհանուր ընտանիքը։",
                    ],
                    examples: [
                        {
                            title: "Font Family",
                            html: `<p class="s">Serif — Georgia</p>
<p class="ss">Sans-serif — Arial</p>
<p class="m">Monospace — code</p>`,
                            css: `.s { font-family: Georgia, serif; }
.ss { font-family: Arial, Helvetica, sans-serif; }
.m { font-family: "Courier New", monospace; }`,
                            outputHeight: 140,
                        },
                    ],
                },
            ],
        },
        {
            title: "Չափ, հաստություն, ոճ",
            sections: [
                {
                    heading: "font-size, font-weight, font-style",
                    table: {
                        head: ["Հատկություն", "Օրինակ"],
                        rows: [
                            ["`font-size`", "`16px`, `1.5rem`"],
                            ["`font-weight`", "`400` (normal), `700` (bold), `100`–`900`"],
                            ["`font-style`", "`normal`, `italic`"],
                            ["`font` (կարճ)", "`italic 700 20px Arial, sans-serif`"],
                        ],
                    },
                    examples: [
                        {
                            title: "Font Weight",
                            html: `<p class="w3">weight 300</p>
<p class="w7">weight 700</p>
<p class="it">italic 1.4rem</p>`,
                            css: `.w3 { font-weight: 300; }
.w7 { font-weight: 700; }
.it { font-style: italic; font-size: 1.4rem; }`,
                            outputHeight: 140,
                        },
                    ],
                },
            ],
        },
        {
            title: "Google Fonts",
            intro: "Google Fonts-ը անվճար տառատեսակների մեծ գրադարան է, որոնցից շատերն ունեն հայերեն տառեր (օր՝ Noto Sans Armenian)։",
            sections: [
                {
                    heading: "Ինչպես միացնել",
                    bullets: [
                        "Բացիր fonts.google.com, ընտրիր տառատեսակ և պատճենիր `<link>`-ը։",
                        "Տեղադրիր այն `<head>`-ում՝ քո `style.css`-ից առաջ։",
                        "CSS-ում գրիր `font-family`-ով։",
                    ],
                    examples: [
                        {
                            title: "Google Fonts",
                            file: "index.html",
                            code: `<head>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Armenian:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>`,
                        },
                        {
                            title: "Use the font",
                            file: "style.css",
                            lang: "css",
                            code: `body {
  font-family: "Noto Sans Armenian", sans-serif;
}`,
                        },
                    ],
                    tip: "Մեկ կայքում 2 տառատեսակից ավելի մի օգտագործիր. մեկը վերնագրերի, մյուսը տեքստի համար։",
                },
            ],
        },
    ],
    assignment: {
        title: "Տիպոգրաֆիկ Պոստեր",
        steps: [
            "Միացրու 2 Google Font. մեկը վերնագրի, մյուսը տեքստի համար։",
            "Վերնագիրը `font-weight: 900` և մեծ `font-size`-ով։",
            "Ենթավերնագիրը `italic`, տեքստը՝ `1rem`։",
        ],
        previewHeight: 230,
        preview: `<style>body{background:#111;color:#eee;font-family:Arial,sans-serif;text-align:center;padding:20px}h1{font-family:Impact,sans-serif;font-size:56px;color:gold;margin:0;letter-spacing:2px}h3{font-style:italic;font-weight:300;font-family:Georgia,serif}</style>
<h1>CODE HARD</h1><h3>Սովորիր ամեն օր</h3><p>Outlaw Coding · 100 օր</p>`,
    },
};
