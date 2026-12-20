// React — Օր 84–90 + Քննություն (Օր 91)
// `jsx` օրինակները աշխատում են էջում․ App կոմպոնենտը ավտոմատ նկարվում է։

const rx = (title, jsx, outputHeight = 180, notes) => ({ title, jsx, outputHeight, notes });
const file = (title, name, code, lang = "js") => ({ title, file: name, lang, code });

export const day84 = {
    day: 84,
    title: "Կլաս կոմպոնենտներ React-ում",
    topics: [
        {
            title: "Class syntax",
            intro: "Մինչև Hooks-երը (2019) state ունեցող կոմպոնենտները գրվում էին class-երով։ Այսօր գրում ենք ֆունկցիաներ, բայց class-երը հանդիպում են հին նախագծերում և Error Boundary-ում։",
            sections: [
                {
                    heading: "Առաջին class կոմպոնենտը",
                    bullets: [
                        "Class-ը ժառանգում է `React.Component`-ից (`extends Component`)։",
                        "Պարտադիր մեթոդը `render()`-ն է, որը վերադարձնում է JSX։",
                        "Props-երը հասանելի են `this.props`-ով։",
                    ],
                    examples: [rx("Class Component", `class Welcome extends Component {
  render() {
    return <h2>Բարև, {this.props.name} 👋</h2>;
  }
}

function App() {
  return (
    <div>
      <Welcome name="Արամ" />
      <Welcome name="Անի" />
    </div>
  );
}`, 130)],
                },
            ],
        },
        {
            title: "State և setState",
            sections: [
                {
                    heading: "this.state",
                    bullets: [
                        "State-ը ստեղծում ենք `constructor`-ում կամ class field-ով՝ `state = { count: 0 }`։",
                        "Փոխում ենք **միայն** `this.setState(...)`-ով, երբեք ուղղակի։",
                        "Եթե նոր արժեքը կախված է հնից՝ օգտագործիր ֆունկցիա՝ `setState(prev => ...)`։",
                        "Մեթոդները գրիր arrow function-ով, որ `this`-ը չկորի։",
                    ],
                    examples: [rx("Class Counter", `class Counter extends Component {
  state = { count: 0 };

  increment = () => {
    this.setState((prev) => ({ count: prev.count + 1 }));
  };

  render() {
    return (
      <div>
        <h2>Հաշիվ՝ {this.state.count}</h2>
        <button onClick={this.increment}>+1</button>
      </div>
    );
  }
}

function App() {
  return <Counter />;
}`, 140)],
                },
            ],
        },
        {
            title: "Class vs Function",
            sections: [
                {
                    heading: "Համեմատություն",
                    table: {
                        head: ["", "Class", "Function + Hooks"],
                        rows: [
                            ["State", "`this.state` / `this.setState`", "`useState`"],
                            ["Side effects", "Lifecycle մեթոդներ", "`useEffect`"],
                            ["Props", "`this.props`", "Ֆունկցիայի պարամետր"],
                            ["Կոդի քանակ", "Ավելի շատ", "Ավելի քիչ"],
                            ["Error Boundary", "✅ Միայն class", "❌"],
                        ],
                    },
                    tip: "Նոր կոդում գրիր function կոմպոնենտներ։ Class-երը պետք է հասկանալ, ոչ թե ամեն տեղ գրել։",
                },
            ],
        },
    ],
    assignment: {
        title: "Class Toggle",
        steps: [
            "Ստեղծիր `LightSwitch` class կոմպոնենտ՝ `state = { on: false }`։",
            "Կոճակը փոխում է 💡 / 🌑 և ֆոնի գույնը։",
            "Նույնը գրիր function կոմպոնենտով և համեմատիր կոդի երկարությունը։",
        ],
    },
};

