export default function Notification({ notification, onClose }) {
  return (
    <div className="fixed bottom-3 right-3 left-3 sm:left-auto sm:w-80 z-50" role="status" aria-live="polite">
      {notification && (
        <div className={`flex items-start gap-3 p-3 rounded-sm border text-[#29483d] ${
          notification.type === 'info'
            ? 'bg-[#F0E9B6] border-[#c9bf89]'
            : 'bg-[#ACCFA3] border-[#52764b]'
        }`}>
          <div className="flex-1">
            <p className="font-bold text-sm">{notification.title}</p>
            <p className="text-sm mt-1">{notification.message}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Dismiss notification"
            className="text-xl leading-none cursor-pointer px-2 py-1">×</button>
        </div>
      )}
    </div>
  );
}
