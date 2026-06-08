import { Share2, Trophy } from "lucide-react";

type ResultCardMockupProps = {
  className?: string;
};

export default function ResultCardMockup({ className = "" }: ResultCardMockupProps) {
  return (
    <div className={`rounded-2xl border border-yellow/30 bg-[#07131B] p-5 shadow-phone ${className}`}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase text-teal">Rush 60</p>
          <h3 className="mt-1 font-display text-4xl font-black uppercase leading-none text-cream">
            Promotion secured
          </h3>
        </div>
        <div className="grid h-12 w-12 place-items-center rounded-full bg-yellow text-navy">
          <Trophy size={25} aria-hidden />
        </div>
      </div>
      <div className="mt-5 rounded-xl border border-line bg-cream/5 p-4">
        <p className="text-xs font-black uppercase text-muted">Rank</p>
        <p className="mt-1 text-xl font-black text-yellow">Champions League Level</p>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        {[
          ["Score", "2740"],
          ["Correct", "14"],
          ["Streak", "6"]
        ].map(([label, value]) => (
          <div className="rounded-xl border border-line bg-cream/5 p-3" key={label}>
            <p className="text-[0.65rem] font-black uppercase text-muted">{label}</p>
            <p className="font-display text-2xl font-black text-cream">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-yellow px-4 py-3 font-black uppercase text-navy">
        <Share2 size={17} aria-hidden />
        Beat my score
      </div>
    </div>
  );
}