export const day85 = {
    day: 85,
    title: "Կյանքի ցիկլի մեթոդներ",
    topics: [
        {
            title: "Mount, Update, Unmount",
            intro: "Ամեն կոմպոնենտ «ծնվում» է (mount), «թարմանում» է (update) և «մահանում» է (unmount)։",
            sections: [
                {
                    heading: "Հիմնական մեթոդները",
                    table: {
                        head: ["Փուլ", "Class մեթոդ", "Hooks համարժեք"],
                        rows: [
                            ["Mount", "`componentDidMount()`", "`useEffect(() => {...}, [])`"],
                            ["Update", "`componentDidUpdate(prevProps, prevState)`", "`useEffect(() => {...}, [dep])`"],
                            ["Unmount", "`componentWillUnmount()`", "`useEffect`-ի `return () => {...}`"],
                        ],
                    },
                },
            ],
        },
        {
            title: "Ժամացույց lifecycle-ով",
            sections: [
                {
                    heading: "Timer, որը ճիշտ մաքրվում է",
                    bullets: [
                        "`componentDidMount`-ում միացնում ենք `setInterval`։",
                        "`componentWillUnmount`-ում անջատում ենք `clearInterval`-ով, այլապես հիշողություն կարտահոսի։",
                        "Սեղմիր կոճակը և նայիր console-ին։",
                    ],
                    examples: [rx("Clock", `class Clock extends Component {
  state = { time: new Date().toLocaleTimeString() };

  componentDidMount() {
    console.log("mount ✅");
    this.timer = setInterval(() => {
      this.setState({ time: new Date().toLocaleTimeString() });
    }, 1000);
  }

  componentWillUnmount() {
    console.log("unmount 🧹");
    clearInterval(this.timer);
  }

  render() {
    return <h2>⏰ {this.state.time}</h2>;
  }
}

function App() {
  const [show, setShow] = useState(true);
  return (
    <div>
      <button onClick={() => setShow(!show)}>{show ? "Թաքցնել" : "Ցույց տալ"}</button>
      {show && <Clock />}
    </div>
  );
}`, 200)],
                },
            ],
        },
        {
            title: "Նույնը Hooks-ով",
            sections: [
                {
                    heading: "useEffect cleanup",
                    examples: [rx("Clock with Hooks", `function Clock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    console.log("mount ✅");
    const id = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => {
      console.log("unmount 🧹");
      clearInterval(id);
    };
  }, []);

  return <h2>⏰ {time}</h2>;
}

function App() {
  const [show, setShow] = useState(true);
  return (
    <div>
      <button onClick={() => setShow(!show)}>{show ? "Թաքցնել" : "Ցույց տալ"}</button>
      {show && <Clock />}
    </div>
  );
}`, 200)],
                    tip: "Development ռեժիմում `StrictMode`-ը effect-ը միտումնավոր աշխատեցնում է երկու անգամ, որպեսզի համոզվի, որ cleanup-ը ճիշտ է։",
                },
            ],
        },
    ],
    assignment: {
        title: "Վայրկյանաչափ",
        steps: [
            "Start / Stop / Reset կոճակներով stopwatch։",
            "Interval-ը պահիր և մաքրիր ճիշտ (cleanup)։",
            "Բոնուս՝ գրիր մեկ անգամ class-ով, մեկ անգամ Hooks-ով։",
        ],
    },
};

