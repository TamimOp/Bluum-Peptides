let lockCount = 0;
let previousHtmlOverflow = "";
let previousBodyOverflow = "";
let previousBodyTouchAction = "";
let previousBodyPaddingRight = "";

const isBrowser = () =>
  typeof window !== "undefined" && typeof document !== "undefined";

export const lockBodyScroll = () => {
  if (!isBrowser()) return;

  if (lockCount === 0) {
    const html = document.documentElement;
    const body = document.body;

    previousHtmlOverflow = html.style.overflow;
    previousBodyOverflow = body.style.overflow;
    previousBodyTouchAction = body.style.touchAction;
    previousBodyPaddingRight = body.style.paddingRight;

    const scrollbarWidth = window.innerWidth - html.clientWidth;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.touchAction = "none";

    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }
  }

  lockCount += 1;
};

export const unlockBodyScroll = () => {
  if (!isBrowser() || lockCount === 0) return;

  lockCount -= 1;

  if (lockCount === 0) {
    const html = document.documentElement;
    const body = document.body;

    html.style.overflow = previousHtmlOverflow;
    body.style.overflow = previousBodyOverflow;
    body.style.touchAction = previousBodyTouchAction;
    body.style.paddingRight = previousBodyPaddingRight;
  }
};
