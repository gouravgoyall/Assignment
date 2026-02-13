import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import ChartContainer from "./ChartContainer";

interface Props {
  title: string;
  data: any[];
  dataKey: string;
  nameKey: string;
  mode:string
}

const COLORS = {
  primary: "#2E7BAA",
  barBg: "#d8e6eb",

};

export default function BarChartCard({ title, data, dataKey, nameKey,mode }: Props) {
  return (
    <ChartContainer title={title}>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} layout="vertical">
          {/* Light grid */}
          <CartesianGrid stroke="#f0f0f0" horizontal={false} />

          <XAxis
            type="number"
            tick={{ fill: mode == "light" ? "#000000" :"#ffffff", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            type="category"
            dataKey={nameKey}
            tick={{ fill: mode == "light" ? "#000000" :"#ffffff", fontSize: 13 }}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip />

          {/* Background bar */}
          <Bar
            dataKey={dataKey}
            fill={COLORS.primary}
            background={{ fill: COLORS.barBg }}
            radius={[0, 6, 6, 0]}
            barSize={18}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
