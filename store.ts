import { create } from "zustand";

const muziFullbodyZacatecnik = new URL("./assets/plan_muzi_fullbody_zacatecnik.pdf", import.meta.url).href;
const muziFullbodyPokrocily = new URL("./assets/plan_muzi_fullbody_pokrocily.pdf", import.meta.url).href;
const muziAbsplitZacatecnik = new URL("./assets/plan_muzi_absplit_zacatecnik.pdf", import.meta.url).href;
const muziAbsplitPokrocily = new URL("./assets/plan_muzi_absplit_pokrocily.pdf", import.meta.url).href;
const zenyFullbodyZacatecnice = new URL("./assets/plan_zeny_fullbody_zacatecnice.pdf", import.meta.url).href;
const zenyFullbodyPokrocila = new URL("./assets/plan_zeny_fullbody_pokrocila.pdf", import.meta.url).href;
const zenyAbsplitZacatecnice = new URL("./assets/plan_zeny_absplit_zacatecnice.pdf", import.meta.url).href;
const zenyAbsplitPokrocila = new URL("./assets/plan_zeny_absplit_pokrocila.pdf", import.meta.url).href;
export const nutritionPdf = new URL("./assets/zdrava_strava_kratka.pdf", import.meta.url).href;
export const GOOGLE_CALENDAR_APPOINTMENT_URL = "";
export const PLANS_DRIVE_FOLDER_URL = "https://drive.google.com/drive/u/3/folders/1lIlCfAkFTYyOVgC7TcUxMw4jetTtes0Z?safe=active";
export const NUTRITION_DRIVE_FOLDER_URL = "https://drive.google.com/drive/u/3/folders/1edCBEht69ZpMVBWoWL-7xKlF_SR-WkIo?safe=active";

