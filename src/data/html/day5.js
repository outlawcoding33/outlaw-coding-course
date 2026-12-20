// Օր 05 — HTML Ձևեր (Forms)
export default {
    day: 5,
    title: "HTML Ձևեր (Forms)",
    topics: [
        {
            title: "<form> և <input>",
            intro: "Ձևը (form) օգտատիրոջից տվյալներ հավաքելու միջոցն է՝ գրանցում, մուտք, որոնում, հետադարձ կապ։",
            sections: [
                {
                    heading: "<form> tag-ը",
                    bullets: [
                        "`<form>`-ը բոլոր դաշտերի «տուփն» է։",
                        "`action` — որտեղ ուղարկել տվյալները (URL)։",
                        "`method` — ինչպես ուղարկել՝ `get` (URL-ում) կամ `post` (թաքնված)։",
                    ],
                },
                {
                    heading: "<input> tag-ը",
                    bullets: [
                        "`<input>`-ը փակվող tag չունի (self-closing)։",
                        "`name` — դաշտի անունը, որով տվյալը կուղարկվի։",
                        "`placeholder` — մոխրագույն հուշում դաշտի մեջ։",
                    ],
                    examples: [
                        {
                            title: "Simple Form",
                            file: "form.html",
                            code: `<form action="/search" method="get">
  <input type="text" name="query" placeholder="Որոնել...">
  <button type="submit">Որոնել</button>
</form>`,
                            notes: ["action — հասցե", "name — դաշտի անուն", "button — ուղարկում"],
                            output: true,
                            outputHeight: 90,
                        },
                    ],
                },
            ],
        },
        {
            title: "Input-ի տեսակներ",
            intro: "`type` attribute-ը որոշում է, թե ինչ դաշտ կլինի։ Ճիշտ type ընտրելը հեշտացնում է օգտատիրոջ աշխատանքը, հատկապես հեռախոսում։",
            sections: [
                {
                    heading: "Ամենատարածված type-երը",
                    table: {
                        head: ["type", "Ինչ է անում"],
                        rows: [
                            ["`text`", "Սովորական տեքստ"],
                            ["`email`", "Էլ. հասցե, ստուգում է @ նշանը"],
                            ["`password`", "Թաքցնում է գրածը"],
                            ["`number`", "Միայն թվեր, + և − կոճակներով"],
                            ["`date`", "Ամսաթվի ընտրիչ"],
                            ["`checkbox`", "Մի քանի տարբերակ ընտրելու համար"],
                            ["`radio`", "Միայն մեկ տարբերակ ընտրելու համար"],
                            ["`color`", "Գույնի ընտրիչ"],
                        ],
                    },
                    examples: [
                        {
                            title: "Input Types",
                            file: "inputs.html",
                            code: `<input type="email" placeholder="Email"><br><br>
<input type="password" placeholder="Գաղտնաբառ"><br><br>
<input type="number" value="18"><br><br>
<input type="date"><br><br>
<input type="color" value="#facc15">`,
                            output: true,
                            outputHeight: 230,
                        },
                    ],
                },
                {
                    heading: "Checkbox և Radio",
                    bullets: [
                        "Radio-ները նույն `name`-ով մեկ խումբ են կազմում, և կարելի է ընտրել միայն մեկը։",
                        "`checked` attribute-ը դաշտը նախապես ընտրված է դարձնում։",
                    ],
                    examples: [
                        {
                            title: "Checkbox & Radio",
                            file: "choices.html",
                            code: `<p>Ի՞նչ ես սովորում</p>
<input type="checkbox" checked> HTML
<input type="checkbox"> CSS
<p>Մակարդակ</p>
<input type="radio" name="level" checked> Սկսնակ
<input type="radio" name="level"> Միջին`,
                            output: true,
                            outputHeight: 170,
                        },
                    ],
                },
            ],
        },
        {
            title: "label, textarea և select",
            intro: "Լավ ձևում ամեն դաշտ ունի պարզ անվանում, իսկ երկար տեքստի և ընտրությունների համար կան հատուկ tag-եր։",
            sections: [
                {
                    heading: "<label>",
                    bullets: [
                        "`<label>`-ը դաշտի անվանումն է։",
                        "`for` attribute-ը պետք է համընկնի input-ի `id`-ի հետ։ Այդ դեպքում label-ին սեղմելը ակտիվացնում է դաշտը։",
                    ],
                    examples: [
                        {
                            title: "Label",
                            file: "label.html",
                            code: `<label for="name">Անուն</label>
<input type="text" id="name">`,
                            output: true,
                            outputHeight: 80,
                        },
                    ],
                },
                {
                    heading: "<textarea> և <select>",
                    bullets: [
                        "`<textarea>` — բազմատող տեքստ (օր՝ հաղորդագրություն)։ `rows`-ը որոշում է բարձրությունը։",
                        "`<select>` — բացվող ցուցակ, որի տարբերակները գրվում են `<option>`-ով։",
                    ],
                    examples: [
                        {
                            title: "Textarea & Select",
                            file: "message.html",
                            code: `<label for="city">Քաղաք</label>
<select id="city">
  <option>Երևան</option>
  <option>Գյումրի</option>
  <option>Վանաձոր</option>
</select>
<br><br>
<textarea rows="4" cols="30" placeholder="Քո հաղորդագրությունը"></textarea>`,
                            output: true,
                            outputHeight: 170,
                        },
                    ],
                },
            ],
        },
        {
            title: "Կոճակներ և ստուգում (Validation)",
            intro: "Բրաուզերը կարող է ինքը ստուգել դաշտերը, նախքան ձևը կուղարկվի, առանց JavaScript-ի։",
            sections: [
                {
                    heading: "<button> տեսակները",
                    bullets: [
                        "`type=\"submit\"` — ուղարկում է ձևը։",
                        "`type=\"reset\"` — մաքրում է բոլոր դաշտերը։",
                        "`type=\"button\"` — ոչինչ չի անում, մինչև JavaScript չավելացնես։",
                    ],
                },
                {
                    heading: "Ստուգման attribute-ներ",
                    table: {
                        head: ["Attribute", "Իմաստը"],
                        rows: [
                            ["`required`", "Դաշտը պարտադիր է"],
                            ["`minlength` / `maxlength`", "Տեքստի նվազագույն / առավելագույն երկարություն"],
                            ["`min` / `max`", "Թվի կամ ամսաթվի սահմաններ"],
                            ["`pattern`", "Ձևաչափ՝ regex-ով"],
                            ["`disabled`", "Դաշտը անջատված է"],
                        ],
                    },
                    examples: [
                        {
                            title: "Validation",
                            file: "signup.html",
                            code: `<form>
  <input type="email" placeholder="Email" required>
  <input type="password" placeholder="Գաղտնաբառ" minlength="6" required>
  <button type="submit">Գրանցվել</button>
  <button type="reset">Մաքրել</button>
</form>`,
                            output: true,
                            outputHeight: 90,
                        },
                    ],
                    tip: "Փորձիր սեղմել «Գրանցվել» դատարկ դաշտերով։ Բրաուզերը ինքը ցույց կտա սխալը։",
                },
            ],
        },
    ],
    assignment: {
        title: "Ստեղծիր Գրանցման Ձև",
        steps: [
            "Ավելացրու վերնագիր `<h1>`-ով։",
            "Անուն, email և գաղտնաբառ դաշտեր՝ `<label>`-ներով և `required`-ով։",
            "Սեռի ընտրություն `radio`-ներով, քաղաքի ընտրություն `<select>`-ով։",
            "«Իմ մասին» դաշտ `<textarea>`-ով և «Համաձայն եմ» `checkbox`։",
            "Վերջում՝ «Գրանցվել» և «Մաքրել» կոճակներ։",
        ],
        previewHeight: 520,
        preview: `<h1>Outlaw Coding — Գրանցում</h1>
<form>
  <p><label for="n">Անուն</label><br><input id="n" type="text" required></p>
  <p><label for="e">Email</label><br><input id="e" type="email" required></p>
  <p><label for="p">Գաղտնաբառ</label><br><input id="p" type="password" minlength="6" required></p>
  <p>Սեռ՝ <input type="radio" name="g"> Արական <input type="radio" name="g"> Իգական</p>
  <p><label for="c">Քաղաք</label> <select id="c"><option>Երևան</option><option>Գյումրի</option></select></p>
  <p><label for="a">Իմ մասին</label><br><textarea id="a" rows="3" cols="35"></textarea></p>
  <p><input type="checkbox" required> Համաձայն եմ կանոններին</p>
  <button type="submit">Գրանցվել</button> <button type="reset">Մաքրել</button>
</form>`,
    },
};
