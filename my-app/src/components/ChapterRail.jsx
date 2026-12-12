const principles = ['TENSION', 'IMMERSION', 'IMPACT']

export default function ChapterRail({ footerRef }) {
  return (
    <footer className="chapter-rail" ref={footerRef} aria-label="Creative principles">
      {principles.map((word) => (
        <div className="chapter-rail__item" key={word}>
          <span>{word}</span>
        </div>
      ))}
    </footer>
  )
}
