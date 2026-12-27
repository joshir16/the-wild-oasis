import DashboardFilter from "../features/dashboard/DashboardFilter";
import DashboardLayout from "../features/dashboard/DashboardLayout";

export default function Dashboard() {
  return (
    <>
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-semibold leading-snug">Dashboard</h1>
        <DashboardFilter />
      </div>
      <DashboardLayout />
    </>
  );
}
