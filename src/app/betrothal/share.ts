export interface ShareContent {
  title: string;
  text: string;
  url: string;
}

/** Opens the native share sheet when available, otherwise copies the link. Returns a status message for an aria-live region ("" when nothing to announce). */
export async function shareOrCopy(content: ShareContent): Promise<string> {
  if (navigator.share) {
    try {
      await navigator.share(content);
    } catch {
      // The user dismissed the share sheet; nothing to announce.
    }
    return "";
  }
  try {
    await navigator.clipboard.writeText(content.url);
    return "Link copied";
  } catch {
    return "Could not copy the link";
  }
}

const noopSubscribe = () => () => {};
export const subscribePageUrl = noopSubscribe;
export const readPageUrl = () => window.location.origin + window.location.pathname;
export const serverPageUrl = () => "";
