export default function Sidebar() {
  return (
    <>
      <div className="flex items-center gap-2 p-4">
        <div className="h-8 w-8 rounded-full bg-gray-200" />
        <div className="font-semibold">Chats</div>
      </div>
      <div className="px-4 pb-2 text-xs uppercase tracking-wide text-gray-500">
        Conversations
      </div>
      <nav className="flex-1 overflow-y-auto">
        <button className="w-full px-4 py-2 text-left hover:bg-gray-50">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-green-500" />
            <span>New Chat</span>
          </div>
        </button>
      </nav>
    </>
  )
}
