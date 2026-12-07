/**
 * "Exklusiv für Frauen" pill. Not shown anywhere for now (owner asked to remove it, Dec 2026);
 * it used to sit on the hero and on /leistungen. Kept so it can be put back.
 */
export default function WomenOnlyBadge({ className = "" }: { className?: string }) {
    return (
        <p className={`rounded-full bg-olive px-8 py-3 sm:px-10 sm:py-3.5 text-small sm:text-lead font-semibold uppercase tracking-widest text-cream ${className}`}>
            Exklusiv für Frauen
        </p>
    );
}
