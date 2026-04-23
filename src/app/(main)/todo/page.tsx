import Link from "next/link";
import { redirect } from "next/navigation";
import { ListChecks } from "lucide-react";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import TodoExplorer from "@/components/TodoExplorer";

export default async function TodoPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <ListChecks className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            My Treks
          </h1>
          <p className="text-muted">
            Your dream destinations on the map — pick a state to mark summits
            off.
          </p>
        </div>
      </div>

      <TodoExplorer />

      <p className="text-xs text-muted mt-6 text-center">
        Want to add more? <Link href="/explore" className="text-primary">Browse the map</Link>.
      </p>
    </div>
  );
}
