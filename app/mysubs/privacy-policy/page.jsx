import "@/styles/policy.css";
import "@/styles/privacy.css";

const EFFECTIVE_DATE = "November 29, 2026";
const CONTACT_EMAIL = "husseinshakir81@gmail.com";

export const metadata = {
    title: "My Subscriptions Privacy Policy | Hussein Shakir",
    description: "Privacy policy for My Subscriptions, an offline subscription and expiry tracker. No ads, no tracking, no internet.",
};

const permissions = [
    {
        name: "Notifications (POST_NOTIFICATIONS)",
        why: "To remind you before a subscription expires and on its expiry date.",
    },
    {
        name: "Run at startup (RECEIVE_BOOT_COMPLETED)",
        why: "To restore your scheduled reminders after the phone restarts.",
    },
    {
        name: "Vibration (VIBRATE)",
        why: "To vibrate when a reminder arrives, if your phone's settings allow it.",
    },
    {
        name: "Camera (CAMERA)",
        why: "Only when you choose to take a photo of a receipt. Picking an existing photo uses the system picker and needs no permission.",
    },
];

export default function MySubsPrivacyPage() {
    return (
        <div className="policy-page">
        <div className="privacy">

            <header className="privacy__header">
                <a href="/" className="privacy__back">
                    &larr; Back to portfolio
                </a>

                <div className="privacy__brand">
                    <img src="/assets/mysubs.png" alt="My Subscriptions app icon" className="privacy__icon" width={72} height={72} />
                    <div>
                        <h1 className="privacy__title">
                            My Subscriptions <span className="gradient-text">Privacy Policy</span>
                        </h1>
                        <p className="privacy__meta">Effective date: {EFFECTIVE_DATE}</p>
                    </div>
                </div>
            </header>

            <main className="privacy__content">
                <section className="privacy__summary glass-card">
                    <h2>The short version</h2>
                    <p>
                        My Subscriptions doesn&apos;t collect, share or sell any personal data. The app has no internet
                        permission, so it cannot send anything off your device. There are no ads, no analytics, no
                        crash reporting and no accounts.
                    </p>
                </section>

                <section className="privacy__section">
                    <h2>1. Who we are</h2>
                    <p>
                        My Subscriptions (package <code>smith.app.mysubs</code>) is an offline app for tracking
                        subscriptions and their expiry dates, developed by Hussein Shakir (&quot;we&quot;,
                        &quot;us&quot;). This policy explains how the app handles your information.
                    </p>
                </section>

                <section className="privacy__section">
                    <h2>2. Information we collect</h2>
                    <p>
                        <strong>None.</strong> We don&apos;t collect any personal or usage information. My
                        Subscriptions doesn&apos;t include any third-party SDKs for advertising, analytics, crash
                        reporting or tracking.
                    </p>
                </section>

                <section className="privacy__section">
                    <h2>3. Data stored on your device</h2>
                    <p>Everything you enter stays in the app&apos;s private storage on your device:</p>
                    <ul>
                        <li>Your subscriptions: name, category, start date, duration, expiry date and notes.</li>
                        <li>Receipt photos you choose to attach.</li>
                        <li>Your reminder settings and custom categories.</li>
                        <li>Your preferences, such as theme and language.</li>
                    </ul>
                    <p>
                        This data is not encrypted inside the app, so please don&apos;t store passwords or private keys
                        in notes. We never receive a copy of it. If you&apos;ve turned on Android&apos;s own device
                        backup, Android may include the app&apos;s data in that backup, under your Google account and
                        its settings. You can delete everything at any time by clearing the app&apos;s storage in
                        Android Settings or by uninstalling the app.
                    </p>
                </section>

                <section className="privacy__section">
                    <h2>4. Permissions</h2>
                    <p>My Subscriptions asks only for the permissions it needs:</p>
                    <ul className="privacy__permissions">
                        {permissions.map(({ name, why }) => (
                            <li key={name}>
                                <strong>{name}</strong>
                                <span>{why}</span>
                            </li>
                        ))}
                    </ul>
                    <p>
                        My Subscriptions does <strong>not</strong> request internet or network access. You can revoke
                        any permission in Android Settings; some features may then stop working.
                    </p>
                </section>

                <section className="privacy__section">
                    <h2>5. Links and sharing</h2>
                    <p>
                        The About screen has links to the developer&apos;s website, Telegram and Google Play. Tapping
                        one opens it in another app, which handles your data under its own policy. Sharing the app
                        sends only a short message with its Google Play link, through the app you pick.
                    </p>
                </section>

                <section className="privacy__section">
                    <h2>6. Sharing of information</h2>
                    <p>
                        We don&apos;t share any information with third parties, because we don&apos;t have any. Your
                        subscriptions and receipts stay on your phone.
                    </p>
                </section>

                <section className="privacy__section">
                    <h2>7. Children&apos;s privacy</h2>
                    <p>
                        My Subscriptions is suitable for all ages. Since the app collects no personal information, it
                        collects none from children either.
                    </p>
                </section>

                <section className="privacy__section">
                    <h2>8. Changes to this policy</h2>
                    <p>
                        If this policy changes, the updated version will be posted on this page with a new effective
                        date.
                    </p>
                </section>

                <section className="privacy__section">
                    <h2>9. Contact</h2>
                    <p>
                        Questions about this policy? Email{" "}
                        <a href={`mailto:${CONTACT_EMAIL}`} className="privacy__link">
                            {CONTACT_EMAIL}
                        </a>
                        .
                    </p>
                </section>
            </main>

            <footer className="privacy__footer">&copy; 2026 Hussein Shakir</footer>
        </div>
        </div>
    );
}
