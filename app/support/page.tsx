import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Support — Sweatbuds",
  description:
    "Answers to common questions about Sweatbuds, plus how to reach us for help or feedback.",
};

const SUPPORT_EMAIL = "support@sweatbuds.com";
const DISCORD_URL = "https://discord.gg/ETnxDKjm4Z";

const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: "What is Sweatbuds?",
    a: (
      <p>
        Sweatbuds is a couples fitness accountability app. You and your
        partner set a weekly workout goal, log workouts with a quick
        post-workout photo, and keep each other on track with streaks and fun
        wagers.
      </p>
    ),
  },
  {
    q: "How do I connect with my partner?",
    a: (
      <p>
        After creating your account, invite your partner from inside the app.
        Once they accept, you&rsquo;ll be linked and can see each
        other&rsquo;s workouts, streaks, and wagers.
      </p>
    ),
  },
  {
    q: "How do I log a workout?",
    a: (
      <p>
        After you work out, snap a post-workout photo in the app. It&rsquo;s
        logged toward your weekly goal and sent straight to your partner.
      </p>
    ),
  },
  {
    q: "How does the home-screen widget work?",
    a: (
      <p>
        Add the Sweatbuds widget to your iPhone home screen by long-pressing
        an empty area, tapping the <strong>+</strong> button, and choosing
        Sweatbuds. Your partner&rsquo;s latest workout photo will show up there
        automatically. If it isn&rsquo;t updating, try opening the app once
        and making sure Background App Refresh is enabled.
      </p>
    ),
  },
  {
    q: "What are weekly rules and wagers?",
    a: (
      <p>
        Weekly rules set how many workouts each of you commits to per week.
        Wagers are the fun stakes you agree on if someone falls short, like a
        coffee run, a romantic favor, or a custom reward of your choice. When
        a wager is owed, you can redeem it in the app.
      </p>
    ),
  },
  {
    q: "Who can see my workout photos?",
    a: (
      <p>
        Your photos are only shared with your connected partner. We never sell
        or publicly share your images. See our{" "}
        <Link href="/privacy" className="text-brand hover:underline">
          Privacy Policy
        </Link>{" "}
        for details.
      </p>
    ),
  },
  {
    q: "How do I manage or cancel my subscription?",
    a: (
      <p>
        Subscriptions are billed through Apple. To manage or cancel, open the
        iPhone <strong>Settings</strong> app, tap your name, then{" "}
        <strong>Subscriptions</strong>, and select Sweatbuds. If you&rsquo;re
        on a free trial, cancel at least 24 hours before it ends to avoid
        being charged.
      </p>
    ),
  },
  {
    q: "I'm not getting notifications. What should I do?",
    a: (
      <p>
        Open the iPhone <strong>Settings</strong> app, go to{" "}
        <strong>Notifications → Sweatbuds</strong>, and make sure{" "}
        <strong>Allow Notifications</strong> is turned on. Also check that
        Focus modes aren&rsquo;t silencing the app.
      </p>
    ),
  },
];

export default function SupportPage() {
  return (
    <main className="min-h-screen px-6 sm:px-10 lg:px-16 pt-12 sm:pt-16 pb-24">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-3 mb-10 group">
          <div className="w-10 h-10 rounded-xl overflow-hidden shadow-sm">
            <Image
              src="/app-icon.png"
              alt="Sweatbuds app icon"
              width={80}
              height={80}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-ink group-hover:opacity-80 transition">
            Sweatbuds
          </span>
        </Link>

        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-ink">
          Support
        </h1>
        <p className="mt-3 text-lg text-muted">
          Questions, bugs, or ideas? We&rsquo;re here to help.
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ContactCard
            href={`mailto:${SUPPORT_EMAIL}`}
            icon={<EmailIcon />}
            iconClassName="bg-brand text-white"
            title="Email us"
            detail={SUPPORT_EMAIL}
            note="We usually reply within 1–2 business days."
          />
          <ContactCard
            href={DISCORD_URL}
            external
            icon={<DiscordIcon />}
            iconClassName="bg-[#5865F2] text-white"
            title="Join our Discord"
            detail="Sweatbuds community"
            note="Get help and share feedback with the team."
          />
        </div>

        <h2 className="mt-16 text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
          Frequently asked questions
        </h2>

        <div className="mt-6 divide-y divide-black/5 border-y border-black/5">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {q}
                <span
                  aria-hidden
                  className="shrink-0 text-2xl leading-none text-muted transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="mt-3 space-y-3 text-muted leading-relaxed">
                {a}
              </div>
            </details>
          ))}
        </div>

        <p className="mt-12 text-muted">
          Still stuck? Reach out at{" "}
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="text-brand hover:underline"
          >
            {SUPPORT_EMAIL}
          </a>{" "}
          or{" "}
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand hover:underline"
          >
            hop into our Discord
          </a>
          . We read every message and love hearing your feedback.
        </p>

        <div className="mt-16 pt-8 border-t border-black/5">
          <Link href="/" className="text-muted hover:text-ink transition">
            ← Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}

function ContactCard({
  href,
  icon,
  iconClassName,
  title,
  detail,
  note,
  external,
}: {
  href: string;
  icon: React.ReactNode;
  iconClassName: string;
  title: string;
  detail: string;
  note: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex h-full flex-col items-center text-center rounded-2xl bg-white p-6 sm:p-8 shadow-sm ring-1 ring-black/5 hover:ring-brand/40 transition"
    >
      <div
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${iconClassName}`}
      >
        {icon}
      </div>
      <div className="mt-4 min-w-0">
        <div className="text-lg font-extrabold text-ink">{title}</div>
        <div className="mt-1 font-semibold text-ink break-all">{detail}</div>
        <p className="mt-2 text-sm text-muted">{note}</p>
      </div>
    </a>
  );
}

function EmailIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      width="26"
      height="26"
      fill="currentColor"
    >
      <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
      <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
    </svg>
  );
}

function DiscordIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      width="26"
      height="26"
      fill="currentColor"
    >
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}
