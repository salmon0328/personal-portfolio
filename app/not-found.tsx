import { BackLink } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-32">
      <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
      <div className="mt-6">
        <BackLink href="/" label="Back home" />
      </div>
    </div>
  );
}
