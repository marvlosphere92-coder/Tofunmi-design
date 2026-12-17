// Next.js only shows a loading state for a route segment that has its own
// loading.tsx. Without one here, switching between sibling admin tabs
// (e.g. Messages -> Orders) blocked silently until the new page's data
// resolved — nothing changed on screen, which read as the click not
// having registered. This gives that transition instant feedback.
export default function AdminLoading() {
  return (
    <div className="flex items-center justify-center py-24">
      <div className="w-8 h-8 rounded-full border-2 border-accent-soft border-t-accent animate-spin" />
    </div>
  );
}
