import DashboardLayout from "@/components/dashboard/DashboardLayout";
import Sidebar from "@/components/dashboard/Sidebar";
import CreateAgentMain from "@/components/create-agent/CreateAgentMain";

export default function CreateAgent() {
  return (
    <DashboardLayout>
      <Sidebar />
      <CreateAgentMain />
    </DashboardLayout>
  );
}
