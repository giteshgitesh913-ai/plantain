import Link from "next/link";
import { redirect } from "next/navigation";
import { ListChecks } from "lucide-react";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import TrekList from "@/components/TrekList";

export default async function TodoPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <ListChecks className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            My Treks
          </h1>
          <p className="text-muted">
            Your personal trek bucket list — mark completed and upload summit
            photos.
          </p>
        </div>
      </div>

      <TrekList />

      <p className="text-xs text-muted mt-6 text-center">
        Want to add more? <Link href="/explore" className="text-primary">Browse the map</Link>.
      </p>
    </div>
  );
}
