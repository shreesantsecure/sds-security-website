/**
 * MaintenancePage
 *
 * Shown to ALL visitors when NEXT_PUBLIC_SITE_DISABLED === "true".
 *
 * To re-enable the site:
 *   1. Open  .env.local
 *   2. Change  NEXT_PUBLIC_SITE_DISABLED=true  →  NEXT_PUBLIC_SITE_DISABLED=false
 *   3. Restart the dev server (or redeploy in production).
 */
export default function MaintenancePage() {
    return (
        <html lang="en">
            <head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Site Temporarily Unavailable – SDS Security</title>
                {/* Prevent search engines from indexing the maintenance page */}
                <meta name="robots" content="noindex, nofollow" />
                <style>{`
                    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

                    body {
                        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
                                     Helvetica, Arial, sans-serif;
                    }

                    .maintenance-wrapper {
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        justify-content: center;
                        min-height: 100dvh;
                        background: #ffffff;
                        padding: 2rem;
                        text-align: center;
                    }

                    /* ── Warning triangle ── */
                    .warning-icon {
                        width: 96px;
                        height: 96px;
                        margin-bottom: 2rem;
                        color: #f59e0b;        /* amber-400 */
                        flex-shrink: 0;
                    }

                    /* ── Message ── */
                    .maintenance-message {
                        font-size: clamp(1.1rem, 2.5vw, 1.4rem);
                        font-weight: 500;
                        color: #111827;         /* near-black */
                        max-width: 480px;
                        line-height: 1.6;
                        letter-spacing: 0.01em;
                    }
                `}</style>
            </head>
            <body>
                <div className="maintenance-wrapper">
                    {/* ── Warning SVG (triangle with exclamation mark) ── */}
                    <svg
                        className="warning-icon"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                    >
                        <path
                            fillRule="evenodd"
                            d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z"
                            clipRule="evenodd"
                        />
                    </svg>

                    <p className="maintenance-message">
                        This website is temporarily disabled by the developer.
                    </p>
                </div>
            </body>
        </html>
    );
}
