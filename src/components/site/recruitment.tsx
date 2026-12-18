import {
  Building2,
  Check,
  ClipboardList,
  ExternalLink,
  Mail,
  MapPin,
  Plus,
  UserRound,
} from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  RECRUITMENT_ACTIVITY,
  REGISTRATION_URL,
  type RecruitmentEntry,
  type RecruitmentRole,
  type RecruitmentStatus,
} from "@/lib/tour-data";
import { cn } from "@/lib/utils";

import { Section } from "./section";
import { Segmented } from "./segmented";

const ROLE_META = {
  player: {
    label: "Player",
    plural: "Players",
    icon: UserRound,
    description: "Find events, join divisions and get tour updates.",
  },
  director: {
    label: "Tournament director",
    plural: "Directors",
    icon: ClipboardList,
    description: "Run brackets, desks and match flow at tour events.",
  },
  facility: {
    label: "Host facility",
    plural: "Facilities",
    icon: Building2,
    description: "Offer courts and bring a tour stop to your venue.",
  },
} as const;

const ROLE_ORDER: RecruitmentRole[] = ["player", "director", "facility"];
const STATUSES: RecruitmentStatus[] = ["New", "Contacted", "Confirmed"];
type RoleFilter = "all" | RecruitmentRole;

const EMPTY_DRAFT = {
  name: "",
  email: "",
  location: "",
  roles: [] as RecruitmentRole[],
  playerLevel: "4.0–4.5",
  directorExperience: "New to directing",
  courts: "",
  availability: "",
  notes: "",
};

const inputClass =
  "min-h-11 border-2 border-ink bg-background text-base shadow-none md:text-base focus-visible:ring-2";

function RoleBadge({ role }: { role: RecruitmentRole }) {
  const meta = ROLE_META[role];
  const Icon = meta.icon;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-ink bg-secondary px-2.5 py-1 text-xs font-bold text-secondary-foreground">
      <Icon className="size-3.5" aria-hidden="true" />
      {meta.label}
    </span>
  );
}

