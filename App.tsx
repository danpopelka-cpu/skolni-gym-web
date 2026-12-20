import React from "react";
import {
  useGymStore,
  plans,
  TrainingPlan,
  GOOGLE_CALENDAR_APPOINTMENT_URL,
  PLANS_DRIVE_FOLDER_URL,
  OVERDUE_THRESHOLD_DAYS,
  NUTRITION_DRIVE_FOLDER_URL,
} from "./store";
import { Dumbbell, User, Users, Apple, Sparkles, CalendarDays, Home } from "lucide-react";


function Navbar() {
  const page = useGymStore((s) => s.page);
  const goTo = useGymStore((s) => s.goTo);
  const items: { key: any; label: string }[] = [
    { key: "home", label: "Domů" },
    { key: "plans", label: "Plány" },
    { key: "registration", label: "Registrace" },
    { key: "nutrition", label: "Strava" },
    { key: "cleaning", label: "Úklid" },
  ];
  return (
    <div className="navbar">
      {items.map((it) => (
        <button
          key={it.key}
          className={"nav-btn" + (page === it.key || (page === "plan-detail" && it.key === "plans") ? " active" : "")}
          onClick={() => goTo(it.key)}
        >
          {it.label}
        </button>
      ))}
    </div>
  );
}

function Collapsible({ title, children }: { title: string; children: React.ReactNode }) {
  const infoOpen = useGymStore((s) => s.infoOpen);
  const toggleInfo = useGymStore((s) => s.toggleInfo);
  return (
    <div className="collapsible">
      <button
        className="collapsible-toggle"
        aria-expanded={infoOpen}
        onClick={toggleInfo}
      >
        {infoOpen ? "▲ " : "▼ "}
        {title}
      </button>
      {infoOpen && <div className="collapsible-body">{children}</div>}
    </div>
  );
}

function HomePage() {
  const goTo = useGymStore((s) => s.goTo);
  return (
    <div>
      <div className="hero">
        <Dumbbell size={40} strokeWidth={1.5} />
        <h1>Školní gym</h1>
        <p className="hero-sub">Trénink, strava a provoz na jednom místě</p>
      </div>
      <div className="section">
        <p>
          Náš gym je otevřený prostor pro žáky i dospělé, kteří chtějí posílit
          tělo, zlepšit techniku pohybu a naučit se trénovat bezpečně.
          Najdeš tu kladkový stroj, volné činky, expandéry, posilovací klec
          a další vybavení pro trénink celého těla.
        </p>
        <p>
          Na tomto webu si vybereš hotový tréninkový plán podle pohlaví,
          typu rozpisu a úrovně, zaregistruješ se na trénink přes Google
          Kalendář, přečteš si krátkého průvodce zdravou stravou a
          regenerací a přihlásíš se na večerní úklid gymu.
        </p>
        <button className="btn-primary" onClick={() => goTo("plans")}>
          Vybrat tréninkový plán
        </button>
        <button className="btn-secondary" onClick={() => goTo("registration")}>
          Registrovat se na hodinu
        </button>
        <Collapsible title="Pro koho je gym určený">
          <p>
            Plány jsou napsané pro žáky od 15 do 18 let i pro dospělé.
            Mladiství by neměli používat maximální váhy. Při zdravotních potížích nebo po úrazu si trénink nech schválit lékařem.
          </p>
        </Collapsible>
      </div>
    </div>
  );
}

