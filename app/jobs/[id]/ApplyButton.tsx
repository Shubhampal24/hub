"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Loader2, CheckCircle, Send } from "lucide-react";
import Link from "next/link";

interface Props {
    jobId: string;
    userId: string | null;
    isPlayer: boolean;
    alreadyApplied: boolean;
}

export default function ApplyButton({ jobId, userId, isPlayer, alreadyApplied }: Props) {
    const router = useRouter();
    const supabase = createClient();
    const [applying, setApplying] = useState(false);
    const [applied, setApplied] = useState(alreadyApplied);
    const [coverLetter, setCoverLetter] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [error, setError] = useState("");

    if (!userId) {
        return (
            <Link href="/login" className="btn-primary w-full justify-center py-3">
                Sign in to Apply
            </Link>
        );
    }

    if (!isPlayer) {
        return (
            <p className="text-sm text-gray-500 text-center py-3">
                Only players can apply for jobs.
            </p>
        );
    }

    if (applied) {
        return (
            <div className="flex items-center justify-center gap-2 py-3 text-green-400 font-semibold text-sm">
                <CheckCircle className="w-5 h-5" /> Application Submitted!
            </div>
        );
    }

    async function handleApply() {
        setApplying(true); setError("");
        const { error: err } = await supabase.from("applications").insert({
            job_id: jobId,
            player_id: userId,
            cover_letter: coverLetter || null,
            status: "pending",
        });
        if (err) { setError(err.message); setApplying(false); return; }
        setApplied(true);
        setApplying(false);
        router.refresh();
    }

    return (
        <div className="space-y-3">
            {showForm ? (
                <>
                    <label className="label">Cover Letter (optional)</label>
                    <textarea
                        value={coverLetter}
                        onChange={e => setCoverLetter(e.target.value)}
                        rows={4}
                        placeholder="Tell the org why you're the right fit..."
                        className="input-field text-sm"
                    />
                    {error && <p className="text-red-400 text-xs">{error}</p>}
                    <button
                        onClick={handleApply}
                        disabled={applying}
                        className="btn-primary w-full justify-center py-3"
                    >
                        {applying ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Send className="w-4 h-4" /> Submit Application</>}
                    </button>
                    <button onClick={() => setShowForm(false)} className="w-full text-center text-xs text-gray-500 hover:text-gray-400 py-1">
                        Cancel
                    </button>
                </>
            ) : (
                <button onClick={() => setShowForm(true)} className="btn-primary w-full justify-center py-3">
                    <Send className="w-4 h-4" /> Apply for this Role
                </button>
            )}
        </div>
    );
}
