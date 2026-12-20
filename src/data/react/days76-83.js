// React — Օր 76–83
// `jsx` օրինակները աշխատում են էջում․ App կոմպոնենտը ավտոմատ նկարվում է։

const rx = (title, jsx, outputHeight = 180, notes) => ({ title, jsx, outputHeight, notes });
const file = (title, name, code, lang = "js") => ({ title, file: name, lang, code });

export const day76 = {
    day: 76,
    title: "Սկիզբ React-ի հետ",
    topics: [
        {
            title: "Ի՞նչ է React-ը",
            intro: "React-ը JavaScript գրադարան է ինտերֆեյսներ ստեղծելու համար, որը ստեղծել է Meta-ն։ Այն օգտագործում են Facebook, Instagram, Netflix, Airbnb… և Outlaw Coding-ը։",
            sections: [
                {
                    heading: "Ինչու React",
                    bullets: [
                        "**Կոմպոնենտներ** — էջը բաժանում ենք փոքր, վերօգտագործվող մասերի։",
                        "**Declarative** — նկարագրում ենք, թե ինչ պետք է երևա, React-ը ինքն է թարմացնում DOM-ը։",
                        "**Virtual DOM** — փոխում է միայն այն, ինչ իսկապես փոխվել է։",
                        "Հսկայական համայնք և աշխատատեղեր 💼",
                    ],
                    examples: [rx("First Component", `function App() {
  return <h1>Բարև, React ⚛️</h1>;
}`, 90)],
                },
            ],
        },
        {
            title: "Նախագծի ստեղծում Vite-ով",
            sections: [
                {
                    heading: "Տեղադրում",
                    examples: [
                        file("Create App", "terminal", `npm create vite@latest my-react-app -- --template react
cd my-react-app
npm install
npm run dev`, "bash"),
                    ],
                    bullets: [
                        "`src/main.jsx` — մուտքի կետը, որտեղ React-ը «միանում» է `index.html`-ի `#root`-ին։",
                        "`src/App.jsx` — գլխավոր կոմպոնենտը։",
                        "Այս կայքը նույնպես ստեղծված է Vite-ով։",
                    ],
                },
            ],
        },
        {
            title: "JSX",
            intro: "JSX-ը JavaScript-ի մեջ HTML-ի նման սինտաքս է։",
            sections: [
                {
                    heading: "JSX-ի կանոններ",
                    bullets: [
                        "Վերադարձնում ենք **մեկ** ծնող element (կամ `<>...</>` Fragment)։",
                        "`class`-ի փոխարեն `className`, `for`-ի փոխարեն `htmlFor`։",
                        "Բոլոր tag-երը պետք է փակվեն՝ `<img />`, `<br />`։",
                        "`{ }`-ի մեջ գրում ենք JS արտահայտություններ։",
                        "Inline style-ը object է՝ `style={{ color: \"red\" }}`։",
                    ],
                    examples: [rx("JSX", `function App() {
  const name = "Անի";
  const skills = 3;
  return (
    <>
      <h2 className="title">Բարև, {name} 👋</h2>
      <p style={{ color: "goldenrod" }}>Դու գիտես {skills * 2} տեխնոլոգիա</p>
      <p>{new Date().getFullYear()} թվական</p>
    </>
  );
}`, 160)],
                },
            ],
        },
    ],
};