function RegistrationPage() {
  const hasLink = GOOGLE_CALENDAR_APPOINTMENT_URL.trim().length > 0;
  return (
    <div className="section">
      <h1>Registrace na hodiny</h1>
      <p>
        Rezervace přes Google Kalendář bude dostupná po doplnění odkazu
        na rozvrh schůzek.
      </p>
      <div className="calendar-box">
        <strong>Rezervace termínu</strong>
        <p style={{ color: "white", marginTop: 6 }}>
          Klikni na tlačítko a vyber si volný čas v kalendáři gymu.
        </p>
        {hasLink ? (
          <a
            className="btn-primary"
            href={GOOGLE_CALENDAR_APPOINTMENT_URL}
            target="_blank"
            rel="noreferrer"
          >
            Otevřít Google Kalendář a zaregistrovat se
          </a>
        ) : (
          <>
            <button className="btn-primary" disabled>
              Odkaz na rezervaci zatím chybí
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function PlanCard({ plan }: { plan: TrainingPlan }) {
  const goTo = useGymStore((s) => s.goTo);
  const Icon = plan.group === "Muži" ? User : Users;
  return (
    <button className="plan-card" onClick={() => goTo("plan-detail", plan.id)}>
      <div className={"plan-icon" + (plan.group === "Ženy" ? " zeny" : "")}>
        <Icon size={22} strokeWidth={1.75} />
      </div>
      <div className="title">{plan.title}</div>
      <div className="meta">{plan.frequency}</div>
      <span className={"tag" + (plan.group === "Ženy" ? " zeny" : "")}>
        {plan.type} · {plan.level}
      </span>
    </button>
  );
}

function PlansPage() {
  return (
    <div className="section">
      <h1>Tréninkové plány</h1>
      <p>
        Vyber si plán podle toho, zda trénuješ podle full body rozpisu
        nebo AB splitu, a podle své úrovně. Úplné PDF plány najdeš
        ve složce na Google Disku.
      </p>
      <a className="btn-primary" href={PLANS_DRIVE_FOLDER_URL} target="_blank" rel="noreferrer">
        Otevřít všechny PDF plány na Google Disku
      </a>
      <div className="card-grid">
        {plans.map((p) => (
          <PlanCard key={p.id} plan={p} />
        ))}
      </div>
    </div>
  );
}

function DayBlock({ day }: { day: { name: string; exercises: string[] } }) {
  return (
    <div className="day-block">
      <strong>{day.name}</strong>
      <ul className="exercise-list">
        {day.exercises.map((e, i) => (
          <li key={i}>{e}</li>
        ))}
      </ul>
    </div>
  );
}

function PlanDetailPage() {
  const selectedPlanId = useGymStore((s) => s.selectedPlanId);
  const goTo = useGymStore((s) => s.goTo);
  const plan = plans.find((p) => p.id === selectedPlanId);
  if (!plan) {
    return (
      <div className="section">
        <button className="back-link" onClick={() => goTo("plans")}>
          ← Zpět na plány
        </button>
        <p>Plán se nepodařilo najít.</p>
      </div>
    );
  }
  return (
    <div className="section">
      <button className="back-link" onClick={() => goTo("plans")}>
        ← Zpět na plány
      </button>
      <h1>{plan.title}</h1>
      <p>
        <strong>Frekvence:</strong> {plan.frequency}
        <br />
        <strong>Délka tréninku:</strong> {plan.duration}
      </p>
      <p>{plan.intro}</p>
      <h2>Na co se plán zaměřuje</h2>
      <ul className="exercise-list">
        {plan.focus.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>
      <h2>Rozpis tréninků</h2>
      {!plan.dayA && <p>Tréninky A, B a C najdeš v úplném plánu níže.</p>}
      {plan.dayA && <DayBlock day={plan.dayA} />}
      {plan.dayB && <DayBlock day={plan.dayB} />}
      {plan.dayC && <DayBlock day={plan.dayC} />}
      {plan.dayD && <DayBlock day={plan.dayD} />}
      <h2>Bezpečnost</h2>
      <ul className="exercise-list">
        {plan.safety.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
      <a className="btn-primary" href={PLANS_DRIVE_FOLDER_URL} target="_blank" rel="noopener noreferrer">Otevřít PDF plány na Google Disku</a>
    </div>
  );
}

function NutritionPage() {
  return (
    <div className="section">
      <div className="page-icon"><Apple size={26} strokeWidth={1.5} /></div>
      <h1><span style={{...({"backgroundColor":"rgb(254, 240, 138)"}),"backgroundColor":undefined}}>{"Z"}</span>{"dravá strava a regenerace"}</h1>
      <p>
        Trénink je jen část výsledku – jídlo, pitný režim a spánek
        rozhodují o tom, jak rychle se tělo zotaví a posílí. Tenhle
        průvodce shrnuje základy, které platí pro 15–18 let i pro
        dospělé.
      </p>
      <h2>Kalorický příjem a bílkoviny</h2>
      <p>
        Kalorický deficit znamená jíst méně energie, než tělo spotřebuje,
        a vede k hubnutí; kalorický přebytek naopak podporuje nárůst
        hmotnosti a svalů. Bazální metabolismus je množství energie,
        které tělo spotřebuje v klidu na základní fungování orgánů.
        Pro sílu a regeneraci se často doporučuje přibližně 1,6–2,2 g
        bílkovin na kilogram tělesné hmotnosti denně, rozdělené do
        více jídel.
      </p>
      <h2>Zelenina, ovoce a pestrost jídelníčku</h2>
      <p>
        Zelenina a ovoce dodávají vlákninu, vitamíny a minerály, které
        podporují imunitu, trávení i zdraví kostí a cév. Pestrý
        jídelníček s dostatkem bílkovin, celozrnných příloh, zeleniny
        a zdravých tuků je základem pro výkon i zdraví mimo posilovnu.
      </p>
      <h2>Spánek a regenerace</h2>
      <p>
        Spánek je doba, kdy se tělo nejvíc opravuje a sval roste.
        Pro věk 15–18 let se obvykle doporučuje 8–10 hodin spánku
        za noc, dospělým alespoň 7 hodin. Nedostatek spánku zhoršuje
        techniku, náladu i chuť k jídlu.
      </p>
      <h2>Suplementace a kreatin</h2>
      <p>
        Doplňky stravy nenahrazují jídlo ani spánek, jen mohou doplnit
        to, co chybí. Kreatin patří mezi nejvíc prozkoumané doplňky a
        může podpořit sílu a výkon při krátkém intenzivním úsilí;
        před užíváním doplňků je vhodné poradit se s lékařem nebo
        lékárníkem, zejména u mladistvých.
      </p>
      <div className="callout">
        <strong>Pozor na kofein:</strong> kofein může zlepšit soustředění
        a výkon, ale ve vysokých dávkách způsobuje neklid, bušení srdce
        a problémy se spánkem a může vést k závislosti. Bezpečná dávka
        se posuzuje podle tělesné hmotnosti a citlivosti jednotlivce;
        u mladistvých je vhodná zvýšená opatrnost a nižší dávky než u
        dospělých. Při nejistotě je nejlepší probrat množství s lékařem.
      </div>
      <a className="btn-primary" href={NUTRITION_DRIVE_FOLDER_URL} target="_blank" rel="noopener noreferrer">Otevřít materiály o stravě na Google Disku</a>
    </div>
  );
}

function CleaningPage() {
  const cleaningDays = useGymStore((s) => s.cleaningDays);
  const cleaningSignups = useGymStore((s) => s.cleaningSignups);
  const members = useGymStore((s) => s.members);
  const markCleaned = useGymStore((s) => s.markCleaned);
  const nameDraft = useGymStore((s) => s.nameDraft);
  const dayDraft = useGymStore((s) => s.dayDraft);
  const setNameDraft = useGymStore((s) => s.setNameDraft);
  const setDayDraft = useGymStore((s) => s.setDayDraft);
  const signUpForCleaning = useGymStore((s) => s.signUpForCleaning);
  const removeSignup = useGymStore((s) => s.removeSignup);

  const availableDays = cleaningDays.filter(
    (d) => !cleaningSignups.some((e) => e.day === d)
  );

  const sortedMembers = [...members].sort((a, b) => b.daysSinceCleaning - a.daysSinceCleaning);
  const onDuty = sortedMembers.slice(0, 2);

  return (
    <div className="section">
      <div className="page-icon"><Sparkles size={26} strokeWidth={1.5} /></div>
      <h1>Večerní úklid gymu</h1>
      <p>
        Gym po sobě vždy uklízí ten, kdo trénoval poslední. Mezi pravidelnými
        členy se povinně střídají ti, kdo uklízeli nejdéle, a navíc se lze na
        úklid přihlásit dobrovolně na libovolný den.
      </p>

      <h2>Povinný rozpis – jsou na řadě</h2>
      <p>Řazeno podle toho, kdo gym uklízel nejdéle – ti jsou na úklid povinně.</p>
      <ul className="exercise-list">
        {onDuty.map((m) => (
          <li key={m.name} className="duty-row">
            <span>
              <strong>{m.name}</strong> – naposledy uklízel/a před {m.daysSinceCleaning}{" "}
              {m.daysSinceCleaning === 1 ? "dnem" : "dny"}
            </span>
            {m.daysSinceCleaning >= OVERDUE_THRESHOLD_DAYS && (
              <span className="overdue-badge">Dlouho neuklízel/a</span>
            )}
            <button className="btn-secondary duty-done" onClick={() => markCleaned(m.name)}>
              Uklizeno – resetovat
            </button>
          </li>
        ))}
      </ul>

      <h2>Všichni pravidelní členové</h2>
      <table className="cleaning-table">
        <thead>
          <tr>
            <th>Člen</th>
            <th>Dní od posledního úklidu</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {sortedMembers.map((m) => (
            <tr key={m.name}>
              <td>{m.name}</td>
              <td>
                {m.daysSinceCleaning}
                {m.daysSinceCleaning >= OVERDUE_THRESHOLD_DAYS && (
                  <span className="overdue-badge" style={{ marginLeft: 8 }}>
                    Dlouho neuklízel/a
                  </span>
                )}
              </td>
              <td>
                <button className="remove-btn" onClick={() => markCleaned(m.name)}>
                  Uklizeno
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Dobrovolné zapsání na den</h2>
      <p>Zápisy jsou pouze v tomto náhledu, nesdílejí se s ostatními a po obnovení stránky zmizí.</p>
      <div className="cleaning-form">
        <select
          value={dayDraft}
          onChange={(e) => setDayDraft(e.target.value)}
          aria-label="Vyber den"
        >
          {cleaningDays.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Tvoje jméno"
          value={nameDraft}
          onChange={(e) => setNameDraft(e.target.value)}
          aria-label="Jméno"
        />
        <button
          className="btn-primary"
          onClick={signUpForCleaning}
          disabled={!nameDraft.trim() || !availableDays.includes(dayDraft)}
        >
          Zapsat se na úklid
        </button>
      </div>
      <table className="cleaning-table">
        <thead>
          <tr>
            <th>Den</th>
            <th>Kdo uklidí</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {cleaningDays.map((day) => {
            const entry = cleaningSignups.find((e) => e.day === day);
            return (
              <tr key={day}>
                <td>{day}</td>
                <td>{entry ? entry.name : "– volno –"}</td>
                <td>
                  {entry && (
                    <button
                      className="remove-btn"
                      onClick={() => removeSignup(day)}
                    >
                      Zrušit
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function App() {
  const page = useGymStore((s) => s.page);
  return (
    <div className="app">
      <Navbar />
      {page === "home" && <HomePage />}
      {page === "registration" && <RegistrationPage />}
      {page === "plans" && <PlansPage />}
      {page === "plan-detail" && <PlanDetailPage />}
      {page === "nutrition" && <NutritionPage />}
      {page === "cleaning" && <CleaningPage />}
    </div>
  );
}
