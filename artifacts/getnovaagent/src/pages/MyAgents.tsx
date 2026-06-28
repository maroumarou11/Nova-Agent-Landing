import DashboardLayout from "@/components/dashboard/DashboardLayout";
import Sidebar from "@/components/dashboard/Sidebar";
import MyAgentsMain from "@/components/agents/MyAgentsMain";

export default function MyAgents() {
  return (
    <DashboardLayout>
      <Sidebar />
      <MyAgentsMain />
    </DashboardLayout>
  );
}