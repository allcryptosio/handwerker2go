import Link from "next/link";
import { signInWithGoogle } from "@/lib/actions/auth-actions";

/** "Mit Google fortfahren" samt AGB-Hinweis (neue Konten über Google stimmen damit den AGB zu). */
export function GoogleButton({ next }: { next?: string }) {
  return (
    <div className="flex flex-col gap-3">
      <form action={signInWithGoogle}>
        {next && <input type="hidden" name="weiter" value={next} />}
        <button type="submit"
          className="flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full border-2 border-brand-dark bg-white px-5 text-[16px] font-bold text-ink shadow-[0_3px_0_var(--color-brand-dark)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[0_1px_0_var(--color-brand-dark)]">
          <svg aria-hidden width="20" height="20" viewBox="0 0 48 48">
            <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
            <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
            <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
            <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
          </svg>
          Mit Google fortfahren
        </button>
      </form>
      <p className="text-center text-[13px] leading-snug text-muted">
        Ist noch kein Konto da, legen wir ein Kundenkonto an. Damit stimmst du den <Link href="/agb" className="underline">AGB</Link> zu und hast die{" "}
        <Link href="/datenschutz" className="underline">Datenschutzerklärung</Link> gelesen.
      </p>
      <div className="flex items-center gap-3 text-[13px] font-semibold text-muted" aria-hidden>
        <span className="h-px flex-1 bg-line-strong" />oder mit E-Mail<span className="h-px flex-1 bg-line-strong" />
      </div>
    </div>
  );
}