export const day77 = {
    day: 77,
    title: "Կոմպոնենտներ",
    topics: [
        {
            title: "Function կոմպոնենտներ",
            sections: [
                {
                    heading: "Կոմպոնենտը ֆունկցիա է, որը վերադարձնում է JSX",
                    bullets: [
                        "Անունը **միշտ մեծատառով** (`Header`, ոչ թե `header`)։",
                        "Օգտագործում ենք որպես tag՝ `<Header />`։",
                        "Ամեն կոմպոնենտ սովորաբար առանձին ֆայլում է։",
                    ],
                    examples: [rx("Components", `function Header() {
  return <h2>⚡ Outlaw Coding</h2>;
}
function Footer() {
  return <small>© 2026</small>;
}
function App() {
  return (
    <div>
      <Header />
      <p>Բարի գալուստ դասընթաց</p>
      <Footer />
    </div>
  );
}`, 150)],
                },
            ],
        },
        {
            title: "Կոմպոնենտների ծառ",
            sections: [
                {
                    heading: "Կոմպոզիցիա",
                    bullets: [
                        "Կոմպոնենտները ներդրվում են իրար մեջ և կազմում ծառ՝ `App → Header → Nav → Link`։",
                        "Մեկ կոմպոնենտը կարող ենք օգտագործել շատ անգամ։",
                    ],
                    examples: [rx("Reuse", `function Star() {
  return <span>⭐</span>;
}
function Rating() {
  return (
    <p>
      Գնահատական: <Star /><Star /><Star /><Star />
    </p>
  );
}
function App() {
  return (
    <>
      <h3>HTML դասընթաց</h3>
      <Rating />
      <h3>CSS դասընթաց</h3>
      <Rating />
    </>
  );
}`, 190)],
                },
            ],
        },
        {
            title: "Import և Export",
            sections: [
                {
                    heading: "Ֆայլերի կառուցվածք",
                    examples: [
                        file("Button.jsx", "src/components/Button.jsx", `export default function Button() {
  return <button>Սեղմել</button>;
}`),
                        file("App.jsx", "src/App.jsx", `import Button from "./components/Button";

export default function App() {
  return <Button />;
}`),
                    ],
                    tip: "Այս կայքում կոմպոնենտները դասավորված են `src/Components/` թղթապանակում՝ Header, Courses, Lesson…",
                },
            ],
        },
    ],
};

export const day78 = {
    day: 78,
    title: "Props",
    topics: [
        {
            title: "Ի՞նչ են props-ները",
            sections: [
                {
                    heading: "Տվյալներ ծնողից երեխային",
                    bullets: [
                        "Props-ը կոմպոնենտի «արգումենտներն» են՝ փոխանցվում են attribute-ների նման։",
                        "Կոմպոնենտը ստանում է դրանք object-ով, հաճախ destructuring-ով։",
                        "Props-ները **read-only** են. երեխան չի կարող փոխել դրանք։",
                    ],
                    examples: [rx("Props", `function CourseCard({ title, days, color }) {
  return (
    <div style={{ border: "2px solid " + color, borderRadius: 12, padding: 12, marginBottom: 8 }}>
      <b>{title}</b> — {days} օր
    </div>
  );
}
function App() {
  return (
    <>
      <CourseCard title="HTML" days={7} color="orange" />
      <CourseCard title="CSS" days={18} color="dodgerblue" />
      <CourseCard title="React" days={15} color="teal" />
    </>
  );
}`, 200)],
                },
            ],
        },
        {
            title: "children և default props",
            sections: [
                {
                    heading: "props.children",
                    bullets: ["Ինչ գրում ես կոմպոնենտի tag-երի միջև, գալիս է `children`-ով։", "Default արժեքներ՝ destructuring-ում `= value`։"],
                    examples: [rx("Children", `function Card({ title = "Առանց վերնագրի", children }) {
  return (
    <div style={{ background: "#fef9c3", padding: 12, borderRadius: 12, marginBottom: 8 }}>
      <h4 style={{ margin: 0 }}>{title}</h4>
      {children}
    </div>
  );
}
function App() {
  return (
    <>
      <Card title="Հուշում">
        <p>Props-ները read-only են 🔒</p>
      </Card>
      <Card>
        <button>Ցանկացած JSX</button>
      </Card>
    </>
  );
}`, 200)],
                },
            ],
        },
        {
            title: "Ֆունկցիաներ որպես props",
            sections: [
                {
                    heading: "Երեխան «խոսում» է ծնողի հետ",
                    examples: [rx("Callback Props", `function LikeButton({ onLike }) {
  return <button onClick={onLike}>❤️ Like</button>;
}
function App() {
  const handleLike = () => alert("Շնորհակալություն 🙏");
  return <LikeButton onLike={handleLike} />;
}`, 90)],
                },
            ],
        },
    ],
};

