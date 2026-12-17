import type { Project } from "@/data/resume";
import {
  Award,
  BarChart3,
  Building2,
  Megaphone,
  UserRound,
  Check,
  Timer,
  Utensils,
  Send,
  CalendarCheck,
  Heart,
  MessageCircle,
  PiggyBank,
  RefreshCw,
  Search,
  ShoppingBag,
  Store,
  Wrench,
} from "lucide-react";

export const accentColors: Record<Project["accent"], { a: string; b: string }> = {
  gold: { a: "#facc15", b: "#ea580c" },
  copper: { a: "#ea580c", b: "#facc15" },
  bronze: { a: "#d97706", b: "#f97316" },
  honey: { a: "#fde047", b: "#fb923c" },
};

/** Line placeholder */
function Bar({ w, className = "" }: { w: string; className?: string }) {
  return <span className={`block h-1.5 rounded-full bg-fg/15 ${className}`} style={{ width: w }} />;
}

function ChatScreen() {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-1.5 rounded-lg bg-surface-2 px-2 py-1.5 text-[8px] text-subtle">
        <Search className="h-2.5 w-2.5" /> Find a business
      </div>
      {[0, 1].map((i) => (
        <div key={i} className="flex items-center gap-2 rounded-lg border border-line p-1.5">
          <span className="flex h-5 w-5 items-center justify-center rounded-md" style={{ background: "color-mix(in srgb, var(--p-a) 20%, transparent)", color: "var(--p-a)" }}>
            <Store className="h-3 w-3" />
          </span>
          <div className="flex-1 space-y-1">
            <Bar w="60%" />
            <Bar w="40%" className="opacity-60" />
          </div>
        </div>
      ))}
      <div className="space-y-1.5 pt-1">
        <div className="ml-auto w-3/4 rounded-xl rounded-br-sm px-2 py-1.5 text-[8px] font-medium text-white" style={{ background: "var(--p-a)" }}>
          Can I book an appointment?
        </div>
        <div className="w-2/3 rounded-xl rounded-bl-sm bg-surface-2 px-2 py-1.5 text-[8px] text-muted">
          Sure — pick a time below.
        </div>
        <div className="flex items-center gap-1 text-[7px] text-subtle">
          <CalendarCheck className="h-2.5 w-2.5" /> Appointment request
        </div>
      </div>
    </div>
  );
}

function CommunityScreen() {
  return (
    <div className="space-y-2.5">
      <div className="flex gap-1">
        {["Forums", "Articles", "Q&A"].map((t, i) => (
          <span
            key={t}
            className="rounded-full px-2 py-0.5 text-[7px] font-medium"
            style={i === 0 ? { background: "var(--p-a)", color: "#04201d" } : { border: "1px solid var(--line)", color: "var(--muted)" }}
          >
            {t}
          </span>
        ))}
      </div>
      {[0, 1].map((i) => (
        <div key={i} className="space-y-1.5 rounded-lg border border-line p-2">
          <div className="flex items-center gap-1.5">
            <span className="h-4 w-4 rounded-full" style={{ background: "linear-gradient(135deg,var(--p-a),var(--p-b))" }} />
            <Bar w="45%" />
          </div>
          <Bar w="90%" className="opacity-70" />
          <Bar w="70%" className="opacity-50" />
          <div className="flex gap-2 pt-0.5 text-[7px] text-subtle">
            <span className="flex items-center gap-0.5"><MessageCircle className="h-2.5 w-2.5" /> Reply</span>
          </div>
        </div>
      ))}
      <div className="flex items-center gap-2 rounded-lg p-2" style={{ background: "color-mix(in srgb, var(--p-a) 14%, transparent)" }}>
        <Award className="h-4 w-4" style={{ color: "var(--p-a)" }} />
        <div className="text-[8px] font-medium text-fg">New badge unlocked</div>
      </div>
    </div>
  );
}

