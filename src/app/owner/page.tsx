"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function OwnerIndex() {
    const router = useRouter();

    useEffect(() => {
        async function checkStatus() {
            const { data: { user } } = await supabase.auth.getUser();

            if (!user) {
                router.push('/auth');
                return;
            }

            // Logic: If user exists, we'd normally check if they've completed onboarding.
            // For now, we redirect to dashboard to let them explore, 
            // but IRL we'd guard this based on a 'profile_completed' flag.
            router.push('/owner/dashboard');
        }

        checkStatus();
    }, [router]);

    return (
        <div className="min-h-screen flex items-center justify-center font-black text-primary-600 animate-pulse text-2xl tracking-[0.5em]">
            AURA SECURE...
        </div>
    );
}
