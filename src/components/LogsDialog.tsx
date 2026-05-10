import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import LogsPanel from "@/components/site/LogsPanel";

interface Props {
  siteId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function LogsDialog({ siteId, open, onOpenChange }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl w-[calc(100vw-2rem)] sm:w-full">
        <DialogHeader>
          <DialogTitle>Deployments</DialogTitle>
          <DialogDescription>Live build logs and rollback history.</DialogDescription>
        </DialogHeader>
        {siteId && <LogsPanel siteId={siteId} embedded />}
      </DialogContent>
    </Dialog>
  );
}
