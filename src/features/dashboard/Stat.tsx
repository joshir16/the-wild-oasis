import type { ReactNode } from "react";

type StatColor = "blue" | "green" | "indigo" | "yellow";

type StatProps = {
  icon: ReactNode;
  title: string;
  value: string | number;
  color: StatColor;
};

const colorClasses: Record<StatColor, string> = {
  blue: "bg-(--color-blue-100) [&_svg]:text-(--color-blue-700)",
  green: "bg-(--color-green-100) [&_svg]:text-(--color-green-700)",
  indigo: "bg-(--color-indigo-100) [&_svg]:text-(--color-indigo-700)",
  yellow: "bg-(--color-yellow-100) [&_svg]:text-(--color-yellow-700)",
};

function Stat({ icon, title, value, color }: StatProps) {
  return (
    <div className="grid grid-cols-[4rem_1fr] grid-rows-[auto_auto] gap-x-4 gap-y-1 rounded-(--border-radius-md) border border-(--color-grey-100) bg-(--color-grey-0) p-4">
      <div
        className={`row-span-full flex aspect-square items-center justify-center rounded-full [&_svg]:size-8 ${colorClasses[color]}`}
      >
        {icon}
      </div>

      <h5 className="self-end text-xs font-semibold tracking-[0.4px] uppercase text-(--color-grey-500)">
        {title}
      </h5>

      <p className="text-2xl leading-none font-medium text-(--color-grey-700)">
        {value}
      </p>
    </div>
  );
}

export default Stat;
