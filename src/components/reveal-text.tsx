// Letter-by-letter blur-in, the same animation as the name on the home page.
// Wrap the text in an element with the "reveal" class (see globals.css).
export function RevealText({ text }: { text: string }) {
  let i = 0
  const words = text.split(/\s+/).filter(Boolean)

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, w) => (
          <span key={w}>
            {w > 0 && " "}
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((letter, l) => (
                <span
                  key={l}
                  data-lens
                  className="inline-block"
                  style={{ "--i": i++ } as React.CSSProperties}
                >
                  {letter}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </>
  )
}

// Word-by-word blur-in for longer text. `from` is where this text sits in the
// page's word order, so texts further down start a little later.
export function RevealWords({ text, from = 0 }: { text: string; from?: number }) {
  const words = text.split(/\s+/).filter(Boolean)
  return words.map((word, i) => (
    <span key={i}>
      {i > 0 && " "}
      <span data-w style={{ "--w": from + i } as React.CSSProperties}>
        {word}
      </span>
    </span>
  ))
}

export const countWords = (text: string) => text.split(/\s+/).filter(Boolean).length