export const day86 = {
    day: 86,
    title: "State-ի կառավարում React-ում",
    topics: [
        {
            title: "Lifting State Up",
            intro: "Երբ երկու կոմպոնենտի պետք է նույն տվյալը, state-ը «բարձրացնում» ենք նրանց ընդհանուր ծնողի մոտ։",
            sections: [
                {
                    heading: "Ընդհանուր state",
                    bullets: [
                        "State-ը ծնողի մոտ է, երեխաները ստանում են արժեքը և փոխող ֆունկցիան props-ով։",
                        "Տվյալը հոսում է **վերևից ներքև**, իրադարձությունները՝ **ներքևից վերև**։",
                    ],
                    examples: [rx("Lifting State", `function TempInput({ value, onChange }) {
  return <input type="number" value={value} onChange={(e) => onChange(e.target.value)} />;
}

function Result({ celsius }) {
  const f = (celsius * 9) / 5 + 32;
  return <p>{celsius}°C = <b>{f.toFixed(1)}°F</b> {celsius >= 100 ? "♨️ Եռում է" : ""}</p>;
}

function App() {
  const [celsius, setCelsius] = useState(20);
  return (
    <div>
      <TempInput value={celsius} onChange={setCelsius} />
      <Result celsius={Number(celsius)} />
    </div>
  );
}`, 120)],
                },
            ],
        },
        {
            title: "useReducer",
            sections: [
                {
                    heading: "Բարդ state մեկ տեղում",
                    bullets: [
                        "`reducer(state, action)` ֆունկցիան վերադարձնում է նոր state։",
                        "`dispatch({ type: \"add\" })` — «ասում ենք», թե ինչ է կատարվել։",
                        "Հարմար է, երբ state-ը մեծ է կամ շատ տարբեր գործողություններ կան։",
                    ],
                    examples: [rx("Cart with useReducer", `function reducer(state, action) {
  switch (action.type) {
    case "add":
      return { ...state, items: state.items + 1, total: state.total + action.price };
    case "clear":
      return { items: 0, total: 0 };
    default:
      return state;
  }
}

function App() {
  const [cart, dispatch] = useReducer(reducer, { items: 0, total: 0 });
  return (
    <div>
      <h3>🛒 {cart.items} ապրանք — {cart.total}֏</h3>
      <button onClick={() => dispatch({ type: "add", price: 1500 })}>☕ Սուրճ 1500֏</button>{" "}
      <button onClick={() => dispatch({ type: "add", price: 800 })}>🥐 Կրուասան 800֏</button>{" "}
      <button onClick={() => dispatch({ type: "clear" })}>Մաքրել</button>
    </div>
  );
}`, 130)],
                },
            ],
        },
        {
            title: "Context API",
            sections: [
                {
                    heading: "Props drilling-ի լուծումը",
                    bullets: [
                        "`createContext()` — ստեղծում ենք «գլոբալ» տվյալի տարածք։",
                        "`<ThemeContext.Provider value={...}>` — տալիս ենք արժեքը ամբողջ ծառին։",
                        "`useContext(ThemeContext)` — ցանկացած խորության կոմպոնենտ վերցնում է այն առանց props-երի։",
                    ],
                    examples: [rx("Theme Context", `const ThemeContext = createContext("dark");

function Card() {
  const theme = useContext(ThemeContext);
  const dark = theme === "dark";
  return (
    <div style={{ padding: 16, borderRadius: 12, background: dark ? "#18181b" : "#fef9c3", color: dark ? "#facc15" : "#18181b" }}>
      Թեման՝ <b>{theme}</b>
    </div>
  );
}

function Layout() {
  return <Card />;
}

function App() {
  const [theme, setTheme] = useState("dark");
  return (
    <ThemeContext.Provider value={theme}>
      <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>Փոխել թեման</button>
      <div style={{ marginTop: 10 }}><Layout /></div>
    </ThemeContext.Provider>
  );
}`, 150)],
                    tip: "Շատ մեծ հավելվածներում օգտագործում են նաև Redux Toolkit կամ Zustand, բայց սկսիր Context + useReducer-ից։",
                },
            ],
        },
    ],
    assignment: {
        title: "Գնումների զամբյուղ",
        steps: [
            "`CartContext` + `useReducer`՝ add / remove / clear գործողություններով։",
            "Header-ում ցույց տուր ապրանքների քանակը, ProductList-ում՝ ավելացնելու կոճակները։",
            "Header-ը և ProductList-ը չպետք է props-ով կապված լինեն։",
        ],
    },
};

