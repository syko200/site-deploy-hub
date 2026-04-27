import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import SitesTable from "@/components/SitesTable";
import DeployForm from "@/components/DeployForm";
import { LogOut, Server, Plus } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const [deployOpen, setDeployOpen] = useState(false);

  return (
    <div className="flex h-screen flex-col bg-background">
      <header className="flex items-center justify-between gap-2 border-b bg-card/40 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-2">
          <Server className="h-5 w-5 flex-shrink-0 text-primary" />
          <h1 className="truncate text-base font-semibold tracking-tight">Deployments</h1>
        </div>
        <div className="flex items-center gap-1 sm:gap-3">
          <span className="hidden max-w-[160px] truncate text-sm text-muted-foreground sm:inline">
            {user?.email}
          </span>
          <Sheet open={deployOpen} onOpenChange={setDeployOpen}>
            <SheetTrigger asChild>
              <Button size="sm" className="lg:hidden">
                <Plus className="h-4 w-4 sm:mr-1.5" />
                <span className="hidden sm:inline">Deploy</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm overflow-y-auto p-0 sm:max-w-md">
              <DeployForm onDeployed={() => setDeployOpen(false)} />
            </SheetContent>
          </Sheet>
          <Button variant="ghost" size="sm" onClick={() => signOut()} aria-label="Sign out">
            <LogOut className="h-4 w-4 sm:mr-2" />
            <span className="hidden sm:inline">Sign out</span>
          </Button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="mb-5">
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Sites</h2>
            <p className="text-sm text-muted-foreground">All deployed environments and their current status.</p>
          </div>
          <SitesTable />
        </main>
        <div className="hidden lg:block">
          <DeployForm />
        </div>
      </div>
    </div>
  );
}