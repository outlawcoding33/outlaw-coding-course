// Git & GitHub — Օր 26–27

export const day26 = {
    day: 26,
    title: "Git և GitHub",
    topics: [
        {
            title: "Ի՞նչ է Git-ը և GitHub-ը",
            intro: "Git-ը քո կոդի «ժամանակի մեքենան» է. այն հիշում է ամեն փոփոխություն, և ցանկացած պահի կարող ես վերադառնալ հին տարբերակին։",
            sections: [
                {
                    heading: "Git vs GitHub",
                    table: {
                        head: ["", "Git", "GitHub"],
                        rows: [
                            ["Ի՞նչ է", "Ծրագիր քո համակարգչում", "Կայք ինտերնետում"],
                            ["Ինչի համար", "Պահում է կոդի պատմությունը", "Պահում է repo-ները ամպում, թիմային աշխատանք"],
                            ["Առանց ինտերնետի", "Աշխատում է", "Չի աշխատում"],
                        ],
                    },
                },
                {
                    heading: "Հիմնական բառեր",
                    bullets: [
                        "**Repository (repo)** — նախագծի թղթապանակը՝ իր ամբողջ պատմությամբ։",
                        "**Commit** — «պահպանման կետ»՝ նկարագրությամբ։",
                        "**Push** — ուղարկել commit-ները GitHub։",
                        "**Pull** — ստանալ նոր փոփոխությունները GitHub-ից։",
                        "**Clone** — ներբեռնել repo-ն քո համակարգիչ։",
                    ],
                },
            ],
        },
        {
            title: "Տեղադրում և առաջին կարգավորում",
            sections: [
                {
                    heading: "Տեղադրում",
                    bullets: [
                        "Ներբեռնիր Git-ը git-scm.com կայքից և տեղադրիր։",
                        "Գրանցվիր github.com-ում։",
                        "Ստուգիր տերմինալում՝ `git --version`։",
                    ],
                },
                {
                    heading: "Ով ես դու",
                    text: "Git-ը ամեն commit-ի վրա գրում է հեղինակին։ Սա արվում է մեկ անգամ՝",
                    examples: [
                        {
                            title: "Git Config",
                            file: "terminal",
                            lang: "bash",
                            code: `git config --global user.name "Քո Անունը"
git config --global user.email "you@example.com"
# ստուգել
git config --list`,
                        },
                    ],
                    tip: "Email-ը պետք է նույնը լինի, ինչ GitHub account-ում, որ commit-ները կապվեն քո պրոֆիլին։",
                },
            ],
        },
        {
            title: "Առաջին repo-ն և commit-ը",
            sections: [
                {
                    heading: "Աշխատանքի 3 փուլերը",
                    bullets: [
                        "**Working directory** — ֆայլերը, որոնց վրա աշխատում ես։",
                        "**Staging area** — ֆայլերը, որոնք պատրաստ են commit-ի (`git add`)։",
                        "**Repository** — պահպանված պատմությունը (`git commit`)։",
                    ],
                    examples: [
                        {
                            title: "First Commit",
                            file: "terminal",
                            lang: "bash",
                            code: `mkdir my-site
cd my-site
git init                  # ստեղծում է repo
git status                # ինչ է փոխվել
git add index.html        # մեկ ֆայլ staging
git add .                 # բոլոր ֆայլերը
git commit -m "Առաջին էջը"
git log --oneline         # commit-ների պատմություն`,
                        },
                    ],
                },
                {
                    heading: ".gitignore",
                    bullets: [
                        "Ֆայլ, որտեղ գրում ես, թե ինչը Git-ը պետք է անտեսի։",
                        "Միշտ ավելացրու `node_modules` և `dist`։ Դրանք մեծ են և ստեղծվում են ավտոմատ։",
                    ],
                },
            ],
        },
        {
            title: "GitHub-ում հրապարակում",
            sections: [
                {
                    heading: "Push GitHub",
                    bullets: [
                        "GitHub-ում սեղմիր **New repository**, տուր անուն և սեղմիր Create։",
                        "Պատճենիր repo-ի հղումը և կապիր քո լոկալ repo-ի հետ։",
                    ],
                    examples: [
                        {
                            title: "Push",
                            file: "terminal",
                            lang: "bash",
                            code: `git remote add origin https://github.com/username/my-site.git
git branch -M main
git push -u origin main
# հետագայում բավական է
git push`,
                        },
                    ],
                },
                {
                    heading: "GitHub Pages",
                    bullets: [
                        "Repo-ի **Settings → Pages** բաժնում ընտրիր `main` branch և սեղմիր Save։",
                        "Մի քանի րոպեից կայքդ հասանելի կլինի `https://username.github.io/my-site/` հասցեով։",
                        "Outlaw Coding կայքը նույնպես հրապարակված է GitHub Pages-ով 🚀",
                    ],
                },
            ],
        },
    ],
    assignment: {
        title: "Հրապարակիր Քո Landing Page-ը",
        steps: [
            "Օր 25-ի landing page-ի թղթապանակում արա `git init`։",
            "Արա առնվազն 3 commit՝ իմաստալից հաղորդագրություններով։",
            "Ստեղծիր GitHub repo և արա `push`։",
            "Միացրու GitHub Pages-ը և կիսվիր հղումով 🎉",
        ],
    },
};

