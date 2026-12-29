import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Gauge,
  LayoutDashboard,
  MessageSquare,
} from 'lucide-react';
import { COCKPIT_ITEMS } from '../../content/cockpitItems';
import { LESSONS } from '../../content/lessons';
import { SLANG_TERMS } from '../../content/glossary';
import { useAcademy } from '../../store/useAcademyStore';
import { SlangChip, TarushiAvatar } from '../../components/Tarushi/TarushiUI';
import { Badge } from '../../components/ui/Primitives';

/**
 * Briefing Room landing view.
 * Prioritizes launching directly into the Interactive 3D Cockpit and surfaces
 * every module cleanly with zero generic SaaS bloat.
 */
export const HomeView: React.FC = () => {
  const { state, navigate } = useAcademy();
  const featuredSlang = SLANG_TERMS.slice(0, 5);

  return (
    <div className="deck-grid-bg min-h-screen px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Hero Briefing Panel */}
        <section className="relative overflow-hidden rounded-2xl border border-[#2d415f] bg-[#0d1626] p-6 sm:p-9">
          <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_0.9fr]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="amber" mono>
                  AIRBUS A380 EDU DECK
                </Badge>
                <Badge tone="cyan" mono>
                  3D INTERACTIVE
                </Badge>
              </div>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Step inside the flight deck of a <span className="text-amber-400">Super</span>.
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Learn how the Airbus A380 flies and why its systems work through an interactive 3D
                cockpit, bite-sized lessons, simplified flight scenarios, and real pilot slang
                explained in context—all coached by Tarushi.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('cockpit')}
                  className="font-instrument inline-flex items-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-950 transition hover:bg-amber-400"
                >
                  <Gauge className="h-4 w-4" />
                  <span>Enter 3D Cockpit</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('school')}
                  className="font-instrument inline-flex items-center gap-2 rounded-md border border-[#324a6b] bg-[#142136] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-100 transition hover:border-sky-400/60"
                >
                  <BookOpen className="h-4 w-4 text-sky-400" />
                  <span>Start Flight School</span>
                </button>
              </div>

              <p className="mt-5 text-[11px] text-slate-400">
                Educational use only — simplified systems &amp; illustrative readouts. Provides no
                real Airbus operating procedures or flight qualification.
              </p>
            </div>

            {/* Tarushi Instructor Card */}
            <div className="rounded-xl border border-[#2c4260] bg-[#111d30] p-5">
              <div className="flex items-center gap-4">
                <TarushiAvatar size="xl" mood="happy" showBadge />
                <div>
                  <div className="font-instrument text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-400">
                    Your Instructor
                  </div>
                  <div className="text-xl font-semibold text-white">Tarushi</div>
                  <p className="mt-1 text-xs text-slate-400">
                    Airplanes, basketball metaphors, zero ego.
                  </p>
                </div>
              </div>
              <p className="mt-4 rounded-lg border border-[#24354e] bg-[#0a1220] p-3.5 text-xs leading-relaxed text-slate-200">
                “No textbook snooze-fests here! Start by clicking around the 3D cockpit—I’ll decode
                every glowing screen, help you play defense on crosswinds, and celebrate your first
                greaser touchdown.”
              </p>
              <button
                type="button"
                onClick={() => navigate('instructor')}
                className="font-instrument mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-300 transition hover:bg-amber-500/20"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>Chat with Tarushi</span>
              </button>
            </div>
          </div>
        </section>

        {/* Core Modules Grid */}
        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <ModuleTile
            icon={Gauge}
            accent="amber"
            tag="PRIORITY · 3D"
            title="Interactive Cockpit"
            desc={`Orbit 7 flight-deck zones, inspect ${COCKPIT_ITEMS.length} live controls, and explore the Overhead Panel.`}
            stat={`${state.inspectedCockpitItems.length}/${COCKPIT_ITEMS.length} inspected`}
            onClick={() => navigate('cockpit')}
          />
          <ModuleTile
            icon={BookOpen}
            accent="cyan"
            tag="6 MODULES"
            title="Flight School"
            desc="Ordered lessons on aerodynamics, glass displays, systems, weather, radio talk, and CRM."
            stat={`${state.completedLessons.length}/${LESSONS.length} done`}
            onClick={() => navigate('school')}
          />
          <ModuleTile
            icon={Compass}
            accent="green"
            tag="4 SCENARIOS"
            title="Flight Simulation"
            desc="Fly simplified exterior views, adjustable weather, crosswind crab angles, and glide drills."
            stat={`${state.completedScenarios.length} cleared`}
            onClick={() => navigate('simulation')}
          />
          <ModuleTile
            icon={LayoutDashboard}
            accent="slate"
            tag="PERSISTED"
            title="Student Dashboard"
            desc="Monitor quiz scores, unlock achievement badges, and review your flight-deck history."
            stat={`${state.unlockedAchievements.length} badges`}
            onClick={() => navigate('dashboard')}
          />
        </section>

        {/* Interactive Slang Preview Bar */}
        <section className="rounded-xl border border-[#24354e] bg-[#0f1928] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="font-instrument text-[10px] font-semibold uppercase tracking-widest text-amber-400">
                Learn Real Pilot Lingo
              </div>
              <p className="mt-0.5 text-xs text-slate-400">
                Tap any chip to see what it means right away—slang is always explained in context.
              </p>
            </div>
          </div>
          <div className="mt-3.5 flex flex-wrap gap-2">
            {featuredSlang.map((s) => (
              <SlangChip key={s.id} termId={s.id} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

const ModuleTile: React.FC<{
  icon: React.ComponentType<{ className?: string }>;
  accent: 'amber' | 'cyan' | 'green' | 'slate';
  tag: string;
  title: string;
  desc: string;
  stat: string;
  onClick: () => void;
}> = ({ icon: Icon, accent, tag, title, desc, stat, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="group flex flex-col rounded-xl border border-[#24354e] bg-[#101a2a] p-5 text-left transition hover:border-amber-500/50 hover:bg-[#142136]"
  >
    <div className="flex items-center justify-between">
      <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[#2f425e] bg-[#172438]">
        <Icon className="h-4 w-4 text-amber-400" />
      </div>
      <Badge tone={accent} mono>
        {tag}
      </Badge>
    </div>
    <h2 className="mt-4 text-base font-semibold text-white group-hover:text-amber-200">
      {title}
    </h2>
    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-400">{desc}</p>
    <div className="font-instrument mt-4 flex items-center justify-between border-t border-[#203048] pt-3 text-[11px] text-slate-300">
      <span>{stat}</span>
      <span className="text-amber-400">Open →</span>
    </div>
  </button>
);
