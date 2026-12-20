# ⚡ Outlaw Coding

Հայերեն Frontend դասընթաց՝ HTML, CSS, Git, Tailwind, JavaScript, React։
React + Vite + Tailwind, հրապարակվում է GitHub Pages-ում։

## Աշխատեցնել
```bash
npm install
npm run dev      # լոկալ
.\deploy.ps1     # git push + build + GitHub Pages
```

## Ինչպես ավելացնել նոր օր
1. Ստեղծիր `src/data/<course>/dayN.js` (նայիր `src/data/html/day5.js`-ին որպես օրինակ)։
2. Ավելացրու այն `src/data/lessons.js`-ում։
3. Դասընթացի էջում քարտին տուր `link: "/courses/<course>/day/N"`։

Օրվա և թեմաների էջերը (`/courses/:course/day/:day/topic/:n`) կստեղծվեն ավտոմատ՝ նույն դիզայնով։
Թեմայի բաժինները կարող են ունենալ `text`, `bullets`, `table`, `examples` (կոդ + իրական արդյունք), `tip`։