export const day79 = {
    day: 79,
    title: "Ձևավորում և Մեդիա",
    topics: [
        {
            title: "CSS ֆայլեր և className",
            sections: [
                {
                    heading: "Սովորական CSS",
                    examples: [
                        file("Button.css", "Button.css", `.btn {
  background: gold;
  border-radius: 999px;
  padding: 8px 16px;
}`, "css"),
                        file("Button.jsx", "Button.jsx", `import "./Button.css";

export default function Button() {
  return <button className="btn">Սեղմել</button>;
}`),
                    ],
                    bullets: ["CSS Modules՝ `Button.module.css` + `styles.btn`, որ class-ները չբախվեն։"],
                },
            ],
        },
        {
            title: "Inline style և դինամիկ class-ներ",
            sections: [
                {
                    heading: "Ոճ՝ կախված state-ից",
                    examples: [rx("Dynamic Style", `function App() {
  const [dark, setDark] = useState(false);
  return (
    <div style={{
      background: dark ? "#111" : "#fff",
      color: dark ? "gold" : "#111",
      padding: 20,
      borderRadius: 12,
      transition: "0.3s",
    }}>
      <p>{dark ? "🌙 Մուգ ռեժիմ" : "☀️ Բաց ռեժիմ"}</p>
      <button onClick={() => setDark(!dark)}>Փոխել</button>
    </div>
  );
}`, 150)],
                    tip: "Tailwind-ի հետ՝ `className={dark ? \"bg-black\" : \"bg-white\"}`։ Այս կայքը հենց այդպես է ձևավորված։",
                },
            ],
        },
        {
            title: "Նկարներ և մեդիա",
            sections: [
                {
                    heading: "Import և public թղթապանակ",
                    bullets: [
                        "`import logo from \"./logo.png\"` → `<img src={logo} alt=\"Logo\" />`",
                        "`public/` թղթապանակի ֆայլերը՝ ուղիղ հասցեով։",
                        "Վիդեո՝ `<video src={video} controls />`։",
                    ],
                    examples: [rx("Gallery", `const photos = [1025, 1035, 1043];
function App() {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      {photos.map(id => (
        <img key={id} src={"https://picsum.photos/id/" + id + "/160/120"} alt="photo"
             style={{ borderRadius: 12, objectFit: "cover" }} />
      ))}
    </div>
  );
}`, 150)],
                },
            ],
        },
    ],
};

export const day80 = {
    day: 80,
    title: "Ներածություն Hooks-ին",
    topics: [
        {
            title: "useState",
            intro: "State-ը կոմպոնենտի «հիշողությունն» է։ Երբ state-ը փոխվում է, React-ը կրկին նկարում է կոմպոնենտը։",
            sections: [
                {
                    heading: "const [value, setValue] = useState(initial)",
                    examples: [rx("Counter", `import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>+1</button>{" "}
      <button onClick={() => setCount(count - 1)}>-1</button>{" "}
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}`, 130)],
                },
            ],
        },
        {
            title: "State և ձևեր",
            sections: [
                {
                    heading: "Controlled input",
                    bullets: ["Input-ի արժեքը պահում ենք state-ում և թարմացնում `onChange`-ով։"],
                    examples: [rx("Controlled Input", `function App() {
  const [name, setName] = useState("");
  return (
    <div>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Քո անունը" />
      <p>Բարև, <b>{name || "..."}</b> 👋</p>
      <p>{name.length} տառ</p>
    </div>
  );
}`, 130)],
                },
            ],
        },
        {
            title: "Hook-երի կանոններ",
            sections: [
                {
                    heading: "2 ոսկե կանոն",
                    bullets: [
                        "Կանչիր hook-երը միայն կոմպոնենտի **վերին մակարդակում**՝ ոչ if-ի, ցիկլի կամ ներդրված ֆունկցիայի մեջ։",
                        "Կանչիր միայն **React ֆունկցիաներից** (կոմպոնենտներ կամ սեփական hook-եր)։",
                        "State-ը թարմացնելիս նախորդ արժեքի հիման վրա՝ `setCount(c => c + 1)`։",
                        "Object/array state-ը մի փոխիր ուղիղ. ստեղծիր նորը՝ `setUser({ ...user, age: 21 })`։",
                    ],
                    examples: [rx("Object State", `function App() {
  const [user, setUser] = useState({ name: "Գոռ", age: 20 });
  return (
    <div>
      <p>{user.name}, {user.age} տարեկան</p>
      <button onClick={() => setUser({ ...user, age: user.age + 1 })}>🎂 Ծննդյան օր</button>
    </div>
  );
}`, 110)],
                },
            ],
        },
    ],
    assignment: {
        title: "Like Կոճակ և Հաշվիչ",
        steps: [
            "Ստեղծիր `LikeButton`, որը ցույց է տալիս ❤️ և like-երի քանակը։",
            "Կրկնակի սեղմելով like-ը հանվում է (toggle)։",
            "Ավելացրու input, որը ցույց է տալիս մուտքագրված տեքստը մեծատառերով։",
        ],
    },
};

