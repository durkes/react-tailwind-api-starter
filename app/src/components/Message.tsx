import type { Message } from "./Chat";

export default function Message({ message }: { message: Message }) {
  return (
    <div key={message.id} className="flex">
      {message.role === "assistant" ? (
        <div className="flex w-full">
          <div className="mr-3 mt-1 h-8 w-8 shrink-0 rounded-full bg-gray-200" />
          <div className="inline-block max-w-[80%] rounded-2xl rounded-tl-none bg-white p-3 shadow-sm ring-1 ring-gray-200">
            <p className="whitespace-pre-wrap text-gray-900">{message.content}</p>
            <div className="mt-1 text-[10px] text-gray-500">
              {new Date(message.timestamp).toLocaleTimeString()}
            </div>
          </div>
        </div>
      ) : (
        <div className="ml-auto flex w-full justify-end">
          <div className="inline-block max-w-[80%] rounded-2xl rounded-tr-none bg-blue-600 p-3 text-white shadow-sm">
            <p className="whitespace-pre-wrap">{message.content}</p>
            <div className="mt-1 text-[10px] opacity-80">
              {new Date(message.timestamp).toLocaleTimeString()}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
