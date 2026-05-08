export default function Footer() {
  return (
    <footer
      className="mt-auto py-8 px-6 md:px-12 max-w-3xl mx-auto w-full text-xs"
      style={{ color: "var(--fg-muted)", borderTop: "1px solid var(--border)" }}
    >
      <p>
        &copy; {new Date().getFullYear()} Aaron Liu
      </p>
    </footer>
  );
}