export const day87 = {
    day: 87,
    title: "Բարձր մակարդակի կոմպոնենտներ (HOCs)",
    topics: [
        {
            title: "Ի՞նչ է HOC-ը",
            intro: "HOC-ը ֆունկցիա է, որը ստանում է կոմպոնենտ և վերադարձնում է **նոր**, «ուժեղացված» կոմպոնենտ։",
            sections: [
                {
                    heading: "Գաղափարը",
                    bullets: [
                        "`const Enhanced = withSomething(Component)`։",
                        "Նույն տրամաբանությունը (loading, auth, logging) կիրառում ենք շատ կոմպոնենտների վրա։",
                        "Անունը սովորաբար սկսվում է `with`-ով։",
                    ],
                    examples: [rx("withBorder", `function withBorder(Wrapped) {
  return function Bordered(props) {
    return (
      <div style={{ border: "2px dashed #facc15", padding: 12, borderRadius: 12, marginBottom: 8 }}>
        <Wrapped {...props} />
      </div>
    );
  };
}

function Hello({ name }) {
  return <p>Բարև, {name}</p>;
}

const HelloBox = withBorder(Hello);

function App() {
  return (
    <div>
      <Hello name="առանց HOC" />
      <HelloBox name="HOC-ով ✨" />
    </div>
  );
}`, 150)],
                },
            ],
        },
        {
            title: "withLoading օրինակ",
            sections: [
                {
                    heading: "Բեռնման վիճակ",
                    examples: [rx("withLoading", `function withLoading(Wrapped) {
  return function WithLoading({ loading, ...props }) {
    if (loading) return <p>⏳ Բեռնվում է...</p>;
    return <Wrapped {...props} />;
  };
}

function UserList({ users }) {
  return <ul>{users.map((u) => <li key={u}>{u}</li>)}</ul>;
}

const UserListWithLoading = withLoading(UserList);

function App() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const id = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(id);
  }, []);
  return <UserListWithLoading loading={loading} users={["Արամ", "Անի", "Դավիթ"]} />;
}`, 140)],
                },
            ],
        },
        {
            title: "HOC vs Custom Hook",
            sections: [
                {
                    heading: "Ո՞րն ընտրել",
                    bullets: [
                        "Այսօր տրամաբանությունը կիսելու համար ավելի հաճախ գրում են **custom hook** (Օր 89)։",
                        "HOC-ը դեռ օգտակար է, երբ պետք է «փաթաթել» JSX-ը (layout, auth guard)։",
                        "Հանդիպում է գրադարաններում՝ `memo()`, `React Router`-ի հին `withRouter`։",
                    ],
                    tip: "HOC-ը մի կանչիր `render`-ի ներսում, այլապես ամեն render-ի ժամանակ նոր կոմպոնենտ կստեղծվի և state-ը կկորի։",
                },
            ],
        },
    ],
    assignment: {
        title: "withAuth",
        steps: [
            "Գրիր `withAuth(Component)` HOC, որը ստուգում է `isLoggedIn` prop-ը։",
            "Եթե մուտք գործած չէ՝ ցույց տուր «Մուտք գործիր 🔒» կոճակով։",
            "Կիրառիր երկու տարբեր կոմպոնենտի վրա (Profile, Settings)։",
        ],
    },
};

