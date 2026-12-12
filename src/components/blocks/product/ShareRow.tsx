import { CopyButton } from "./CopyButton";

/**
 * Ways to pass the product on. Telegram and WhatsApp are plain links to their public share pages, so nothing is loaded from them
 * until someone chooses to share. Bale has no share address we could verify, so people paste the copied link there.
 */
export function ShareRow({ url, title }: { url: string; title: string }) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  return (
    <div className="ds-share" role="group" aria-label="اشتراک‌گذاری این محصول">
      <span className="ds-share__label">اشتراک‌گذاری</span>
      <CopyButton text={url} label="کپی پیوند محصول" className="ds-share__item">
        کپی پیوند
      </CopyButton>
      <a className="ds-share__item" href={`https://t.me/share/url?url=${u}&text=${t}`} target="_blank" rel="noopener noreferrer">
        تلگرام<span className="ds-visually-hidden"> (در پنجره‌ی تازه)</span>
      </a>
      <a className="ds-share__item" href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noopener noreferrer">
        واتس‌اپ<span className="ds-visually-hidden"> (در پنجره‌ی تازه)</span>
      </a>
    </div>
  );
}
