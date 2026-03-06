"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Loader2, CheckCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
    appId: string;
    currentStatus: string;
    newStatus: "shortlisted" | "rejected";
    label: string;
    icon: "check" | "x";
}

export default function UpdateStatusButton({ appId, currentStatus, newStatus, label, icon }: Props) {
    const router = useRouter();
    const supabase = createClient();
    const [loading, setLoading] = useState(false);

    const isActive = currentStatus === newStatus;

    async function update() {
        if (isActive) return;
        setLoading(true);
        await supabase.from("applications").update({ status: newStatus }).eq("id", appId);
        setLoading(false);
        router.refresh();
    }

    const config = {
        check: {
            active: "text-green-400 bg-green-400/15 border-green-500/40",
            inactive: "text-gray-400 bg-white/3 border-indigo-900/30 hover:text-green-400 hover:bg-green-400/10 hover:border-green-500/40",
        },
        x: {
            active: "text-red-400 bg-red-400/15 border-red-500/40",
            inactive: "text-gray-400 bg-white/3 border-indigo-900/30 hover:text-red-400 hover:bg-red-400/10 hover:border-red-500/40",
        },
    };

    return (
        <button
            onClick={update}
            disabled={loading || isActive}
            className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all",
                isActive ? config[icon].active : config[icon].inactive
            )}
        >
            {loading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : icon === "check" ? (
                <CheckCircle className="w-3.5 h-3.5" />
            ) : (
                <XCircle className="w-3.5 h-3.5" />
            )}
            {label}
        </button>
    );
}