export const day88 = {
    day: 88,
    title: "Սխալների կառավարում React-ում",
    topics: [
        {
            title: "Error Boundary",
            intro: "Եթե կոմպոնենտի render-ում սխալ առաջանա, ամբողջ հավելվածը «սպիտակ էկրան» կդառնա։ Error Boundary-ն բռնում է սխալը և ցույց տալիս պահեստային UI։",
            sections: [
                {
                    heading: "Error Boundary class",
                    bullets: [
                        "Գրվում է **միայն class-ով**՝ `getDerivedStateFromError` և `componentDidCatch` մեթոդներով։",
                        "Բռնում է render-ի և lifecycle-ի սխալները իր երեխաների մեջ։",
                        "Սեղմիր 💣 կոճակը։",
                    ],
                    examples: [rx("Error Boundary", `class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error("Բռնված սխալ՝ " + error.message);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ color: "#dc2626" }}>
          <h3>Ինչ-որ բան սխալ գնաց 😢</h3>
          <button onClick={() => this.setState({ hasError: false })}>Նորից փորձել</button>
        </div>
      );
    }
    return this.props.children;
  }
}

function Bomb() {
  const [boom, setBoom] = useState(false);
  if (boom) throw new Error("Բում!");
  return <button onClick={() => setBoom(true)}>💣 Պայթեցնել</button>;
}

function App() {
  return (
    <ErrorBoundary>
      <p>Այս մասը պաշտպանված է 🛡️</p>
      <Bomb />
    </ErrorBoundary>
  );
}`, 200)],
                },
            ],
        },
        {
            title: "try / catch և async սխալներ",
            sections: [
                {
                    heading: "Ինչը Error Boundary-ն չի բռնում",
                    bullets: [
                        "Event handler-ների սխալները (`onClick`)։",
                        "Async կոդը (`fetch`, `setTimeout`)։",
                        "Այս դեպքերում օգտագործիր `try / catch` և պահիր սխալը state-ում։",
                    ],
                    examples: [rx("Fetch Error", `function App() {
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  async function load(url) {
    setError(null);
    setData(null);
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Սերվերը պատասխանեց " + res.status);
      setData(await res.json());
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <button onClick={() => load("https://jsonplaceholder.typicode.com/users/1")}>✅ Ճիշտ հասցե</button>{" "}
      <button onClick={() => load("https://jsonplaceholder.typicode.com/nope/1")}>❌ Սխալ հասցե</button>
      {error && <p style={{ color: "#dc2626" }}>⚠️ {error}</p>}
      {data && <p>👤 {data.name}</p>}
    </div>
  );
}`, 140)],
                },
            ],
        },
        {
            title: "Լավ պրակտիկաներ",
            sections: [
                {
                    heading: "Խորհուրդներ",
                    bullets: [
                        "Error Boundary դիր ամբողջ հավելվածի շուրջ և առանձին կարևոր հատվածների (sidebar, widget) շուրջ։",
                        "Պատրաստի լուծում՝ `react-error-boundary` փաթեթը։",
                        "Ցույց տուր հասկանալի հաղորդագրություն, ոչ թե տեխնիկական սխալ։",
                        "Միշտ ունեցիր երեք վիճակ՝ loading / error / data։",
                    ],
                },
            ],
        },
    ],
    assignment: {
        title: "Անվտանգ Weather Widget",
        steps: [
            "Կոմպոնենտ, որը բեռնում է տվյալ API-ից (loading / error / data)։",
            "Սխալ հասցեի դեպքում ցույց տուր սխալի հաղորդագրություն և «Նորից» կոճակ։",
            "Ամբողջը փաթաթիր `ErrorBoundary`-ով։",
        ],
    },
};