export const day81 = {
    day: 81,
    title: "Աշխատանք Effects-ի հետ",
    topics: [
        {
            title: "useEffect",
            intro: "Effect-ը կոդ է, որը աշխատում է նկարվելուց հետո՝ տվյալների բեռնում, timer, document.title և այլն։",
            sections: [
                {
                    heading: "Dependency array",
                    table: {
                        head: ["Գրելաձև", "Երբ է աշխատում"],
                        rows: [
                            ["`useEffect(fn)`", "Ամեն render-ից հետո"],
                            ["`useEffect(fn, [])`", "Միայն մեկ անգամ՝ առաջին render-ից հետո"],
                            ["`useEffect(fn, [a, b])`", "Երբ `a` կամ `b` փոխվում է"],
                        ],
                    },
                    examples: [rx("useEffect", `function App() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log("count-ը փոխվեց:", count);
  }, [count]);
  return <button onClick={() => setCount(count + 1)}>Սեղմված է {count} անգամ</button>;
}`, 150)],
                },
            ],
        },
        {
            title: "Cleanup",
            sections: [
                {
                    heading: "Մաքրող ֆունկցիա",
                    bullets: ["Effect-ից վերադարձված ֆունկցիան կանչվում է կոմպոնենտը հեռացնելիս կամ հաջորդ effect-ից առաջ։", "Պարտադիր է timer-ների, event listener-ների, subscription-ների համար։"],
                    examples: [rx("Timer Cleanup", `function Timer() {
  const [sec, setSec] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSec(s => s + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return <h2>⏱ {sec} վ</h2>;
}
function App() {
  const [show, setShow] = useState(true);
  return (
    <div>
      <button onClick={() => setShow(!show)}>{show ? "Թաքցնել" : "Ցույց տալ"}</button>
      {show && <Timer />}
    </div>
  );
}`, 130)],
                },
            ],
        },
        {
            title: "Տվյալների բեռնում",
            sections: [
                {
                    heading: "fetch + loading + error",
                    examples: [rx("Fetch Users", `function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data.slice(0, 5)))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Բեռնում...</p>;
  if (error) return <p>Սխալ: {error}</p>;
  return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}`, 170)],
                    tip: "Այս օրինակը տվյալներ է բեռնում իրական API-ից, ուստի պետք է ինտերնետ։",
                },
            ],
        },
    ],
};

export const day82 = {
    day: 82,
    title: "Դինամիկ Արտապատկերում",
    topics: [
        {
            title: "Conditional rendering",
            sections: [
                {
                    heading: "if, &&, ternary",
                    bullets: [
                        "`{isLoggedIn && <Profile />}` — ցույց տալ միայն եթե true է։",
                        "`{isLoggedIn ? <Profile /> : <Login />}` — երկու տարբերակ։",
                        "Կոմպոնենտի սկզբում `if (...) return ...` — վաղ վերադարձ։",
                    ],
                    examples: [rx("Login", `function App() {
  const [user, setUser] = useState(null);
  return (
    <div>
      {user ? (
        <>
          <p>Բարև, {user} 👋</p>
          <button onClick={() => setUser(null)}>Ելք</button>
        </>
      ) : (
        <button onClick={() => setUser("Անի")}>Մուտք</button>
      )}
      {user && <p>🔔 Դու ունես 3 նոր հաղորդագրություն</p>}
    </div>
  );
}`, 140)],
                },
            ],
        },
        {
            title: "Ցուցակներ map-ով",
            sections: [
                {
                    heading: "key prop",
                    bullets: ["Ամեն տարր պետք է ունենա եզակի `key` (սովորաբար `id`), որ React-ը իմանա, թե որն է փոխվել։", "Ինդեքսը որպես key օգտագործիր միայն եթե ցուցակը երբեք չի փոխվում։"],
                    examples: [rx("List", `const courses = [
  { id: 1, name: "HTML", done: true },
  { id: 2, name: "CSS", done: true },
  { id: 3, name: "React", done: false },
];
function App() {
  return (
    <ul>
      {courses.map(c => (
        <li key={c.id}>{c.done ? "✅" : "⏳"} {c.name}</li>
      ))}
    </ul>
  );
}`, 130)],
                },
            ],
        },
        {
            title: "Filter և Todo",
            sections: [
                {
                    heading: "Ամեն ինչ միասին",
                    examples: [rx("Todo App", `function App() {
  const [todos, setTodos] = useState([{ id: 1, text: "Սովորել React", done: false }]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

  const add = () => {
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text, done: false }]);
    setText("");
  };
  const toggle = id => setTodos(todos.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  const remove = id => setTodos(todos.filter(t => t.id !== id));
  const visible = todos.filter(t => filter === "all" || (filter === "done" ? t.done : !t.done));

  return (
    <div>
      <input value={text} onChange={e => setText(e.target.value)} placeholder="Նոր գործ" />{" "}
      <button onClick={add}>+</button>
      <p>
        {["all", "active", "done"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ marginRight: 4, opacity: filter === f ? 1 : 0.5 }}>{f}</button>
        ))}
      </p>
      <ul>
        {visible.map(t => (
          <li key={t.id}>
            <span onClick={() => toggle(t.id)} style={{ cursor: "pointer", textDecoration: t.done ? "line-through" : "none" }}>{t.text}</span>{" "}
            <button onClick={() => remove(t.id)}>✕</button>
          </li>
        ))}
      </ul>
      <small>{todos.filter(t => !t.done).length} գործ մնաց</small>
    </div>
  );
}`, 260)],
                },
            ],
        },
    ],
};

