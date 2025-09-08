import { useRef, useState } from "react";

export default function Composer({
  onSendMessage,
}: {
  onSendMessage: (message: string) => void;
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [input, setInput] = useState("");

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(e as any);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim().length > 0) {
      onSendMessage(input.trim());
      setInput("");
    }
  };

  return (
    <form onSubmit={handleSendMessage} className="border-t bg-white">
      <div className="mx-auto flex max-w-3xl items-end gap-2 p-4">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message…"
          rows={1}
          className="min-h-[44px] max-h-40 w-full resize-y rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={input.trim().length === 0}
          className="flex h-[44px] w-[44px] items-center justify-center rounded-lg bg-blue-600 text-white disabled:opacity-50"
          aria-label="Send message"
          title="Send (Enter)"
        >
          {/* paper-plane icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-5 w-5"
          >
            <path d="M22 2L11 13" />
            <path d="M22 2l-7 20-4-9-9-4 20-7z" />
          </svg>
        </button>
      </div>
      <div className="mx-auto max-w-3xl px-4 pb-3 text-xs text-gray-500">
        Press <kbd className="rounded border px-1">Enter</kbd> to send • Press <kbd className="rounded border px-1">Shift</kbd>+<kbd className="rounded border px-1">Enter</kbd> for a new line
      </div>
    </form>
  );
}