export const day89 = {
    day: 89,
    title: "Լրացուցիչ Hooks",
    topics: [
        {
            title: "useRef",
            intro: "`useRef`-ը պահում է արժեք, որը **չի** առաջացնում re-render, և թույլ է տալիս դիմել DOM element-ին։",
            sections: [
                {
                    heading: "DOM-ին դիմելու համար",
                    examples: [rx("Focus Input", `function App() {
  const inputRef = useRef(null);
  const renders = useRef(0);
  const [text, setText] = useState("");
  renders.current++;

  return (
    <div>
      <input ref={inputRef} value={text} onChange={(e) => setText(e.target.value)} placeholder="Գրիր..." />{" "}
      <button onClick={() => inputRef.current.focus()}>🎯 Focus</button>
      <p>Render-ների քանակ՝ {renders.current}</p>
    </div>
  );
}`, 120)],
                },
            ],
        },
        {
            title: "useMemo և useCallback",
            sections: [
                {
                    heading: "Հիշել արդյունքը",
                    bullets: [
                        "`useMemo(() => calc(), [deps])` — հիշում է **արժեքը**, վերահաշվում միայն երբ deps-ը փոխվում է։",
                        "`useCallback(fn, [deps])` — հիշում է **ֆունկցիան**։",
                        "Փոխիր թեման․ console-ում «Հաշվում եմ...» չի հայտնվի, քանի որ թիվը չի փոխվել։",
                    ],
                    examples: [rx("useMemo", `function slowSquare(n) {
  console.log("Հաշվում եմ... " + n);
  let x = 0;
  for (let i = 0; i < 2e7; i++) x += 1;
  return n * n;
}

function App() {
  const [num, setNum] = useState(5);
  const [dark, setDark] = useState(false);
  const square = useMemo(() => slowSquare(num), [num]);

  return (
    <div style={{ background: dark ? "#18181b" : "#fff", color: dark ? "#facc15" : "#18181b", padding: 12, borderRadius: 12 }}>
      <input type="number" value={num} onChange={(e) => setNum(Number(e.target.value))} />
      <p>{num}² = <b>{square}</b></p>
      <button onClick={() => setDark(!dark)}>🌓 Թեմա</button>
    </div>
  );
}`, 220)],
                },
            ],
        },
        {
            title: "Custom Hooks",
            sections: [
                {
                    heading: "Քո սեփական hook-ը",
                    bullets: [
                        "Սովորական ֆունկցիա է, որի անունը սկսվում է `use`-ով և որը ներսում օգտագործում է այլ hooks։",
                        "Թույլ է տալիս կիսել տրամաբանությունը տարբեր կոմպոնենտների միջև։",
                        "Ստորև՝ `useLocalStorage`, որը պահում է արժեքը էջը թարմացնելուց հետո էլ։",
                    ],
                    examples: [rx("useToggle & useLocalStorage", `function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  const toggle = useCallback(() => setOn((v) => !v), []);
  return [on, toggle];
}

function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }, [key, value]);
  return [value, setValue];
}

function App() {
  const [open, toggle] = useToggle();
  const [name, setName] = useLocalStorage("name", "");
  return (
    <div>
      <button onClick={toggle}>{open ? "Փակել" : "Բացել"} 📦</button>
      {open && <p>🎁 Գաղտնի բովանդակություն</p>}
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Անունդ" />
      <p>Բարև, {name || "անծանոթ"}</p>
    </div>
  );
}`, 180)],
                },
            ],
        },
    ],
    assignment: {
        title: "useFetch hook",
        steps: [
            "Գրիր `useFetch(url)`, որը վերադարձնում է `{ data, loading, error }`։",
            "Օգտագործիր այն երկու տարբեր կոմպոնենտում (users, posts)։",
            "Բոնուս՝ `useDebounce(value, delay)` որոնման input-ի համար։",
        ],
    },
};

