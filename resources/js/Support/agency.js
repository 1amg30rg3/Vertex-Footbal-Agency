/**
 * Link to the studio that built the site. Each credit placement passes its
 * own `medium`, so the studio's analytics can tell them apart.
 */
export function agencyLink(agency, medium) {
    const url = new URL(agency.url);

    url.searchParams.set('utm_source', agency.source);
    url.searchParams.set('utm_medium', medium);
    url.searchParams.set('utm_campaign', 'site-credit');

    return url.toString();
}