export const day83 = {
    day: 83,
    title: "Routing React-ում",
    topics: [
        {
            title: "React Router",
            intro: "SPA-ում (Single Page Application) էջերի միջև անցումը տեղի է ունենում առանց բրաուզերի թարմացման։ Դրա համար օգտագործում ենք React Router։",
            sections: [
                {
                    heading: "Տեղադրում և կարգավորում",
                    examples: [
                        file("Install", "terminal", `npm install react-router-dom`, "bash"),
                        file("App.jsx", "App.jsx", `import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}`),
                    ],
                    tip: "GitHub Pages-ի համար օգտագործիր `HashRouter`, ինչպես այս կայքում (հասցեում կա `#/`)։",
                },
            ],
        },
        {
            title: "Link և useNavigate",
            sections: [
                {
                    heading: "Նավիգացիա",
                    bullets: [
                        "`<Link to=\"/about\">` — `<a>`-ի փոխարեն, առանց էջի թարմացման։",
                        "`<NavLink>` — ավտոմատ ակտիվ class։",
                        "`const navigate = useNavigate(); navigate(\"/courses\")` — կոդից։ Outlaw Coding-ի «Հետ» կոճակը օգտագործում է `navigate(-1)`։",
                    ],
                    examples: [
                        file("Nav", "Header.jsx", `import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  return (
    <nav>
      <Link to="/">Գլխավոր</Link>
      <Link to="/courses">Դասեր</Link>
      <button onClick={() => navigate(-1)}>← Հետ</button>
    </nav>
  );
}`),
                    ],
                },
            ],
        },
        {
            title: "Դինամիկ route-եր և Outlet",
            sections: [
                {
                    heading: "useParams",
                    bullets: [
                        "`path=\"courses/:course/day/:day\"` — `:`-ով մասերը պարամետրեր են։",
                        "`const { course, day } = useParams()` — կոմպոնենտի ներսում։",
                        "Այս կայքի բոլոր դասերի էջերը աշխատում են հենց այսպես՝ մեկ `DayPage` կոմպոնենտ բոլոր 100 օրերի համար։",
                        "`<Outlet />` — ներդրված route-ների համար (header-ը մնում է, էջը փոխվում է)։",
                    ],
                    examples: [
                        file("Dynamic Route", "DayPage.jsx", `import { useParams } from "react-router-dom";

export default function DayPage() {
  const { course, day } = useParams();
  return <h1>{course} — Օր {day}</h1>;
}

// App.jsx
<Route path="courses/:course/day/:day" element={<DayPage />} />`),
                    ],
                },
            ],
        },
    ],
    assignment: {
        title: "Մինի Բլոգ Router-ով",
        steps: [
            "Էջեր՝ Home, Posts, Post (`/posts/:id`), 404։",
            "Posts էջում ցուցակ `Link`-երով դեպի ամեն գրառում։",
            "Post էջում `useParams`-ով գտիր գրառումը։",
        ],
    },
};
