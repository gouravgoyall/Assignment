import { Box, Typography } from "@mui/material";
import ChartContainer from "./ChartContainer";

interface Item {
  name: string;
  value: number;
}

interface Props {
  title: string;
  data: Item[];
}

const COLORS = {
  fill: "#2E7BAA",
  background: "#d8e6eb",
  textMuted: "#6b7280",
};

export default function BarChartSalesCard({ title, data }: Props) {
  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <ChartContainer title={title}>
      
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <Typography variant="body2" fontWeight={600} color={COLORS.textMuted}>
          Product Name
        </Typography>

        <Typography variant="body2" fontWeight={600} color={COLORS.textMuted}>
          Sales in $
        </Typography>
      </Box>

      {/* Bars */}
      {data.map((item, index) => {
        const percentage = (item.value / maxValue) * 100;

        return (
          <Box key={index} sx={{ mb: 1.5 }}>
            <Box
              sx={{
                position: "relative",
                height: 28,
                backgroundColor: COLORS.background,
                borderRadius: 1,
                overflow: "hidden",
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  position: "absolute",
                  left: 10,
                  top: "50%",
                  transform: "translateY(-50%)",
                  fontSize: 13,
                  color:"#000000"
                }}
              >
                {item.name}
              </Typography>

              <Box
                sx={{
                  height: "100%",
                  width: "20%",
                  backgroundColor: COLORS.fill,
                  transition: "width 0.5s ease",
                  position: "absolute",
                  right: 0,
                }}
              />

              <Typography
                variant="body2"
                sx={{
                  position: "absolute",
                  right: 10,
                  top: "50%",
                  transform: "translateY(-50%)",
                  fontWeight: 600,
                }}
              >
                ${item.value}
              </Typography>
            </Box>
          </Box>
        );
      })}
    </ChartContainer>
  );
}
