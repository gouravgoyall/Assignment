import { Card, CardContent, Typography } from "@mui/material";
import { ReactNode } from "react";

interface Props {
  title: string;
  children: ReactNode;
}

export default function ChartContainer({ title, children }: Props) {
  return (
    <Card
      sx={{
        width: "100%",
        height: "100%",
        boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
      }}
    >
      <CardContent>
        <Typography variant="subtitle1" fontWeight={600} mb={2}>
          {title}
        </Typography>

        {children}
      </CardContent>
    </Card>
  );
}
