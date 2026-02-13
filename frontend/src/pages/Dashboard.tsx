import { Box, Typography, Grid, Select, MenuItem } from "@mui/material";
import { useEffect, useState } from "react";

import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import ReceiptIcon from "@mui/icons-material/Receipt";
import BalanceIcon from "@mui/icons-material/Balance";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import { CircularProgress, Backdrop } from "@mui/material";

import StatCard from "../components/StatCard";
import BarChart from "../components/BarChartCard";
import DonutChart from "../components/DonutChartCard";
import BarChartSalesCard from "../components/BarChartSalesCard";
import { getFilters } from "../api/filterApi";
import { getSalesDashboard } from "../api/salesApi";
import type { DashboardData, DashboardSummary } from "../util/types";

const formatDate = (dateString: string) => {
  const date = new Date(dateString);

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

interface Props {
  mode: "light" | "dark";
}

interface DateInfo {
  minDate: string;
  maxDate: string;
  dates: string[];
}
export default function Dashboard({ mode }: Props) {
  const [states, setStates] = useState<string[]>([]);
  const [summary, setSummary] = useState<DashboardSummary>({
    totalSales: 0,
    totalQuantity: 0,
    totalProfit: 0,
    averageDiscountPercent: 0,
  });
  const [dateInfoMap, setDateInfoMap] = useState<Record<string, DateInfo>>({});
  const [selectedState, setSelectedState] = useState<string>("");

  const [fromDate, setFromDate] = useState<string>("");
  const [toDate, setToDate] = useState<string>("");

  const [dashboardData, setDashboardData] = useState<DashboardData>({
    salesByCity: [],
    salesByProduct: [],
    salesByCategory: [],
    salesBySubCategory: [],
    salesBySegment: [],
  });

  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadFilters = async () => {
      try {
        const data = await getFilters();

        setStates(data.states);
        setDateInfoMap(data.dateInfoByState);

        const firstState = data.states[0];
        setSelectedState(firstState);

        const { minDate, maxDate } = data.dateInfoByState[firstState];

        setFromDate(minDate);
        setToDate(maxDate);
      } catch (error) {
        console.error("Failed to load filters");
      }
    };

    loadFilters();
  }, []);

  useEffect(() => {
    if (!selectedState || !fromDate || !toDate) return;

    const loadDashboard = async () => {
      try {
        setLoading(true);

        const data = await getSalesDashboard({
          state: selectedState,
          fromDate,
          toDate,
        });

        setSummary(data.summary);
        delete data.summary;
        setDashboardData(data);
      } catch (error) {
        console.error("Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [selectedState, fromDate, toDate]);

  const handleStateChange = (state: string) => {
    setSelectedState(state);

    const { minDate, maxDate } = dateInfoMap[state];

    setFromDate(minDate);
    setToDate(maxDate);
  };

  const availableDates = dateInfoMap[selectedState]?.dates || [];

  console.log(loading, "loadig");

  return (
    <Box>
      {loading && (
        <Backdrop
          open={loading}
          sx={{
            color: "#fff",
            zIndex: (theme) => theme.zIndex.drawer + 999,
          }}
        >
          <CircularProgress color="inherit" />
        </Backdrop>
      )}
      
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", lg: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", lg: "center" },
          gap: { xs: 2, lg: 0 },
          mb: 4,
        }}
      >
        <Typography variant="h5" fontWeight={600}>
          Sales Overview
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 3,
            width: { xs: "100%", lg: "auto" },
          }}
        >

          <Box sx={{ minWidth: { xs: "100%", sm: 220 } }}>
            <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
              Select a state
            </Typography>

            <Select
              fullWidth
              size="small"
              sx={{
                borderRadius: 1,
              }}
              value={selectedState}
              onChange={(e) => handleStateChange(e.target.value)}
            >
              {states.map((state) => (
                <MenuItem key={state} value={state}>
                  {state}
                </MenuItem>
              ))}
            </Select>
          </Box>
          <Box sx={{ minWidth: { xs: "100%", sm: 220 } }}>
            <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
              Select From date
            </Typography>

            <Select
              fullWidth
              size="small"
              sx={{
                borderRadius: 1,
              }}
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            >
              {availableDates.map((date: any) => (
                <MenuItem key={date} value={date}>
                  {formatDate(date)}
                </MenuItem>
              ))}
            </Select>
          </Box>

          <Box sx={{ minWidth: { xs: "100%", sm: 220 } }}>
            <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
              Select To date
            </Typography>

            <Select
              fullWidth
              size="small"
              sx={{
                borderRadius: 1,
              }}
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            >
              {availableDates.map((date: any) => (
                <MenuItem key={date} value={date}>
                  {formatDate(date)}
                </MenuItem>
              ))}
            </Select>
          </Box>
        </Box>
      </Box>

      <Grid container spacing={3} sx={{ width: "100%" }}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Total Sales"
            value={"$" + summary.totalSales}
            icon={<CurrencyRupeeIcon fontSize="inherit" />}
            iconBgColor="#e8f5e9"
            iconColor="#4caf50"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Quantity Sold"
            value={String(summary.totalQuantity)}
            icon={<ReceiptIcon fontSize="inherit" />}
            iconBgColor="#e3f2fd"
            iconColor="#2196f3"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Discount%"
            value={summary.averageDiscountPercent + "%"}
            icon={<BalanceIcon fontSize="inherit" />}
            iconBgColor="#fff3e0"
            iconColor="#f4a261"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Profit"
            value={"$" + summary.totalProfit}
            icon={<AccountBalanceWalletIcon fontSize="inherit" />}
            iconBgColor="#fdecea"
            iconColor="#e63946"
          />
        </Grid>
      </Grid>

      {/* Charts Row */}
      <Grid container spacing={3} mt={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <BarChart
            title="Sales by City"
            data={dashboardData?.salesByCity}
            dataKey="value"
            nameKey="name"
            mode={mode}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <BarChartSalesCard
            title="Sales by Products"
            data={dashboardData.salesByProduct}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <DonutChart
            title="Sales by Category"
            data={dashboardData.salesByCategory}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <BarChartSalesCard
            title="Sales by Sub Category"
            data={dashboardData.salesBySubCategory}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <DonutChart
            title="Sales by Segment"
            data={dashboardData.salesBySegment}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
