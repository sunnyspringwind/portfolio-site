type ToastProps = {
  message: string;
  type: "success" | "error";
  onClose: () => void;
};

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => (
  <div
    role={type === "error" ? "alert" : "status"}
    aria-live={type === "error" ? "assertive" : "polite"}
    className={`fixed right-4 top-4 z-50 flex items-center gap-2 rounded-lg p-4 shadow-lg ${
      type === "success" ? "bg-green-500" : "bg-red-500"
    }`}
  >
    <p className="font-medium text-white">{message}</p>
    <button
      type="button"
      onClick={onClose}
      aria-label="Dismiss notification"
      className="text-white/80 hover:text-white"
    >
      ×
    </button>
  </div>
);

export default Toast;