export function Recruitment() {
  const [entries, setEntries] = useState<RecruitmentEntry[]>(RECRUITMENT_ACTIVITY);
  const [draft, setDraft] = useState({ ...EMPTY_DRAFT });
  const [filter, setFilter] = useState<RoleFilter>("all");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const nextId = useRef(1);

  const visibleEntries =
    filter === "all" ? entries : entries.filter((entry) => entry.roles.includes(filter));

  function toggleRole(role: RecruitmentRole) {
    setDraft((current) => ({
      ...current,
      roles: current.roles.includes(role)
        ? current.roles.filter((item) => item !== role)
        : [...current.roles, role],
    }));
    setError("");
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (draft.roles.length === 0) {
      setError("Choose at least one role. A director can also select Player.");
      setNotice("");
      return;
    }

    const details: string[] = [];
    if (draft.roles.includes("player")) details.push(`Player · ${draft.playerLevel}`);
    if (draft.roles.includes("director")) details.push(`Director · ${draft.directorExperience}`);
    if (draft.roles.includes("facility")) {
      const courts = draft.courts.trim()
        ? `${draft.courts.trim()} courts`
        : "Court count to confirm";
      details.push(
        `${courts}${draft.availability.trim() ? ` · ${draft.availability.trim()}` : ""}`,
      );
    }

    const entry: RecruitmentEntry = {
      id: `session-${nextId.current++}`,
      name: draft.name.trim(),
      email: draft.email.trim(),
      location: draft.location.trim(),
      roles: draft.roles,
      status: "New",
      details,
      notes: draft.notes.trim(),
      activity: "Added just now",
      sample: false,
    };

    setEntries((current) => [entry, ...current]);
    setDraft({ ...EMPTY_DRAFT });
    setFilter("all");
    setError("");
    setNotice(`${entry.name} added to this session's recruitment board.`);
  }

  function updateStatus(id: string, status: RecruitmentStatus) {
    setEntries((current) =>
      current.map((entry) =>
        entry.id === id
          ? { ...entry, status, activity: `Marked ${status.toLowerCase()} just now` }
          : entry,
      ),
    );
  }

  return (
    <Section id="recruitment" eyebrow="Build the tour with us" title="Get involved">
      <ul className="grid gap-3 md:grid-cols-3">
        {ROLE_ORDER.map((role) => {
          const meta = ROLE_META[role];
          const Icon = meta.icon;
          return (
            <li
              key={role}
              className="rounded-xl border-2 border-ink bg-card p-4 shadow-hard text-card-foreground"
            >
              <span className="flex size-11 items-center justify-center rounded-full border-2 border-ink bg-brand text-brand-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-3xl">{meta.label}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{meta.description}</p>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <form
          onSubmit={submit}
          className="rounded-xl border-2 border-ink bg-card p-4 shadow-hard text-card-foreground sm:p-6"
        >
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-primary">
              Recruitment intake
            </p>
            <h3 className="mt-2 text-4xl">Add recruitment activity</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Log a new contact and select every role that applies. Directors who want to compete
              should choose both Player and Tournament director.
            </p>
          </div>

          <fieldset className="mt-5">
            <legend className="text-sm font-bold">Interested in</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {ROLE_ORDER.map((role) => {
                const meta = ROLE_META[role];
                const Icon = meta.icon;
                return (
                  <label
                    key={role}
                    className={cn(
                      "flex min-h-14 cursor-pointer items-center gap-2 rounded-lg border-2 border-ink bg-background px-3 py-2 text-sm font-bold transition-colors",
                      draft.roles.includes(role) && "bg-accent",
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={draft.roles.includes(role)}
                      onChange={() => toggleRole(role)}
                      className="size-5 shrink-0 accent-primary"
                    />
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    <span>{meta.label}</span>
                  </label>
                );
              })}
            </div>
            {error && (
              <p role="alert" className="mt-2 text-sm font-semibold text-destructive">
                {error}
              </p>
            )}
          </fieldset>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-bold">
              Contact or venue name
              <Input
                value={draft.name}
                onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                required
                autoComplete="name"
                className={cn(inputClass, "mt-1.5")}
              />
            </label>
            <label className="text-sm font-bold">
              Email
              <Input
                type="email"
                value={draft.email}
                onChange={(event) => setDraft({ ...draft, email: event.target.value })}
                required
                autoComplete="email"
                className={cn(inputClass, "mt-1.5")}
              />
            </label>
            <label className="text-sm font-bold sm:col-span-2">
              City / area
              <Input
                value={draft.location}
                onChange={(event) => setDraft({ ...draft, location: event.target.value })}
                required
                autoComplete="address-level2"
                placeholder="City, state or region"
                className={cn(inputClass, "mt-1.5")}
              />
            </label>

            {draft.roles.includes("player") && (
              <label className="text-sm font-bold">
                Playing level
                <select
                  value={draft.playerLevel}
                  onChange={(event) => setDraft({ ...draft, playerLevel: event.target.value })}
                  className="mt-1.5 min-h-11 w-full rounded-md border-2 border-ink bg-background px-3 text-base"
                >
                  <option>Not rated yet</option>
                  <option>3.5–4.0</option>
                  <option>4.0–4.5</option>
                  <option>4.5+</option>
                </select>
              </label>
            )}

            {draft.roles.includes("director") && (
              <label className="text-sm font-bold">
                Directing experience
                <select
                  value={draft.directorExperience}
                  onChange={(event) =>
                    setDraft({ ...draft, directorExperience: event.target.value })
                  }
                  className="mt-1.5 min-h-11 w-full rounded-md border-2 border-ink bg-background px-3 text-base"
                >
                  <option>New to directing</option>
                  <option>Assisted at local events</option>
                  <option>Assisted at regional events</option>
                  <option>Directed local events</option>
                  <option>Directed sanctioned events</option>
                </select>
              </label>
            )}

            {draft.roles.includes("facility") && (
              <>
                <label className="text-sm font-bold">
                  Number of courts
                  <Input
                    type="number"
                    min="1"
                    inputMode="numeric"
                    value={draft.courts}
                    onChange={(event) => setDraft({ ...draft, courts: event.target.value })}
                    className={cn(inputClass, "mt-1.5")}
                  />
                </label>
                <label className="text-sm font-bold">
                  Court availability
                  <Input
                    value={draft.availability}
                    onChange={(event) => setDraft({ ...draft, availability: event.target.value })}
                    placeholder="e.g. Sunday mornings"
                    className={cn(inputClass, "mt-1.5")}
                  />
                </label>
              </>
            )}

            <label className="text-sm font-bold sm:col-span-2">
              Follow-up notes <span className="font-normal text-muted-foreground">(optional)</span>
              <Textarea
                value={draft.notes}
                onChange={(event) => setDraft({ ...draft, notes: event.target.value })}
                rows={3}
                placeholder="Experience, preferred regions, next follow-up…"
                className={cn(inputClass, "mt-1.5 resize-none")}
              />
            </label>
          </div>

          <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              UI preview only. Entries reset when this page reloads.
            </p>
            <button
              type="submit"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border-2 border-ink bg-brand px-5 text-sm font-bold text-brand-foreground transition-opacity hover:opacity-90"
            >
              <Plus className="size-4" aria-hidden="true" />
              Add to board
            </button>
          </div>
          <p role="status" className="mt-3 text-sm font-semibold text-brand">
            {notice}
          </p>
        </form>

        <aside className="rounded-xl border-2 border-ink bg-hero p-5 shadow-hard text-hero-foreground sm:p-6">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-brand">
            One event platform
          </p>
          <h3 className="mt-2 text-4xl">Play stays on Pickleballapp.app</h3>
          <p className="mt-3 text-sm text-hero-muted">
            Recruitment follow-ups belong on this board. Once an event is underway, the tour uses
            Pickleballapp.app for:
          </p>
          <ul className="mt-5 space-y-3">
            {["Scoring", "Tournament operations", "Event registration"].map((item) => (
              <li key={item} className="flex items-center gap-3 font-semibold">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={REGISTRATION_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-ink bg-brand px-5 text-sm font-bold text-brand-foreground transition-opacity hover:opacity-90"
          >
            Open Pickleballapp.app
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        </aside>
      </div>

      <div className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-primary">
              Follow every lead
            </p>
            <h3 className="mt-2 text-4xl">Recruitment activity</h3>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            Sample entries plus anything added in this session. Reloading restores the samples.
          </p>
        </div>

        <dl className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          {ROLE_ORDER.map((role) => {
            const meta = ROLE_META[role];
            const Icon = meta.icon;
            const count = entries.filter((entry) => entry.roles.includes(role)).length;
            return (
              <div
                key={role}
                className="min-w-0 rounded-xl border-2 border-ink bg-card p-3 text-card-foreground sm:p-4"
              >
                <dt className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground sm:text-sm">
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{meta.plural}</span>
                </dt>
                <dd className="mt-1 font-mono text-2xl font-bold tabular-nums sm:text-3xl">
                  {count}
                </dd>
              </div>
            );
          })}
        </dl>
        <p className="mt-2 text-xs text-muted-foreground">
          Totals overlap when a person chooses more than one role.
        </p>

        <Segmented
          label="Filter recruitment activity"
          value={filter}
          onChange={setFilter}
          scroll
          className="mt-5"
          options={[
            { value: "all", label: `All (${entries.length})` },
            { value: "player", label: "Players" },
            { value: "director", label: "Directors" },
            { value: "facility", label: "Facilities" },
          ]}
        />

        <ul className="mt-4 grid gap-3 lg:grid-cols-2">
          {visibleEntries.map((entry) => (
            <li
              key={entry.id}
              className="rounded-xl border-2 border-ink bg-card p-4 shadow-hard text-card-foreground"
            >
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-display text-3xl font-normal uppercase">{entry.name}</h4>
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[0.6875rem] font-bold text-muted-foreground">
                      {entry.sample ? "Sample" : "This session"}
                    </span>
                  </div>
                  <p className="mt-1 flex items-start gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                    {entry.location}
                  </p>
                </div>
                <select
                  aria-label={`Recruitment status for ${entry.name}`}
                  value={entry.status}
                  onChange={(event) =>
                    updateStatus(entry.id, event.target.value as RecruitmentStatus)
                  }
                  className="min-h-10 max-w-32 rounded-full border-2 border-ink bg-background px-2 text-xs font-bold"
                >
                  {STATUSES.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {entry.roles.map((role) => (
                  <RoleBadge key={role} role={role} />
                ))}
              </div>
              <ul className="mt-3 space-y-1 text-sm font-semibold">
                {entry.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              {entry.notes && <p className="mt-2 text-sm text-muted-foreground">{entry.notes}</p>}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
                <a
                  href={`mailto:${entry.email}`}
                  className="inline-flex min-h-8 items-center gap-1.5 rounded-md font-semibold hover:text-foreground"
                >
                  <Mail className="size-3.5" aria-hidden="true" />
                  Email contact
                </a>
                <span className="font-mono">{entry.activity}</span>
              </div>
            </li>
          ))}
        </ul>
        {visibleEntries.length === 0 && (
          <p className="mt-4 rounded-xl border-2 border-dashed border-ink p-6 text-center text-sm text-muted-foreground">
            No recruitment activity for this role yet.
          </p>
        )}
      </div>
    </Section>
  );
}
