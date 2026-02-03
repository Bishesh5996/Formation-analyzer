import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";

export default function NotFound() {
  return (
    <div className="space-y-6">
      <PageHeader title="404" subtitle="The page you requested does not exist." />
      <Link to="/" className="rounded-full border border-ink/20 px-4 py-2 text-sm">
        Return home
      </Link>
    </div>
  );
}
