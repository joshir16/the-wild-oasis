import { Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useThemeContext } from "../context/themeContext";

type DurationDataItem = {
  duration: string;
  value: number;
  fill: string;
};

type Stay = {
  numNights: number;
};

type DurationChartProps = {
  confirmedStays?: Stay[];
};

const startDataLight: DurationDataItem[] = [
  { duration: "1 night", value: 0, fill: "#ef4444" },
  { duration: "2 nights", value: 0, fill: "#f97316" },
  { duration: "3 nights", value: 0, fill: "#eab308" },
  { duration: "4-5 nights", value: 0, fill: "#84cc16" },
  { duration: "6-7 nights", value: 0, fill: "#22c55e" },
  { duration: "8-14 nights", value: 0, fill: "#14b8a6" },
  { duration: "15-21 nights", value: 0, fill: "#3b82f6" },
  { duration: "21+ nights", value: 0, fill: "#a855f7" },
];

const startDataDark: DurationDataItem[] = [
  { duration: "1 night", value: 0, fill: "#b91c1c" },
  { duration: "2 nights", value: 0, fill: "#c2410c" },
  { duration: "3 nights", value: 0, fill: "#a16207" },
  { duration: "4-5 nights", value: 0, fill: "#4d7c0f" },
  { duration: "6-7 nights", value: 0, fill: "#15803d" },
  { duration: "8-14 nights", value: 0, fill: "#0f766e" },
  { duration: "15-21 nights", value: 0, fill: "#1d4ed8" },
  { duration: "21+ nights", value: 0, fill: "#7e22ce" },
];

function prepareData(
  startData: DurationDataItem[],
  stays: Stay[],
): DurationDataItem[] {
  function incArrayValue(arr: DurationDataItem[], field: string) {
    return arr.map((obj) =>
      obj.duration === field ? { ...obj, value: obj.value + 1 } : obj,
    );
  }

  return stays
    .reduce<DurationDataItem[]>((arr, cur) => {
      const num = cur.numNights;
      if (num === 1) return incArrayValue(arr, "1 night");
      if (num === 2) return incArrayValue(arr, "2 nights");
      if (num === 3) return incArrayValue(arr, "3 nights");
      if (num === 4 || num === 5) return incArrayValue(arr, "4-5 nights");
      if (num === 6 || num === 7) return incArrayValue(arr, "6-7 nights");
      if (num >= 8 && num <= 14) return incArrayValue(arr, "8-14 nights");
      if (num >= 15 && num <= 21) return incArrayValue(arr, "15-21 nights");
      if (num > 21) return incArrayValue(arr, "21+ nights");
      return arr;
    }, startData)
    .filter((obj) => obj.value > 0);
}

export default function DurationChart({
  confirmedStays = [],
}: DurationChartProps) {
  const { isDarkMode } = useThemeContext();
  const startData = isDarkMode ? startDataDark : startDataLight;
  const data = prepareData(startData, confirmedStays);

  return (
    <div className="col-span-2 col-start-3 rounded-(--border-radius-md) border border-(--color-grey-100) bg-(--color-grey-0) px-8 py-6 [&_.recharts-pie-label-text]:font-semibold">
      <h2 className="mb-4 text-xl font-semibold text-(--color-grey-700)">
        Stay duration summary
      </h2>

      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={data}
            nameKey="duration"
            dataKey="value"
            innerRadius={85}
            outerRadius={110}
            cx="40%"
            cy="50%"
            paddingAngle={3}
            stroke="none"
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "var(--color-grey-0)",
              borderColor: "var(--color-grey-200)",
              borderRadius: "var(--border-radius-sm)",
            }}
            itemStyle={{ color: "var(--color-grey-700)" }}
          />

          <Legend
            verticalAlign="middle"
            align="right"
            layout="vertical"
            iconSize={15}
            iconType="circle"
            wrapperStyle={{ width: "30%" }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
