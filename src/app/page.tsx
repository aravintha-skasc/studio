import { MainSidebar } from "@/components/dashboard/main-sidebar"
import { Header } from "@/components/dashboard/header"
import { DashboardTab } from "@/components/dashboard/dashboard-tab"
import { AlertsTab } from "@/components/dashboard/alerts-tab"
import { SettingsTab } from "@/components/dashboard/settings-tab"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LayoutDashboard, Bell, Settings as SettingsIcon } from 'lucide-react'


export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full bg-muted/40">
      <MainSidebar />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Tabs defaultValue="dashboard">
            <TabsList className="grid w-full grid-cols-3 md:w-auto md:inline-flex mb-6">
              <TabsTrigger value="dashboard">
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="alerts">
                <Bell className="mr-2 h-4 w-4" />
                Alerts
              </TabsTrigger>
              <TabsTrigger value="settings">
                <SettingsIcon className="mr-2 h-4 w-4" />
                Settings
              </TabsTrigger>
            </TabsList>
            <TabsContent value="dashboard" className="mt-4">
              <DashboardTab />
            </TabsContent>
            <TabsContent value="alerts" className="mt-4">
              <AlertsTab />
            </TabsContent>
            <TabsContent value="settings" className="mt-4">
              <SettingsTab />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
