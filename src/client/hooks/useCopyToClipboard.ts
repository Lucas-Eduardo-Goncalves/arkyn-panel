import { useCallback, useEffect, useRef, useState } from "react";

// Copies text to the clipboard and flags `isCopied` for `resetAfterMs`
// only when the write succeeded, so the UI can swap the copy icon.
function useCopyToClipboard(resetAfterMs = 1000) {
  const [isCopied, setIsCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        return false;
      }

      clearTimeout(timeoutRef.current);
      setIsCopied(true);
      timeoutRef.current = setTimeout(() => setIsCopied(false), resetAfterMs);
      return true;
    },
    [resetAfterMs]
  );

  return { isCopied, copy };
}

export { useCopyToClipboard };
