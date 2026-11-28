import GuideSidebar from "@/components/GuideSidebar";

// Guides in English: content column plus Marie's sticky contact card (same layout as the French guides).
export default function GuidesLayout({ children }) {
  return (
    <div className="guide-shell">
      <div className="guide-main">{children}</div>
      <GuideSidebar />
    </div>
  );
}
