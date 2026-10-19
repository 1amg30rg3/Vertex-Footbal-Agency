import { agencyLink } from '@/Support/agency';

const SEEN_KEY = 'agency-signature';

let printed = false;

/**
 * Sign the browser console once per visit. Call it from onMounted, which
 * only runs in the browser. The public layout remounts on every page visit,
 * so the module flag stops repeats within a page load and sessionStorage
 * stops them across reloads.
 */
export function printSignature(agency) {
    if (printed || !agency?.url) return;

    printed = true;

    try {
        if (sessionStorage.getItem(SEEN_KEY)) return;

        sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
        // Storage may be blocked; the module flag still limits it to once per load.
    }

    console.log(
        `%c ${agency.name} %c Designed and built by ${agency.name}. Need a custom website or web app, even a complex one? ${agencyLink(agency, 'console')}`,
        'background:#ff6a5b;color:#fff;font-weight:700;padding:3px 10px;border-radius:999px',
        'padding-left:6px',
    );
}
