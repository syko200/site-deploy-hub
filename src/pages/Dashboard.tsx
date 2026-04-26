import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import SitesTable from "@/components/SitesTable";
import DeployForm from "@/components/DeployForm";
import { LogOut, Server } from "lucide-react";

export default function Dashboard() {
  const { user, signOut } = useAuth();

  return (
    <div className="flex h-screen flex-col bg-background">
      <header className="flex items-center justify-between border-b bg-card/40 px-6 py-3">
        <div className="flex items-center gap-2">
          <Server className="h-5 w-5 text-primary" />
          <h1 className="text-base font-semibold tracking-tight">Deployments</h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">{user?.email}</span>
          <Button variant="ghost" size="sm" onClick={() => signOut()}>
            <LogOut className="mr-2 h-4 w-4" /> Sign out
          </Button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mb-5">
            <h2 className="text-2xl font-semibold tracking-tight">Sites</h2>
            <p className="text-sm text-muted-foreground">All deployed environments and their current status.</p>
          </div>
          <SitesTable />
        </main>
        <DeployForm />
      </div>
    </div>
  );
}