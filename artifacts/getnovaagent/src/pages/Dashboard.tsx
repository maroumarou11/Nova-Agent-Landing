import DashboardLayout from "@/components/dashboard/DashboardLayout";
import Sidebar from "@/components/dashboard/Sidebar";
import DashboardMain from "@/components/dashboard/DashboardMain";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <Sidebar />
      <DashboardMain />
    </DashboardLayout>
  );
}