export const day27 = {
    day: 27,
    title: "Branching և Merging",
    topics: [
        {
            title: "Ի՞նչ է Branch-ը",
            intro: "Branch-ը (ճյուղ) նախագծի զուգահեռ տարբերակն է։ Կարող ես փորձել նոր գաղափար՝ առանց վտանգելու աշխատող կոդը։",
            sections: [
                {
                    heading: "Ինչու օգտագործել",
                    bullets: [
                        "`main` branch-ը միշտ աշխատող տարբերակն է։",
                        "Ամեն նոր ֆունկցիայի համար ստեղծում ես առանձին branch (օր՝ `feature/contact-form`)։",
                        "Երբ պատրաստ է, միավորում ես `main`-ի հետ (merge)։",
                    ],
                    examples: [
                        {
                            title: "Branch Diagram",
                            file: "history",
                            lang: "text",
                            code: `main:     A --- B ----------- E (merge)
                \\               /
feature:         C ---- D -----`,
                        },
                    ],
                },
            ],
        },
        {
            title: "Branch-երի հրամաններ",
            sections: [
                {
                    heading: "Ստեղծել, փոխել, ջնջել",
                    examples: [
                        {
                            title: "Branches",
                            file: "terminal",
                            lang: "bash",
                            code: `git branch                    # բոլոր branch-երը
git branch feature/navbar     # ստեղծել
git switch feature/navbar     # անցնել
git switch -c feature/footer  # ստեղծել և անցնել
git branch -d feature/navbar  # ջնջել (merge-ից հետո)`,
                        },
                    ],
                    tip: "Հին ձեռնարկներում կտեսնես `git checkout`. նույն բանն է, բայց `git switch`-ը ավելի պարզ է։",
                },
            ],
        },
        {
            title: "Merge և կոնֆլիկտներ",
            sections: [
                {
                    heading: "Merge",
                    examples: [
                        {
                            title: "Merge",
                            file: "terminal",
                            lang: "bash",
                            code: `git switch main
git merge feature/navbar
git push`,
                        },
                    ],
                },
                {
                    heading: "Merge conflict",
                    bullets: [
                        "Կոնֆլիկտ է լինում, երբ երկու branch-երը փոխել են նույն տողը։",
                        "Git-ը ֆայլում նշում է երկու տարբերակները հատուկ նշաններով։",
                        "Դու ընտրում ես ճիշտը, ջնջում նշանները, հետո `git add` և `git commit`։",
                    ],
                    examples: [
                        {
                            title: "Conflict",
                            file: "index.html",
                            lang: "text",
                            code: `<<<<<<< HEAD
<h1>Բարի գալուստ</h1>
=======
<h1>Ողջույն</h1>
>>>>>>> feature/title`,
                        },
                    ],
                    tip: "VS Code-ը ցույց է տալիս «Accept Current / Accept Incoming» կոճակներ, որոնք հեշտացնում են կոնֆլիկտի լուծումը։",
                },
            ],
        },
        {
            title: "Pull Request և թիմային աշխատանք",
            sections: [
                {
                    heading: "Pull Request (PR)",
                    bullets: [
                        "Push արա քո branch-ը՝ `git push -u origin feature/navbar`։",
                        "GitHub-ում սեղմիր **Compare & pull request**։",
                        "Թիմակիցները կարդում են կոդը, թողնում մեկնաբանություններ, հետո սեղմում **Merge**։",
                    ],
                },
                {
                    heading: "Օգտակար հրամաններ",
                    table: {
                        head: ["Հրաման", "Ինչ է անում"],
                        rows: [
                            ["`git clone <url>`", "Ներբեռնում է repo-ն"],
                            ["`git pull`", "Ստանում է նոր փոփոխությունները"],
                            ["`git diff`", "Ցույց է տալիս, թե ինչ է փոխվել"],
                            ["`git restore file`", "Չեղարկում է ֆայլի չպահպանված փոփոխությունները"],
                            ["`git stash`", "Ժամանակավոր «թաքցնում» է փոփոխությունները"],
                        ],
                    },
                },
            ],
        },
    ],
    assignment: {
        title: "Branch-ով Նոր Բաժին",
        steps: [
            "Քո landing page repo-ում ստեղծիր `feature/pricing` branch։",
            "Ավելացրու գնացուցակի բաժին և արա commit։",
            "Push արա branch-ը և GitHub-ում բացիր Pull Request։",
            "Merge արա PR-ը և ստուգիր GitHub Pages-ում։",
        ],
    },
};
