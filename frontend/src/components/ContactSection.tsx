import { useEffect, useState, type ChangeEvent } from "react";
import { Send, User, Mail, MessageSquare, FileText } from "lucide-react";
import Toast from "./Toast";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FieldName = keyof FormData;
type ValidationErrors = Partial<Record<FieldName, string>>;

const patterns = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  name: /^[\p{L}\p{M} '-]{2,100}$/u,
  subject: /^.{3,100}$/,
  message: /^.{10,1000}$/,
};

const fieldLabels: Record<FieldName, string> = {
  name: "Name",
  email: "Email",
  subject: "Subject",
  message: "Message",
};

const validateField = (field: FieldName, value: string): string | undefined => {
  const trimmed = value.trim();
  if (!trimmed) return `${fieldLabels[field]} is required`;
  if (!patterns[field].test(trimmed)) {
    switch (field) {
      case "name":
        return "Name must be 2-100 letters, spaces, hyphens or apostrophes";
      case "email":
        return "Please enter a valid email address";
      case "subject":
        return "Subject must be 3-100 characters";
      case "message":
        return "Message must be 10-1000 characters";
    }
  }
  return undefined;
};

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [statusMessage, setStatusMessage] = useState("");
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    const field = name as FieldName;
    setFormData((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    setStatusMessage("");
  };

  const handleBlur = (field: FieldName) => {
    const error = validateField(field, formData[field]);
    setErrors((previous) => ({ ...previous, [field]: error }));
    if (error) setStatusMessage(`${fieldLabels[field]}: ${error}`);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: ValidationErrors = {};
    for (const field of Object.keys(formData) as FieldName[]) {
      nextErrors[field] = validateField(field, formData[field]);
    }
    if (Object.values(nextErrors).some(Boolean)) {
      setErrors(nextErrors);
      const firstInvalid = (Object.keys(nextErrors) as FieldName[]).find(
        (field) => nextErrors[field]
      );
      if (firstInvalid) {
        document.getElementById(firstInvalid)?.focus();
        setStatusMessage(`${fieldLabels[firstInvalid]}: ${nextErrors[firstInvalid]}`);
      }
      return;
    }

    setIsSubmitting(true);
    const endpoint =
      import.meta.env.VITE_CONTACT_ENDPOINT ?? "/.netlify/functions/sendEmail";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        signal: AbortSignal.timeout(10000),
      });
      const data: unknown = await response.json().catch(() => null);
      const message =
        typeof data === "object" && data !== null && "error" in data
          ? String((data as { error: unknown }).error)
          : "Something went wrong";
      if (!response.ok) throw new Error(message);

      const successMessage = "Got your message, I'll reach you soon!";
      setToast({ message: successMessage, type: "success" });
      setStatusMessage(successMessage);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setErrors({});
    } catch (error) {
      const message =
        error instanceof DOMException && error.name === "TimeoutError"
          ? "The request timed out. Please try again."
          : error instanceof Error
            ? error.message
            : String(error);
      const failure = `Message could not be sent: ${message}`;
      setToast({ message: failure, type: "error" });
      setStatusMessage(failure);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses = (field: FieldName) =>
    `w-full rounded-lg border bg-black/50 px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${
      errors[field]
        ? "border-red-500 focus:ring-red-500/50"
        : "border-gray-700 focus:border-green-500 focus:ring-green-500/50"
    }`;

  const errorFor = (field: FieldName) =>
    errors[field] ? (
      <p className="mt-2 flex items-center gap-2 text-sm text-red-400" id={`${field}-error`}>
        <span className="h-1 w-1 rounded-full bg-red-400" aria-hidden="true" />
        {errors[field]}
      </p>
    ) : null;

  const fieldProps = (field: FieldName) => ({
    id: field,
    name: field,
    value: formData[field],
    onChange: handleChange,
    onBlur: () => handleBlur(field),
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    className: inputClasses(field),
    required: true,
  });

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="flex min-h-screen items-center justify-center bg-black px-4 py-16 text-white md:px-8 lg:px-16"
    >
      <div className="w-full max-w-4xl">
        <div className="mb-12 text-center">
          <h2 className="my-10 bg-gradient-to-r from-green-400 via-emerald-300 to-green-500 bg-clip-text text-4xl font-bold text-transparent md:mb-4 md:text-6xl">
            Get In Touch
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-400">
            Have a project in mind or want to collaborate? I&apos;d love to hear
            from you. Drop me a message and let&apos;s create something amazing
            together.
          </p>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-8 backdrop-blur-sm">
              <h3 className="mb-6 text-2xl font-semibold text-green-400">
                Let&apos;s Connect
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 rounded-lg bg-black/30 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-600/20">
                    <Mail className="h-5 w-5 text-green-400" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <p className="font-medium text-white">aaseslimbu2@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 rounded-lg bg-black/30 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-600/20">
                    <User className="h-5 w-5 text-green-400" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Location</p>
                    <p className="font-medium text-white">Available Worldwide</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-8 backdrop-blur-sm">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-300">
                  <User className="mr-2 inline h-4 w-4" aria-hidden="true" />
                  Name
                </label>
                <input type="text" autoComplete="name" maxLength={100} placeholder="Your full name" {...fieldProps("name")} />
                {errorFor("name")}
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-300">
                  <Mail className="mr-2 inline h-4 w-4" aria-hidden="true" />
                  Email
                </label>
                <input type="email" autoComplete="email" placeholder="your.email@example.com" {...fieldProps("email")} />
                {errorFor("email")}
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-sm font-medium text-gray-300">
                  <FileText className="mr-2 inline h-4 w-4" aria-hidden="true" />
                  Subject
                </label>
                <input type="text" maxLength={100} placeholder="What's this about?" {...fieldProps("subject")} />
                {errorFor("subject")}
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-gray-300">
                  <MessageSquare className="mr-2 inline h-4 w-4" aria-hidden="true" />
                  Message
                </label>
                <textarea rows={5} maxLength={1000} placeholder="Tell me about your project, ideas, or just say hello..." {...fieldProps("message")} className={`${inputClasses("message")} resize-none`} />
                {errorFor("message")}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-3 rounded-lg bg-green-600 px-6 py-4 font-semibold text-black transition hover:bg-green-500 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-black/30 border-t-black" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" aria-hidden="true" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="sr-only" role="status" aria-live="polite">
        {statusMessage}
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </section>
  );
};

export default ContactSection;
