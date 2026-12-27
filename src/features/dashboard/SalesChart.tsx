import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { eachDayOfInterval, format, isSameDay, subDays } from "date-fns";
import { useThemeContext } from "../context/themeContext";

type BookingSale = {
  created_at: string;
  totalPrice: number;
  extraPrice: number;
};

type SalesChartProps = {
  bookings?: BookingSale[];
  numDays: number;
};

export default function SalesChart({
  bookings = [],
  numDays,
}: SalesChartProps) {
  const { isDarkMode } = useThemeContext();

  const allDates = eachDayOfInterval({
    start: subDays(new Date(), numDays - 1),
    end: new Date(),
  });

  const data = allDates.map((date) => {
    const dayBookings = bookings.filter((booking) =>
      isSameDay(date, new Date(booking.created_at)),
    );

    return {
      label: format(date, "MMM dd"),
      totalSales: dayBookings.reduce((acc, cur) => acc + cur.totalPrice, 0),
      extrasSales: dayBookings.reduce(
        (acc, cur) => acc + (cur.extraPrice ?? cur?.extraPrice ?? 0),
        0,
      ),
    };
  });

  const colors = isDarkMode
    ? {
        totalSales: { stroke: "#4f46e5", fill: "#4f46e5" },
        extrasSales: { stroke: "#22c55e", fill: "#22c55e" },
        text: "var(--color-grey-700)",
        background: "var(--color-grey-0)",
      }
    : {
        totalSales: { stroke: "#4f46e5", fill: "#c7d2fe" },
        extrasSales: { stroke: "#16a34a", fill: "#dcfce7" },
        text: "var(--color-grey-700)",
        background: "var(--color-grey-0)",
      };

  const firstDate = allDates[0];
  const lastDate = allDates[allDates.length - 1];

  return (
    <div className="col-span-full flex flex-col gap-6 rounded-(--border-radius-md) border border-(--color-grey-100) bg-(--color-grey-0) p-8 [&_.recharts-cartesian-grid-horizontal_line]:stroke-(--color-grey-300) [&_.recharts-cartesian-grid-vertical_line]:stroke-(--color-grey-300)">
      <h2 className="text-xl font-semibold text-(--color-grey-700)">
        Sales from {format(firstDate, "MMM dd yyyy")} &mdash;{" "}
        {format(lastDate, "MMM dd yyyy")}
      </h2>

      <ResponsiveContainer height={300} width="100%">
        <AreaChart data={data}>
          <XAxis
            dataKey="label"
            tick={{ fill: colors.text }}
            tickLine={{ stroke: colors.text }}
          />
          <YAxis
            unit="₹"
            tick={{ fill: colors.text }}
            tickLine={{ stroke: colors.text }}
          />
          <CartesianGrid strokeDasharray="4" />
          <Tooltip
            contentStyle={{
              backgroundColor: colors.background,
              borderColor: "var(--color-grey-200)",
              borderRadius: "var(--border-radius-sm)",
            }}
          />
          <Area
            dataKey="totalSales"
            type="monotone"
            stroke={colors.totalSales.stroke}
            fill={colors.totalSales.fill}
            strokeWidth={2}
            name="Total sales"
            unit="₹"
          />
          <Area
            dataKey="extrasSales"
            type="monotone"
            stroke={colors.extrasSales.stroke}
            fill={colors.extrasSales.fill}
            strokeWidth={2}
            name="Extras sales"
            unit="₹"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
