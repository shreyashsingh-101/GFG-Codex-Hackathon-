import "./style.css";
export const metadata = {
  title: "Engineering Playground",
  description: "Don't just learn the code. Understand the system.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    // Browser tools can add a "hydrated" class before React attaches.
    // Tolerate root attributes only. Keep body and app diagnostics active.
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
