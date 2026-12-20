// Օր 04 — Ցուցակներ և Աղյուսակներ
export default {
    day: 4,
    title: "Ցուցակներ և Աղյուսակներ",
    topics: [
        {
            title: "HTML Աղյուսակներ (Tables)",
            intro:
                "Աղյուսակը տվյալները ցույց է տալիս տողերով և սյուներով՝ օրինակ գնացուցակ, դասացուցակ կամ արդյունքների ցանկ։",
            sections: [
                {
                    heading: "Աղյուսակի հիմնական tag-երը",
                    table: {
                        head: ["Tag", "Ինչի համար է"],
                        rows: [
                            ["`<table>`", "Ամբողջ աղյուսակի «տուփը»"],
                            ["`<tr>`", "Մեկ տող (table row)"],
                            ["`<th>`", "Վերնագրի բջիջ (table header)՝ լռելյայն bold և կենտրոնում"],
                            ["`<td>`", "Սովորական բջիջ (table data)"],
                        ],
                    },
                    examples: [
                        {
                            title: "Simple Table",
                            file: "table.html",
                            code: `<table>
  <tr>
    <th>Անուն</th>
    <th>Տարիք</th>
  </tr>
  <tr>
    <td>Արամ</td>
    <td>21</td>
  </tr>
  <tr>
    <td>Անի</td>
    <td>19</td>
  </tr>
</table>`,
                            notes: ["<th> — վերնագիր", "<tr> — տող", "<td> — տվյալ"],
                            output: true,
                            outputHeight: 150,
                        },
                    ],
                },
                {
                    heading: "thead, tbody, tfoot և caption",
                    bullets: [
                        "`<caption>` — աղյուսակի անունը, գրվում է `<table>`-ից անմիջապես հետո։",
                        "`<thead>` — վերնագրի տողերը, `<tbody>` — հիմնական տվյալները, `<tfoot>` — ամփոփումը։",
                        "Այս tag-երը կոդը դարձնում են ավելի կարդացվող և օգնում են screen reader-ներին։",
                    ],
                    examples: [
                        {
                            title: "Table Sections",
                            file: "prices.html",
                            code: `<table>
  <caption>Գնացուցակ</caption>
  <thead>
    <tr><th>Ապրանք</th><th>Գին</th></tr>
  </thead>
  <tbody>
    <tr><td>Սուրճ</td><td>800֏</td></tr>
    <tr><td>Թեյ</td><td>500֏</td></tr>
  </tbody>
  <tfoot>
    <tr><td>Ընդամենը</td><td>1300֏</td></tr>
  </tfoot>
</table>`,
                            output: true,
                            outputHeight: 200,
                        },
                    ],
                },
                {
                    heading: "colspan և rowspan",
                    bullets: [
                        "`colspan=\"2\"` — բջիջը զբաղեցնում է 2 սյուն։",
                        "`rowspan=\"2\"` — բջիջը զբաղեցնում է 2 տող։",
                    ],
                    examples: [
                        {
                            title: "Colspan & Rowspan",
                            file: "schedule.html",
                            code: `<table>
  <tr>
    <th colspan="2">Դասացուցակ</th>
  </tr>
  <tr>
    <td rowspan="2">Երկուշաբթի</td>
    <td>HTML</td>
  </tr>
  <tr>
    <td>CSS</td>
  </tr>
</table>`,
                            output: true,
                            outputHeight: 150,
                        },
                    ],
                    tip: "Աղյուսակը օգտագործիր միայն **տվյալների** համար, ոչ թե էջի դասավորության (layout) համար։ Layout-ի համար կա CSS Flexbox և Grid։",
                },
            ],
        },
        {
            title: "HTML Ցուցակներ (Lists)",
            intro: "Ցուցակները օգնում են տեղեկությունը ներկայացնել կետերով՝ կարգավորված կամ անկարգ։",
            sections: [
                {
                    heading: "Անկարգ ցուցակ — <ul>",
                    bullets: [
                        "`<ul>` (unordered list) — կետերով ցուցակ, որտեղ հերթականությունը կարևոր չէ։",
                        "Ամեն կետ գրվում է `<li>` (list item) tag-ով։",
                    ],
                    examples: [
                        {
                            title: "Unordered List",
                            file: "ul.html",
                            code: `<h3>Գնումների ցուցակ</h3>
<ul>
  <li>Հաց</li>
  <li>Կաթ</li>
  <li>Խնձոր</li>
</ul>`,
                            output: true,
                            outputHeight: 150,
                        },
                    ],
                },
                {
                    heading: "Կարգավորված ցուցակ — <ol>",
                    bullets: [
                        "`<ol>` (ordered list) — համարակալված ցուցակ, որտեղ հերթականությունը կարևոր է։",
                        "`type` attribute-ով կարող ես փոխել համարակալումը՝ `1`, `A`, `a`, `I`, `i`։",
                        "`start=\"5\"` — համարակալումը սկսում է 5-ից։",
                    ],
                    examples: [
                        {
                            title: "Ordered List",
                            file: "ol.html",
                            code: `<h3>Ինչպես պատրաստել թեյ</h3>
<ol type="1">
  <li>Եռացրու ջուրը</li>
  <li>Թեյը դիր բաժակի մեջ</li>
  <li>Լցրու ջուրը և սպասիր 3 րոպե</li>
</ol>`,
                            output: true,
                            outputHeight: 150,
                        },
                    ],
                },
                {
                    heading: "Նկարագրական ցուցակ — <dl>",
                    bullets: [
                        "`<dl>` — description list, տերմինների և դրանց բացատրությունների համար։",
                        "`<dt>` — տերմինը, `<dd>` — բացատրությունը։",
                    ],
                    examples: [
                        {
                            title: "Description List",
                            file: "dl.html",
                            code: `<dl>
  <dt>HTML</dt>
  <dd>Էջի կառուցվածքն է</dd>
  <dt>CSS</dt>
  <dd>Էջի տեսքն ու ձևավորումն է</dd>
</dl>`,
                            output: true,
                            outputHeight: 150,
                        },
                    ],
                },
            ],
        },
        {
            title: "HTML Lists + Tables միասին",
            intro: "Իրական էջերում ցուցակներն ու աղյուսակները հաճախ օգտագործվում են միասին, և ցուցակները կարող են լինել իրար մեջ (nested)։",
            sections: [
                {
                    heading: "Ներդրված ցուցակներ (Nested Lists)",
                    bullets: [
                        "Ցուցակը կարող ես դնել մեկ այլ `<li>`-ի ներսում։",
                        "Այսպես են սարքվում մենյուներ, բովանդակության ցանկեր և ենթակետեր։",
                    ],
                    examples: [
                        {
                            title: "Nested List",
                            file: "nested.html",
                            code: `<ul>
  <li>Frontend
    <ul>
      <li>HTML</li>
      <li>CSS</li>
      <li>JavaScript</li>
    </ul>
  </li>
  <li>Backend</li>
</ul>`,
                            output: true,
                            outputHeight: 170,
                        },
                    ],
                },
                {
                    heading: "Ցուցակ աղյուսակի ներսում",
                    bullets: [
                        "`<td>`-ի ներսում կարող ես գրել ցանկացած HTML, այդ թվում՝ ցուցակ։",
                    ],
                    examples: [
                        {
                            title: "List inside Table",
                            file: "menu.html",
                            code: `<table>
  <tr><th>Ուտեստ</th><th>Բաղադրություն</th></tr>
  <tr>
    <td>Պիցցա</td>
    <td>
      <ul>
        <li>Պանիր</li>
        <li>Լոլիկ</li>
      </ul>
    </td>
  </tr>
</table>`,
                            output: true,
                            outputHeight: 170,
                        },
                    ],
                    tip: "Մի մոռացիր փակել բոլոր `<li>`, `<tr>` և `<td>` tag-երը։ Ճիշտ indentation-ը օգնում է չսխալվել։",
                },
            ],
        },
        {
            title: "Block և Inline տարրեր",
            intro: "HTML-ի բոլոր element-ները ունեն լռելյայն ցուցադրման ձև՝ block կամ inline։",
            sections: [
                {
                    heading: "Block տարրեր",
                    bullets: [
                        "Միշտ սկսվում են նոր տողից։",
                        "Զբաղեցնում են ամբողջ հասանելի լայնությունը։",
                        "Օրինակներ՝ `<div>`, `<p>`, `<h1>`–`<h6>`, `<ul>`, `<table>`, `<section>`։",
                    ],
                },
                {
                    heading: "Inline տարրեր",
                    bullets: [
                        "Չեն սկսվում նոր տողից, մնում են տեքստի մեջ։",
                        "Զբաղեցնում են այնքան տեղ, որքան իրենց բովանդակությունն է։",
                        "Օրինակներ՝ `<span>`, `<a>`, `<b>`, `<img>`, `<strong>`, `<em>`։",
                    ],
                    examples: [
                        {
                            title: "Block vs Inline",
                            file: "display.html",
                            code: `<div style="background: gold;">Ես div եմ (block)</div>
<div style="background: khaki;">Ես էլ div եմ</div>
<p>
  Սա պարբերություն է, իսկ
  <span style="background: gold;">ես span եմ (inline)</span>
  և մնում եմ նույն տողում։
</p>`,
                            notes: ["div — block", "span — inline", "p — block"],
                            output: true,
                            outputHeight: 160,
                        },
                    ],
                },
                {
                    heading: "<div> և <span>",
                    bullets: [
                        "`<div>`-ը ընդհանուր block «տուփ» է՝ մյուս element-ները խմբավորելու համար։",
                        "`<span>`-ը ընդհանուր inline «տուփ» է՝ տեքստի մի մասը ձևավորելու համար։",
                        "Երկուսն էլ իրենք իրենցով ոչինչ չեն ցույց տալիս, բայց CSS-ի հետ դառնում են շատ հզոր։",
                    ],
                },
            ],
        },
    ],
};
