"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PenLine } from "lucide-react";

/**
 * Global mobile floating "Apply for Job" button.
 * - Visible on all pages in mobile view (hidden on sm: and above).
 * - Hidden on /careers and /career so it doesn't duplicate the page's own button.
 */
export function FloatingCareerButton() {
    const pathname = usePathname();

    // Hide on the careers page — it has its own floating modal button
    if (pathname === "/careers" || pathname === "/career") return null;

    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 sm:hidden">
            <Link
                href="/careers"
                className="flex items-center gap-2.5 px-6 py-3.5 bg-[#0B65C6] hover:bg-blue-700 active:scale-95 text-white text-sm font-semibold rounded-full shadow-xl shadow-blue-600/40 transition-all duration-200 whitespace-nowrap"
            >
                <PenLine className="w-4 h-4 shrink-0" />
                <span>Apply for Job</span>
            </Link>
        </div>
    );
}