export const day90 = {
    day: 90,
    title: "Արտադրողականության օպտիմիզացում",
    topics: [
        {
            title: "Ինչու՞ է կոմպոնենտը re-render լինում",
            intro: "Կոմպոնենտը նորից նկարվում է, երբ փոխվում է իր state-ը, props-ը, context-ը, կամ **ծնողը** re-render է լինում։",
            sections: [
                {
                    heading: "React.memo",
                    bullets: [
                        "`memo(Component)` — բաց է թողնում re-render-ը, եթե props-երը չեն փոխվել։",
                        "Ֆունկցիա prop-երի համար պետք է `useCallback`, այլապես ամեն անգամ «նոր» ֆունկցիա է։",
                        "Սեղմիր «+1»․ console-ում Child-ը չի նկարվի, քանի որ իր props-երը նույնն են։",
                    ],
                    examples: [rx("memo + useCallback", `const Child = memo(function Child({ onHello }) {
  console.log("Child render 🎨");
  return <button onClick={onHello}>👋 Բարև</button>;
});

function App() {
  const [count, setCount] = useState(0);
  const hello = useCallback(() => console.log("Բարև!"), []);
  console.log("App render");
  return (
    <div>
      <h3>{count}</h3>
      <button onClick={() => setCount(count + 1)}>+1</button>{" "}
      <Child onHello={hello} />
    </div>
  );
}`, 220)],
                },
            ],
        },
        {
            title: "Keys և մեծ ցուցակներ",
            sections: [
                {
                    heading: "Ճիշտ key",
                    bullets: [
                        "`key`-ը պետք է լինի **եզակի և կայուն** (օր․՝ `id`), ոչ թե `index`, եթե ցուցակը փոխվում է։",
                        "Սխալ key-ը բերում է ավելորդ re-render-ների և input-ների «խառնվելու»։",
                        "Հազարավոր տողերի համար օգտագործում են virtualization (`react-window`)։",
                    ],
                    examples: [rx("Filter list", `const products = Array.from({ length: 200 }, (_, i) => ({ id: i + 1, name: "Ապրանք " + (i + 1) }));

function App() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () => products.filter((p) => p.name.includes(query)),
    [query]
  );
  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Որոնել (օր․ 15)" />
      <p>Գտնվեց՝ {filtered.length}</p>
      <ul style={{ maxHeight: 110, overflow: "auto" }}>
        {filtered.map((p) => <li key={p.id}>{p.name}</li>)}
      </ul>
    </div>
  );
}`, 220)],
                },
            ],
        },
        {
            title: "Lazy loading և Build",
            sections: [
                {
                    heading: "Code splitting",
                    bullets: [
                        "`lazy(() => import(\"./Page\"))` — էջի կոդը բեռնվում է միայն, երբ պետք է։",
                        "`<Suspense fallback={...}>` — ցույց է տալիս loading, մինչ կոդը բեռնվում է։",
                        "`npm run build` — Vite-ը սեղմում և օպտիմիզացնում է կոդը production-ի համար։",
                        "React DevTools → **Profiler** — տեսնում ես, թե որ կոմպոնենտներն են դանդաղ։",
                    ],
                    examples: [
                        file("Lazy Routes", "App.jsx", `import { lazy, Suspense } from "react";
import { HashRouter, Routes, Route } from "react-router-dom";

const Home = lazy(() => import("./pages/Home"));
const Courses = lazy(() => import("./pages/Courses"));

export default function App() {
  return (
    <HashRouter>
      <Suspense fallback={<p>⏳ Բեռնվում է...</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
        </Routes>
      </Suspense>
    </HashRouter>
  );
}`),
                    ],
                    tip: "Մի օպտիմիզացրու ամեն ինչ։ Նախ չափիր (Profiler), հետո օգտագործիր memo / useMemo այնտեղ, որտեղ իսկապես դանդաղ է։",
                },
            ],
        },
    ],
    assignment: {
        title: "Արագ որոնման էջ",
        steps: [
            "1000 ապրանքի ցուցակ որոնման input-ով։",
            "Օգտագործիր `useMemo` ֆիլտրի համար և `memo` ապրանքի քարտի համար։",
            "React DevTools Profiler-ով համեմատիր՝ մինչև և հետո։",
        ],
    },
};

