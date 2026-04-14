"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CheckCircle2, Plus, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase";

type Props = {
  spotSlug: string;
  stateSlug: string;
};

export default function AddToTrekList({ spotSlug, stateSlug }: Props) {
  const router = useRouter();
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [onList, setOnList] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(async ({ data }) => {
      const user = data.user;
      if (!user) {
        setAuthed(false);
        return;
      }
      setAuthed(true);
      const { data: todos } = await supabase
        .from("todos")
        .select("id")
        .eq("user_id", user.id)
        .eq("spot_slug", spotSlug)
        .maybeSingle();
      setOnList(!!todos);
    });
  }, [spotSlug]);

  const handleAdd = async () => {
    if (authed === false) {
      router.push("/auth/login");
      return;
    }
    setLoading(true);
    const supabase = createClient();
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      setLoading(false);
      router.push("/auth/login");
      return;
    }
    const { error } = await supabase.from("todos").insert({
      user_id: userData.user.id,
      spot_slug: spotSlug,
      state_slug: stateSlug,
    });
    setLoading(false);
    if (!error) {
      setOnList(true);
      router.refresh();
    }
  };

  if (onList) {
    return (
      <button
        disabled
        className="flex items-center gap-2 px-5 py-3 rounded-xl bg-success/15 text-success font-semibold border border-success/30"
      >
        <CheckCircle2 className="w-5 h-5" /> On your trek list
      </button>
    );
  }

  return (
    <button
      onClick={handleAdd}
      disabled={loading}
      className="flex items-center gap-2 px-5 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white font-semibold transition disabled:opacity-60"
    >
      {loading ? (
        <Loader2 className="w-5 h-5 animate-spin" />
      ) : (
        <Plus className="w-5 h-5" />
      )}
      Add to my treks
    </button>
  );
}
