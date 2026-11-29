import Link from "next/link";
import policy from "./policy.json";
import "@/styles/policy.css";

export const metadata = {
    title: "My Subscriptions Privacy Policy | Hussein Shakir",
    description: "Privacy policy for the My Subscriptions subscription and expiry tracker application.",
};

export default function MySubsPrivacyPolicy() {
    return (
        <div className="policy-page">
            <main className="policy container section">
                <nav className="policy__nav" aria-label="Privacy policy navigation">
                    <Link href="/work">Back to my work</Link>
                    <a href="https://play.google.com/store/apps/details?id=smith.app.mysubs" target="_blank" rel="noopener noreferrer">
                        My Subscriptions on Google Play
                    </a>
                </nav>
                <p className="section__subtitle">My Subscriptions: subscriptions and expiry dates</p>
                <article className="policy__content" dangerouslySetInnerHTML={{ __html: policy }} />
            </main>
        </div>
    );
}
