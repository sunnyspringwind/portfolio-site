import { Link } from "react-router-dom";
import Header from "../components/Header";
import AppLayout from "../components/AppLayout";

const NotFound = () => (
  <div className="min-h-screen bg-black text-white">
    <Header isMainPage={false} />
    <AppLayout>
      <section className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="text-4xl font-bold text-green-400">Page not found</h1>
        <p className="text-gray-400">
          That page doesn&apos;t exist. Let&apos;s get you back home.
        </p>
        <Link
          to="/"
          className="rounded-lg bg-green-600 px-4 py-2 font-semibold text-black hover:bg-green-500"
        >
          Back to home
        </Link>
      </section>
    </AppLayout>
  </div>
);

export default NotFound;
