/**
 * Normalize video URLs for maximum browser compatibility.
 *
 * WHY THIS EXISTS
 * Cloudinary serves uploaded videos in their ORIGINAL codec. iPhones record
 * HEVC (hvc1) by default, and Chrome, Firefox and many Android browsers
 * cannot decode HEVC — the <video> element then reports videoWidth === 0 and
 * renders nothing at all, which surfaced as the "KrishiClips shows only an
 * icon, not the full video" bug (the card background + overlay icons were
 * all the user could see).
 *
 * THE FIX
 * Requesting an `f_mp4,q_auto` transformation makes Cloudinary transcode the
 * video on first request (cached on the CDN afterwards) to H.264 + AAC,
 * which every modern browser — Chrome, Firefox, Safari, Edge, Android — can
 * play. It also applies sensible automatic quality compression, so files are
 * typically smaller than the originals.
 *
 * Non-Cloudinary URLs (R2 presigned, direct links, blob: URLs) are returned
 * unchanged. Cloudinary IMAGE URLs are untouched too (they use
 * /image/upload/), so this helper is safe to apply to any media URL.
 */
export function playableVideoUrl(url?: string | null): string {
    if (!url) return ''
    // Only rewrite Cloudinary video delivery URLs:
    //   https://res.cloudinary.com/<cloud>/video/upload/<rest>
    const m = url.match(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/video\/upload\/)(.+)$/)
    if (!m) return url
    const [, prefix, rest] = m
    // `rest` normally starts with the version segment (v1795506471/...).
    // If the first segment is anything else the URL already carries a
    // transformation chain (q_auto, so_2, ...) or has no version — leave it
    // untouched to avoid producing an invalid URL.
    const first = rest.split('/')[0]
    if (!first || !/^v\d+$/.test(first)) return url
    return `${prefix}f_mp4,q_auto/${rest}`
}
