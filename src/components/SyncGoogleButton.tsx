"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { syncGoogleReviewsAction } from "@/app/actions/company-actions";

interface SyncGoogleButtonProps {
  companyId: string;
}

export function SyncGoogleButton({ companyId }: SyncGoogleButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSync() {
    setLoading(true);
    setMessage("");

    const result = await syncGoogleReviewsAction(companyId);

    if (result.error) {
      setMessage(result.error);
    } else {
      setMessage("Opinie zsynchronizowane.");
      router.refresh();
    }

    setLoading(false);
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleSync}
        disabled={loading}
        className="border border-fertix-border px-3 py-1.5 text-xs transition-colors hover:border-fertix-black disabled:opacity-50"
      >
        {loading ? "Synchronizuję…" : "↻ Odśwież opinie Google"}
      </button>
      {message && (
        <p className="mt-2 text-xs text-fertix-muted">{message}</p>
      )}
    </div>
  );
}
