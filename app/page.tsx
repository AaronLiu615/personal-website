export default function Home() {
  return (
    <div className="pt-8">
      <h1 className="text-xl font-semibold mb-6" style={{ color: "var(--fg)" }}>
        Aaron Liu
      </h1>
      <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--fg-muted)", maxWidth: "52ch" }}>
        Software engineer, photographer, student based in New York City.
      </p>
      <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--fg-muted)", maxWidth: "52ch" }}>
        Currently living life to the fullest, to the best of my ability.
      </p>
      <p className="text-sm leading-relaxed" style={{ color: "var(--fg-muted)", maxWidth: "52ch" }}>
        You can find me on{" "}
        <a
          href="https://github.com/AaronLiu615"
          className="hover:opacity-70 transition-opacity"
          style={{ color: "var(--accent)" }}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        {" "}or reach me at{" "}
        <a
          href="https://www.linkedin.com/in/aaronliu05/"
          className="hover:opacity-70 transition-opacity"
          style={{ color: "var(--accent)" }}
        >
          Linkedin
        </a>
        .
      </p>
    </div>
  );
}
