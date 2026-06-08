import { CalendarDays, CheckCircle2, CircleHelp, Flame, Trophy, Users } from "lucide-react";
import ResultCardMockup from "@/components/ResultCardMockup";

type PhoneMockupProps = {
  variant: "video" | "season" | "modes" | "challenge" | "result";
  className?: string;
};

const modeTiles = [
  { title: "Daily Five", tag: "5 Today", bg: "bg-[#FFE69A]", icon: CalendarDays },
  { title: "Combined 11", tag: "4-3-3", bg: "bg-[#F5F1E8]", icon: Users },
  { title: "Fact Check", tag: "Facts", bg: "bg-[#DDF4DC]", icon: CheckCircle2 },
  { title: "Who Am I?", tag: "Clues", bg: "bg-[#F4EFE4]", icon: CircleHelp },
  { title: "Versus", tag: "Duels", bg: "bg-[#CFE9F8]", icon: Trophy },
  { title: "Hot Takes", tag: "Takes", bg: "bg-[#FFD9CA]", icon: Flame }
];

function SeasonScreen() {
  return (
    <div className="phone-screen p-4 pt-10">
      <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
        <span className="font-display text-sm font-black uppercase">Ball Knowledge</span>
        <span className="rounded-full border border-line px-3 py-1 text-xs font-black text-yellow">?</span>
      </div>
      <div className="pitch-card rounded-2xl p-5">
        <div className="relative z-10">
          <p className="text-xs font-black uppercase text-muted">Competitive</p>
          <h3 className="mt-3 font-display text-5xl font-black uppercase leading-[0.9] text-cream">
            Continue Weekly Season
          </h3>
          <p className="mt-4 max-w-[16rem] text-lg font-black leading-tight text-cream/72">
            Your best 5 Rush scores this week decide your table position.
          </p>
          <div className="mt-6 rounded-xl border border-yellow/30 bg-cream/8 p-4">
            <p className="text-xl font-black text-yellow">Grassroots</p>
            <p className="mt-2 text-sm font-black text-cream/70">Weekly Season 1 / Best 1/5</p>
            <p className="text-sm font-black text-cream/70">Position 26/100 / 2740 pts</p>
          </div>
          <div className="mt-5 inline-flex flex-col rounded-lg border border-yellow/35 bg-yellow/10 px-5 py-3 text-center">
            <span className="text-xs font-black uppercase text-muted">Rush</span>
            <span className="font-display text-4xl font-black text-yellow">60</span>
          </div>
        </div>
      </div>
      <p className="mt-5 text-sm font-black uppercase text-muted">Core Modes</p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {modeTiles.slice(0, 2).map((tile) => (
          <div className={`mode-tile ${tile.bg}`} key={tile.title}>
            <span className="rounded-full bg-white/70 px-3 py-1 text-[0.65rem] font-black uppercase">{tile.tag}</span>
            <h4 className="mt-8 font-display text-2xl font-black uppercase leading-none">{tile.title}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}

function ModesScreen() {
  return (
    <div className="phone-screen p-4 pt-10">
      <p className="mb-3 text-sm font-black uppercase text-muted">Core Modes</p>
      <div className="grid grid-cols-2 gap-3">
        {modeTiles.map((tile) => {
          const Icon = tile.icon;
          return (
            <div className={`mode-tile ${tile.bg}`} key={tile.title}>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-white/70 px-3 py-1 text-[0.65rem] font-black uppercase">{tile.tag}</span>
                <Icon size={22} aria-hidden />
              </div>
              <h4 className="mt-8 font-display text-2xl font-black uppercase leading-none">{tile.title}</h4>
              <p className="mt-3 text-sm text-navy/70">
                {tile.title === "Daily Five" ? "daily questions" : tile.title === "Hot Takes" ? "rate opinions" : "challenge mode"}
              </p>
            </div>
          );
        })}
      </div>
      <div className="mt-4 rounded-xl border border-yellow/20 bg-[#06452F] p-4">
        <p className="text-xs font-black uppercase text-yellow">Extra Time by Ball Knowledge</p>
        <p className="mt-2 font-black leading-tight text-cream">Football games for mates. One phone, no setup.</p>
      </div>
    </div>
  );
}

function ChallengeScreen() {
  return (
    <div className="phone-screen flex flex-col p-4 pt-10">
      <div className="rounded-2xl border border-teal/30 bg-teal/10 p-4">
        <p className="text-xs font-black uppercase text-teal">Rush 60</p>
        <h3 className="mt-3 font-display text-5xl font-black uppercase leading-none text-cream">
          42 seconds left
        </h3>
      </div>
      <div className="mt-4 rounded-2xl border border-line bg-card p-4">
        <p className="text-sm font-black uppercase text-muted">Question 7</p>
        <h4 className="mt-3 text-2xl font-black leading-tight text-cream">
          Which club did Jude Bellingham leave before joining Real Madrid?
        </h4>
      </div>
      <div className="mt-4 grid gap-3">
        {["Borussia Dortmund", "Bayern Munich", "RB Leipzig", "Schalke"].map((answer, index) => (
          <div
            className={`rounded-xl border px-4 py-3 font-black ${
              index === 0 ? "border-pitch bg-pitch/18 text-pitch" : "border-line bg-cream/5 text-cream"
            }`}
            key={answer}
          >
            {answer}
          </div>
        ))}
      </div>
      <div className="mt-auto rounded-xl bg-yellow px-4 py-3 text-center font-display text-xl font-black uppercase text-navy">
        Score 2740
      </div>
    </div>
  );
}

function VideoScreen() {
  return (
    <div className="phone-screen bg-black">
      <video
        className="h-full w-full object-cover"
        src="/media/ball-knowledge-preview.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-label="Ball Knowledge beta app preview recording"
      />
    </div>
  );
}

export default function PhoneMockup({ variant, className = "" }: PhoneMockupProps) {
  const content = {
    video: <VideoScreen />,
    season: <SeasonScreen />,
    modes: <ModesScreen />,
    challenge: <ChallengeScreen />,
    result: (
      <div className="phone-screen flex items-center p-5 pt-10">
        <ResultCardMockup className="w-full" />
      </div>
    )
  }[variant];

  return <div className={`phone-frame ${className}`}>{content}</div>;
}
