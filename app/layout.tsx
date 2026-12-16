import "./style.css";
export const metadata = {
  title: "Engineering Playground",
  description: "Don't just learn the code. Understand the system.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
