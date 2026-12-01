import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";
import { displayName, useAuthUser } from "@/lib/auth";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export const Route = createFileRoute("/app/account")({ component: Page });

function Page() {
  const user = useAuthUser();
  const navigate = useNavigate();
  async function deleteChats() {
    const { error } = await supabase.from("brainstorm_sessions").delete().eq("user_id", user!.id);
    if (error) toast.error("Could not delete your chats. Please try again."); else toast.success("Your chats were deleted.");
  }
  if (!user) return null;
  return (
    <div className="max-w-2xl px-5 py-8 md:px-8">
      <h1 className="text-3xl md:text-5xl">Account</h1>
      <dl className="mt-8 rounded-card border border-border bg-card p-6">
        <dt className="text-sm text-night-meta">Name</dt><dd className="mb-4 text-lg">{displayName(user)}</dd>
        <dt className="text-sm text-night-meta">Email</dt><dd className="text-lg">{user.email}</dd>
      </dl>
      <section className="mt-8 rounded-card border border-border bg-card p-6">
        <h2 className="text-xl">Your data</h2>
        <p className="mt-2 text-muted-foreground">Delete every saved chat with Zel, including plans and attached files linked to them. Service requests are kept so we can finish any work in progress. To delete your whole account, email us.</p>
        <AlertDialog>
          <AlertDialogTrigger asChild><Button variant="outline" className="mt-4 rounded-lg">Delete all my chats</Button></AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader><AlertDialogTitle>Delete all your chats?</AlertDialogTitle><AlertDialogDescription>This cannot be undone.</AlertDialogDescription></AlertDialogHeader>
            <AlertDialogFooter><AlertDialogCancel>Keep them</AlertDialogCancel><AlertDialogAction onClick={() => void deleteChats()}>Delete</AlertDialogAction></AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </section>
      <Button variant="outline" className="mt-8 rounded-lg" onClick={() => void supabase.auth.signOut().then(() => navigate({ to: "/" }))}>Sign out</Button>
    </div>
  );
}