export type PlanId = "muzi-fullbody-zacatecnik" | "muzi-fullbody-pokrocily" | "muzi-absplit-zacatecnik" | "muzi-absplit-pokrocily" | "zeny-fullbody-zacatecnice" | "zeny-fullbody-pokrocila" | "zeny-absplit-zacatecnice" | "zeny-absplit-pokrocila";
export interface TrainingPlan {
  id: PlanId;
  title: string;
  group: "Muži" | "Ženy";
  type: "Full body" | "AB split";
  level: "Začátečník" | "Pokročilý";
  frequency: string;
  duration: string;
  intro: string;
  focus: string[];
  dayA?: { name: string; exercises: string[] };
  dayB?: { name: string; exercises: string[] };
  dayC?: { name: string; exercises: string[] };
  dayD?: { name: string; exercises: string[] };
  safety: string[];
  pdfPath: string;
}
export const plans: TrainingPlan[] = [
  {
    id: "muzi-fullbody-zacatecnik", title: "Full Body – Muži – Začátečník", group: "Muži", type: "Full body", level: "Začátečník",
    frequency: "3× týdně (např. po–st–pá)", duration: "50–60 minut, RPE 6–7",
    intro: "Celé tělo při každém tréninku. Technika a pravidelnost mají přednost před váhou na kotouči. Tréninky A a B se střídají, mezi nimi je vždy aspoň jeden den volna.",
    focus: ["Dřep, tlak, tah a práce středu těla", "Postupné přetížení: nejdřív opakování, pak zátěž", "12týdenní plán s dvěma deload týdny"],
    dayA: { name: "Trénink A", exercises: ["Goblet dřep – 3 × 10–12", "Kliky – 3 × 8–12", "Stahování kladky svrchu – 3 × 10–12", "Rumunský mrtvý tah s činkami – 3 × 10–12", "Tlaky nad hlavu s jednoručkami – 2 × 10–12", "Triceps tlak dolů na kladce – 2 × 12–15", "Plank – 3 × 20–40 s"] },
    dayB: { name: "Trénink B", exercises: ["Výpady vzad – 3 × 8–10/str.", "Tlak s jednoručkami ležmo – 3 × 10–12", "Veslování na kladce vsedě – 3 × 10–12", "Hip thrust – 3 × 10–12", "Upažování s jednoručkami – 2 × 12–15", "Biceps a kladivový zdvih – 2 × 12–15", "Dead bug – 3 × 8–10/str."] },
    safety: ["Ostrá bolest, brnění nebo bolest kloubu je důvod přestat.", "Vybavení (rack, lavice, věž, expandéry) zkontroluj před každým tréninkem.", "Při zdravotních potížích nebo po úrazu si plán nech schválit lékařem."], pdfPath: muziFullbodyZacatecnik,
  },
  {
    id: "muzi-fullbody-pokrocily", title: "Full Body – Muži – Pokročilý", group: "Muži", type: "Full body", level: "Pokročilý",
    frequency: "3× týdně, vyšší objem a náročnější varianty cviků", duration: "55–65 minut, RPE 7–8",
    intro: "Navazuje na začátečnický plán: stejné pohybové vzory, ale s těžšími variantami, pomalejším tempem a vyšší zátěží. Vhodné po zvládnutí techniky ze začátečnického plánu.",
    focus: ["Těžší varianty dřepu, tlaku a tahu", "Nižší počty opakování, vyšší zátěž", "Jemnější řízení regenerace mezi tréninky"],
    safety: ["I pokročilý plán řeší techniku před váhou – rekordy jsou porovnání kvalitních opakování, ne test do selhání.", "Vybavení pravidelně kontroluj.", "V týdnech deloadu objem sniž bez výjimky."], pdfPath: muziFullbodyPokrocily,
  },
  {
    id: "muzi-absplit-zacatecnik", title: "AB Split – Muži – Začátečník", group: "Muži", type: "AB split", level: "Začátečník",
    frequency: "3× týdně", duration: "45–60 minut, RPE 6–7",
    intro: "Tělo je rozdělené na dvě poloviny cviků. Tréninky A a B se střídají s dostatkem odpočinku. Vhodné pro ty, kdo už zvládají základní techniku z full body plánu.",
    focus: ["Oddělené dny pro tlakové a tahové pohyby", "Střídání dvou tréninků", "Postupné přidávání opakování a zátěže"],
    dayA: { name: "Trénink A", exercises: ["Dřep / goblet dřep", "Tlak s jednoručkami ležmo", "Tlaky nad hlavu", "Triceps tlak dolů", "Core – plank / dead bug"] },
    dayB: { name: "Trénink B", exercises: ["Rumunský mrtvý tah", "Stahování kladky svrchu", "Veslování na kladce vsedě", "Biceps zdvih", "Core doplněk"] },
    safety: ["Mezi dny stejného typu (A–A nebo B–B) nech aspoň 48 hodin.", "Při únavě raději vynech sérii navíc než techniku.", "Vybavení před cvičením zkontroluj."], pdfPath: muziAbsplitZacatecnik,
  },
  {
    id: "muzi-absplit-pokrocily", title: "AB Split – Muži – Pokročilý", group: "Muži", type: "AB split", level: "Pokročilý",
    frequency: "4× týdně, vyšší objem na trénink", duration: "55–70 minut, RPE 7–8",
    intro: "Stejné rozdělení jako začátečnický AB split, ale s těžšími variantami, vyšším objemem a jemnějším řízením zátěže v 12týdenním cyklu.",
    focus: ["Vyšší objem na tlakové i tahové svaly", "Náročnější varianty a pomalejší tempo", "Dva plánované deload týdny"],
    dayA: { name: "Trénink A", exercises: ["Dřep, vyšší zátěž", "Tlak s jednoručkami, těžší varianta", "Tlaky nad hlavu, nižší opakování", "Triceps tlak dolů, pauza dole", "Core s delší výdrží"] },
    dayB: { name: "Trénink B", exercises: ["Rumunský mrtvý tah, pomalé tempo", "Stahování kladky, vyšší zátěž", "Veslování na kladce, pauza u břicha", "Biceps zdvih, tempo 3-1-1", "Core doplněk s přidanou zátěží"] },
    safety: ["Rekordy v závěru cyklu bereš jako porovnání kvalitních opakování, ne maximum.", "Regeneraci (spánek, jídlo) neobětuj kvůli přidané sérii.", "Vybavení kontroluj před každým tréninkem."], pdfPath: muziAbsplitPokrocily,
  },
  {
    id: "zeny-fullbody-zacatecnice", title: "Full Body – Ženy – Začátečnice", group: "Ženy", type: "Full body", level: "Začátečník",
    frequency: "3× týdně (např. po–st–pá)", duration: "50–60 minut, RPE 6–7",
    intro: "Praktický plán na celé tělo s trochu větším důrazem na nohy a hýždě, ale vyváženým zapojením zad, ramen i středu těla. Rozsah pohybu není soutěž – důležitá je technika a pocit kontroly.",
    focus: ["Dřep, předklon v kyčlích, tlak a tah", "Větší objem pro hýždě a nohy", "12týdenní progrese s testem rekordů jako porovnáním opakování"],
    dayA: { name: "Trénink A", exercises: ["Goblet dřep – 3 × 10–12", "Hip thrust – 3 × 10–12", "Kliky – 3 × 8–12", "Stahování kladky svrchu – 3 × 10–12", "Rumunský mrtvý tah s činkami – 3 × 10–12", "Upažování s jednoručkami – 2 × 12–15", "Dead bug – 3 × 8–10/str."] },
    dayB: { name: "Trénink B", exercises: ["Výpady vzad – 3 × 8–10/str.", "Mostík s expandérem – 3 × 12–15", "Veslování na kladce vsedě – 3 × 10–12", "Tlaky nad hlavu s jednoručkami – 2 × 10–12", "Kickback na kladce – 3 × 12–15/str.", "Abdukce s expandérem – 3 × 12–15 kroků/str.", "Biceps a triceps superset – 2 × 12–15", "Plank – 3 × 20–40 s"] },
    safety: ["U 15–18 let ideálně s dohledem trenéra, bez maximálních vah.", "Ostrá bolest nebo brnění je důvod přestat.", "Vybavení (lavice, klec, expandéry) kontroluj před cvičením."], pdfPath: zenyFullbodyZacatecnice,
  },
  {
    id: "zeny-fullbody-pokrocila", title: "Full Body – Ženy – Pokročilá", group: "Ženy", type: "Full body", level: "Pokročilý",
    frequency: "3× týdně, vyšší objem a náročnější varianty", duration: "55–65 minut, RPE 7–8",
    intro: "Navazuje na začátečnický plán pro ženy – stejné pohybové vzory na nohy, hýždě, záda a ramena, ale s těžšími variantami a vyšší zátěží v 12týdenním cyklu.",
    focus: ["Těžší varianty dřepu, hip thrustu a mrtvého tahu", "Vyšší zátěž, nižší počty opakování", "Dva deload týdny pro regeneraci"],
    safety: ["Technika má přednost i při vyšší zátěži.", "Rekordy jsou porovnání, ne test do selhání.", "Vybavení pravidelně kontroluj."], pdfPath: zenyFullbodyPokrocila,
  },
  {
    id: "zeny-absplit-zacatecnice", title: "AB Split – Ženy – Začátečnice", group: "Ženy", type: "AB split", level: "Začátečník",
    frequency: "3× týdně", duration: "45–60 minut, RPE 6–7",
    intro: "Rozdělení na dva střídající se tréninkové dny umožňuje procvičit nohy, hýždě i horní tělo s dostatkem odpočinku. Navazuje na techniku z full body plánu.",
    focus: ["Oddělené dny pro dolní a horní polovinu těla", "Střídání dvou tréninků", "Postupné přidávání opakování a zátěže"],
    dayA: { name: "Trénink A – dolní část těla", exercises: ["Goblet dřep", "Hip thrust", "Mostík s expandérem", "Abdukce s expandérem", "Core doplněk"] },
    dayB: { name: "Trénink B – horní část těla", exercises: ["Stahování kladky svrchu", "Veslování na kladce vsedě", "Tlaky nad hlavu s jednoručkami", "Upažování s jednoručkami", "Plank"] },
    safety: ["Mezi dny stejného typu nech aspoň 48 hodin.", "U mladistvých bez maximálních vah a bez diet.", "Vybavení kontroluj před každým tréninkem."], pdfPath: zenyAbsplitZacatecnice,
  },
  {
    id: "zeny-absplit-pokrocila", title: "AB Split – Ženy – Pokročilá", group: "Ženy", type: "AB split", level: "Pokročilý",
    frequency: "4× týdně, vyšší objem na trénink", duration: "55–70 minut, RPE 7–8",
    intro: "Stejné rozdělení jako začátečnický AB split pro ženy, ale s těžšími variantami, vyšším objemem a jemnějším řízením zátěže v 12týdenním cyklu.",
    focus: ["Vyšší objem pro nohy, hýždě i horní tělo", "Náročnější varianty a pomalejší tempo", "Dva plánované deload týdny"],
    dayA: { name: "Trénink A – dolní část těla", exercises: ["Dřep, vyšší zátěž", "Hip thrust jednonož", "Mostík se silnějším expandérem", "Abdukce se silnějším expandérem", "Core s přidanou zátěží"] },
    dayB: { name: "Trénink B – horní část těla", exercises: ["Stahování kladky, vyšší zátěž", "Veslování na kladce, pauza u břicha", "Tlaky nad hlavu, vyšší zátěž", "Upažování s pauzou nahoře", "Plank s delší výdrží"] },
    safety: ["Rekordy berte jako porovnání kvalitních opakování.", "Regeneraci (spánek, jídlo) neobětuj kvůli další sérii.", "Vybavení kontroluj pravidelně."], pdfPath: zenyAbsplitPokrocila,
  },
];