function MarketplaceScreen() {
  const tiles = [
    { label: "Matrimony", Icon: Heart },
    { label: "Buy & Sell", Icon: ShoppingBag },
    { label: "Services", Icon: Wrench },
  ];
  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-3 gap-1.5">
        {tiles.map(({ label, Icon }) => (
          <div key={label} className="flex flex-col items-center gap-1 rounded-lg border border-line py-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg" style={{ background: "color-mix(in srgb, var(--p-a) 18%, transparent)", color: "var(--p-a)" }}>
              <Icon className="h-3 w-3" />
            </span>
            <span className="text-[7px] text-muted">{label}</span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="overflow-hidden rounded-lg border border-line">
            <div className="h-9" style={{ background: `linear-gradient(135deg, color-mix(in srgb, var(--p-a) ${30 - i * 5}%, transparent), color-mix(in srgb, var(--p-b) 15%, transparent))` }} />
            <div className="space-y-1 p-1.5">
              <Bar w="80%" />
              <Bar w="50%" className="opacity-60" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FinanceScreen() {
  const bars = [40, 65, 30, 80, 55, 70, 45];
  return (
    <div className="space-y-2.5">
      <div className="rounded-xl p-2.5" style={{ background: "linear-gradient(135deg,var(--p-a),var(--p-b))" }}>
        <div className="text-[7px] font-medium uppercase tracking-wider text-black/60">Household budget</div>
        <div className="mt-1 h-2.5 w-16 rounded bg-black/25" />
        <div className="mt-2 h-1 w-full rounded-full bg-black/15">
          <div className="h-1 w-3/5 rounded-full bg-black/40" />
        </div>
      </div>
      <div className="rounded-lg border border-line p-2">
        <div className="mb-1.5 flex items-center gap-1 text-[7px] text-subtle">
          <BarChart3 className="h-2.5 w-2.5" /> Reports
        </div>
        <div className="flex h-10 items-end gap-1">
          {bars.map((h, i) => (
            <span key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i === 3 ? "var(--p-a)" : "color-mix(in srgb, var(--p-a) 30%, transparent)" }} />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <div className="flex items-center gap-1 rounded-lg border border-line p-1.5 text-[7px] text-muted">
          <PiggyBank className="h-3 w-3" style={{ color: "var(--p-a)" }} /> Savings goal
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-line p-1.5 text-[7px] text-muted">
          <RefreshCw className="h-3 w-3" style={{ color: "var(--p-a)" }} /> Synced offline
        </div>
      </div>
    </div>
  );
}

function BusinessScreen() {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-2 rounded-xl p-2" style={{ background: "linear-gradient(135deg,var(--p-a),var(--p-b))" }}>
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-black/20 text-white">
          <Building2 className="h-3.5 w-3.5" />
        </span>
        <div className="flex-1 space-y-1">
          <span className="block h-1.5 w-3/5 rounded-full bg-black/30" />
          <span className="block h-1.5 w-2/5 rounded-full bg-black/20" />
        </div>
      </div>
      <div className="flex items-start gap-2 rounded-lg border border-line p-2">
        <Megaphone className="mt-0.5 h-3 w-3 shrink-0" style={{ color: "var(--p-a)" }} />
        <div className="flex-1 space-y-1">
          <Bar w="70%" />
          <Bar w="90%" className="opacity-60" />
        </div>
      </div>
      <div className="space-y-1.5 pt-1">
        <div className="w-3/4 rounded-xl rounded-bl-sm bg-surface-2 px-2 py-1.5 text-[8px] text-muted">
          Hello! How can we help?
        </div>
        <div className="ml-auto w-2/3 rounded-xl rounded-br-sm px-2 py-1.5 text-[8px] font-medium text-white" style={{ background: "var(--p-a)" }}>
          I have a question.
        </div>
      </div>
      <div className="flex items-center gap-1.5 rounded-full border border-line px-2 py-1">
        <span className="h-1.5 flex-1 rounded-full bg-fg/10" />
        <Send className="h-2.5 w-2.5" style={{ color: "var(--p-a)" }} />
      </div>
    </div>
  );
}

function CrmScreen() {
  const clients = [0.9, 0.7, 0.8, 0.6];
  return (
    <div className="space-y-2.5">
      <div className="flex gap-1">
        {["Clients", "Messages"].map((t, i) => (
          <span
            key={t}
            className="rounded-full px-2 py-0.5 text-[7px] font-medium"
            style={i === 0 ? { background: "var(--p-a)", color: "#04201d" } : { border: "1px solid var(--line)", color: "var(--muted)" }}
          >
            {t}
          </span>
        ))}
      </div>
      {clients.map((w, i) => (
        <div key={i} className="flex items-center gap-2 rounded-lg border border-line p-1.5">
          <span
            className="flex h-5 w-5 items-center justify-center rounded-full"
            style={{ background: "color-mix(in srgb, var(--p-a) 20%, transparent)", color: "var(--p-a)" }}
          >
            <UserRound className="h-3 w-3" />
          </span>
          <div className="flex-1 space-y-1">
            <Bar w={`${w * 70}%`} />
            <Bar w={`${w * 45}%`} className="opacity-60" />
          </div>
          {i < 2 && <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--p-a)" }} />}
        </div>
      ))}
    </div>
  );
}

function ProductivityScreen() {
  const tasks = [true, true, false];
  return (
    <div className="space-y-2.5">
      <div className="space-y-1.5 rounded-lg border border-line p-2">
        {tasks.map((done, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <span
              className="flex h-3 w-3 items-center justify-center rounded"
              style={done ? { background: "var(--p-a)", color: "#04201d" } : { border: "1px solid var(--line)" }}
            >
              {done && <Check className="h-2 w-2" />}
            </span>
            <Bar w={`${70 - i * 12}%`} className={done ? "opacity-40" : ""} />
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 rounded-xl p-2" style={{ background: "linear-gradient(135deg,var(--p-a),var(--p-b))" }}>
        <Utensils className="h-3.5 w-3.5 text-black/60" />
        <div className="flex-1">
          <div className="text-[7px] font-medium uppercase tracking-wider text-black/60">Meal plan</div>
          <div className="mt-1 h-1.5 w-3/4 rounded-full bg-black/25" />
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-lg border border-line p-2">
        <span
          className="flex h-8 w-8 items-center justify-center rounded-full border-2"
          style={{ borderColor: "var(--p-a)", color: "var(--p-a)" }}
        >
          <Timer className="h-3.5 w-3.5" />
        </span>
        <div className="flex-1 space-y-1">
          <Bar w="55%" />
          <Bar w="35%" className="opacity-60" />
        </div>
      </div>
    </div>
  );
}

const screens: Record<Project["mockup"], () => React.ReactElement> = {
  chat: ChatScreen,
  community: CommunityScreen,
  marketplace: MarketplaceScreen,
  finance: FinanceScreen,
  business: BusinessScreen,
  crm: CrmScreen,
  productivity: ProductivityScreen,
};

/** Conceptual phone mockup — illustrative only, not a real screenshot. */
export function ProjectMockup({ project, size = "md" }: { project: Project; size?: "md" | "lg" }) {
  const Screen = screens[project.mockup];
  const { a, b } = accentColors[project.accent];
  const dims = size === "lg" ? "w-[200px] h-[380px]" : "w-[168px] h-[320px]";

  return (
    <div
      aria-hidden="true"
      className={`relative ${dims} shrink-0 rounded-[2rem] border border-line-strong bg-bg-elevated p-2 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)]`}
      style={{ ["--p-a" as string]: a, ["--p-b" as string]: b }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[1.6rem] bg-surface">
        <div className="absolute left-1/2 top-2 h-3.5 w-14 -translate-x-1/2 rounded-full bg-black/80" />
        <div className="px-3 pt-8">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-display text-[11px] font-semibold text-fg">{project.title.split(" ")[0]}</span>
            <span className="h-4 w-4 rounded-full" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }} />
          </div>
          <Screen />
        </div>
        <div className="absolute bottom-1.5 left-1/2 h-1 w-16 -translate-x-1/2 rounded-full bg-fg/25" />
      </div>
    </div>
  );
}
