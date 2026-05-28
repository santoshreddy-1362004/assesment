import type { Difficulty } from "@/lib/types";

type DifficultyBadgeProps = {
  difficulty: Difficulty;
};

const styles: Record<Difficulty, string> = {
  Easy: "bg-[#dff3e6] text-[#247d4b]",
  Moderate: "bg-[#fff2d6] text-[#a36a00]",
  Hard: "bg-[#ffe0dd] text-[#b23b2b]",
};

export default function DifficultyBadge({ difficulty }: DifficultyBadgeProps) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${styles[difficulty]}`}>
      {difficulty}
    </span>
  );
}