export type Page = "home" | "registration" | "plans" | "plan-detail" | "nutrition" | "cleaning";
export interface CleaningEntry { day: string; name: string; }
const cleaningDays = ["Pondělí", "Úterý", "Středa", "Čtvrtek", "Pátek"];
export interface RegularMember { name: string; daysSinceCleaning: number; }
const initialMembers: RegularMember[] = [
  { name: "Adam K.", daysSinceCleaning: 3 }, { name: "Nela S.", daysSinceCleaning: 9 },
  { name: "Tomáš V.", daysSinceCleaning: 21 }, { name: "Petra H.", daysSinceCleaning: 17 },
  { name: "Martin D.", daysSinceCleaning: 1 }, { name: "Eliška B.", daysSinceCleaning: 26 },
];
export const OVERDUE_THRESHOLD_DAYS = 14;
interface GymState {
  page: Page; selectedPlanId: PlanId | null; infoOpen: boolean; cleaningSignups: CleaningEntry[];
  cleaningDays: string[]; members: RegularMember[]; markCleaned: (name: string) => void;
  nameDraft: string; dayDraft: string; goTo: (page: Page, planId?: PlanId) => void;
  toggleInfo: () => void; setNameDraft: (v: string) => void; setDayDraft: (v: string) => void;
  signUpForCleaning: () => void; removeSignup: (day: string) => void;
}
export const useGymStore = create<GymState>((set, get) => ({
  page: "home", selectedPlanId: null, infoOpen: false, cleaningSignups: [], cleaningDays, members: initialMembers,
  markCleaned: (name) => set((s) => ({ members: s.members.map((m) => m.name === name ? { ...m, daysSinceCleaning: 0 } : { ...m, daysSinceCleaning: m.daysSinceCleaning + 1 }) })),
  nameDraft: "", dayDraft: cleaningDays[0],
  goTo: (page, planId) => set({ page, selectedPlanId: planId ?? null }),
  toggleInfo: () => set((s) => ({ infoOpen: !s.infoOpen })),
  setNameDraft: (v) => set({ nameDraft: v }), setDayDraft: (v) => set({ dayDraft: v }),
  signUpForCleaning: () => {
    const { nameDraft, dayDraft, cleaningSignups } = get();
    const name = nameDraft.trim();
    if (!name || cleaningSignups.some((e) => e.day === dayDraft)) return;
    set({ cleaningSignups: [...cleaningSignups, { day: dayDraft, name }], nameDraft: "" });
  },
  removeSignup: (day) => set((s) => ({ cleaningSignups: s.cleaningSignups.filter((e) => e.day !== day) })),
}));