export const day91 = {
    day: 91,
    title: "React Քննություն ✅",
    topics: [
        {
            title: "Հիմունքներ (10 հարց)",
            sections: [
                {
                    heading: "React, JSX, Props, State",
                    quiz: [
                        { q: "Ի՞նչ է React-ը", options: ["Ծրագրավորման լեզու", "JavaScript գրադարան UI-ի համար", "Տվյալների բազա", "CSS framework"], answer: 1 },
                        { q: "JSX-ում ինչպե՞ս ենք գրում CSS class", options: ["`class`", "`className`", "`cssClass`", "`styleClass`"], answer: 1 },
                        { q: "Քանի՞ ծնող element պետք է վերադարձնի կոմպոնենտը", options: ["Ցանկացած", "Մեկ (կամ Fragment)", "Երկու", "Ոչ մի"], answer: 1 },
                        { q: "Props-երը…", options: ["Կարելի է փոխել երեխայի ներսում", "Միայն կարդալու համար են", "Նույնն են, ինչ state-ը", "Աշխատում են միայն class-ում"], answer: 1 },
                        { q: "Ո՞րն է state ստեղծելու hook-ը", options: ["`useEffect`", "`useRef`", "`useState`", "`useMemo`"], answer: 2 },
                        { q: "Ինչպե՞ս ճիշտ ավելացնել հաշվիչը հին արժեքից", options: ["`count++`", "`setCount(count = count + 1)`", "`setCount(c => c + 1)`", "`this.count + 1`"], answer: 2 },
                        { q: "Ի՞նչ է պետք ցուցակի ամեն element-ին `map`-ի ժամանակ", options: ["`id` attribute", "`key` prop", "`index` prop", "`ref`"], answer: 1 },
                        { q: "Ինչպե՞ս պայմանով ցույց տալ element", options: ["`if` JSX-ի մեջ", "`{isOpen && <Modal />}`", "`<if>` tag", "`v-if`"], answer: 1 },
                        { q: "Կոմպոնենտի անունը պետք է սկսվի…", options: ["Փոքրատառով", "Մեծատառով", "`_`-ով", "`use`-ով"], answer: 1 },
                        { q: "Ո՞ր հրամանով ստեղծել React նախագիծ Vite-ով", options: ["`npm create vite@latest`", "`npm start react`", "`react new app`", "`vite install react`"], answer: 0 },
                    ],
                },
            ],
        },
        {
            title: "Խորացված (10 հարց)",
            sections: [
                {
                    heading: "Hooks, Router, Performance",
                    quiz: [
                        { q: "`useEffect(() => {...}, [])` աշխատում է…", options: ["Ամեն render-ից հետո", "Միայն mount-ի ժամանակ", "Երբեք", "Միայն unmount-ի ժամանակ"], answer: 1 },
                        { q: "Ինչպե՞ս մաքրել interval-ը `useEffect`-ում", options: ["`clearAll()`", "Վերադարձնել cleanup ֆունկցիա", "`removeEffect()`", "Կարիք չկա"], answer: 1 },
                        { q: "Ո՞ր hook-ն է կարդում URL պարամետրերը", options: ["`useNavigate`", "`useParams`", "`useLocation`", "`useRoute`"], answer: 1 },
                        { q: "GitHub Pages-ի համար ո՞ր router-ն է հարմար", options: ["`BrowserRouter`", "`HashRouter`", "`MemoryRouter`", "`StaticRouter`"], answer: 1, why: "GitHub Pages-ը չի կարող վերահղել բոլոր հասցեները `index.html`, իսկ `#`-ից հետոյի մասը սերվեր չի գնում։" },
                        { q: "Ո՞րն է props drilling-ի լուծումը", options: ["`useRef`", "Context API", "`memo`", "`lazy`"], answer: 1 },
                        { q: "`useReducer`-ում state-ը փոխում ենք…", options: ["`setState`-ով", "`dispatch(action)`-ով", "Ուղղակի", "`this.state`-ով"], answer: 1 },
                        { q: "Error Boundary-ն գրվում է…", options: ["Միայն function-ով", "Միայն class-ով", "Hook-ով", "CSS-ով"], answer: 1 },
                        { q: "`useRef`-ի արժեքը փոխելիս…", options: ["Կոմպոնենտը re-render է լինում", "Re-render չի լինում", "Սխալ է առաջանում", "Էջը թարմանում է"], answer: 1 },
                        { q: "`React.memo`-ն…", options: ["Պահում է տվյալները localStorage-ում", "Բաց է թողնում re-render-ը, եթե props-երը չեն փոխվել", "Ստեղծում է state", "Բեռնում է կոդը lazy"], answer: 1 },
                        { q: "Custom hook-ի անունը պետք է սկսվի…", options: ["`with`-ով", "`get`-ով", "`use`-ով", "`hook`-ով"], answer: 2 },
                    ],
                },
            ],
        },
    ],
};
