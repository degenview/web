/**
 * Click-to-copy for any `<button data-copy="text">`. The button label flips to the "copied" text for a moment.
 * Labels come from a `[data-copy-labels]` element on the page (`data-copied`, `data-copy-failed`), so they stay translated;
 * an optional `[data-copy-status]` live region repeats the result for screen readers.
 *
 * A button with more than text (icons) marks its label with `[data-copy-text]`; only that part is swapped.
 * While the result shows, the button has `data-copy-state="done" | "failed"` for styling.
 */
export function initCopy(): void {
  const pending = new WeakMap<HTMLButtonElement, { original: string | null; timer: number }>();

  document.addEventListener('click', async (e) => {
    const btn = (e.target as Element).closest<HTMLButtonElement>('[data-copy]');
    if (!btn) return;
    const text = btn.querySelector('[data-copy-text]') ?? btn;
    const labels = document.querySelector<HTMLElement>('[data-copy-labels]');
    const status = document.querySelector<HTMLElement>('[data-copy-status]');
    let message: string;
    let state = 'done';
    try {
      await navigator.clipboard.writeText(btn.dataset.copy ?? '');
      message = labels?.dataset.copied ?? 'Copied';
    } catch {
      message = labels?.dataset.copyFailed ?? 'Press ⌘/Ctrl+C';
      state = 'failed';
      // Select the text on the page, so the shortcut in the message has something to copy.
      const target = btn.dataset.copyTarget && document.getElementById(btn.dataset.copyTarget);
      if (target) getSelection()?.selectAllChildren(target);
    }
    // A second click while the message shows must not take the message for the original label.
    const previous = pending.get(btn);
    const original = previous ? previous.original : text.textContent;
    clearTimeout(previous?.timer);
    text.textContent = message;
    btn.dataset.copyState = state;
    if (status) status.textContent = message;
    const timer = window.setTimeout(() => {
      text.textContent = original;
      delete btn.dataset.copyState;
      pending.delete(btn);
      if (status) status.textContent = '';
    }, 1800);
    pending.set(btn, { original, timer });
  });
}
