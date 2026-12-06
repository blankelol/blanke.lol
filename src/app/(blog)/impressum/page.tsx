import type { Metadata } from "next"

import { LegalPage, Mark } from "@/components/legal-page"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Impressum",
  robots: { index: false },
}

export default function Impressum() {
  return (
    <LegalPage title="Impressum">
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        Benjamin Oliver Blanke
        <br />
        <Mark>Heiligenstraße 15</Mark>
        <br />
        <Mark>77933 Lahr</Mark>
        <br />
        Deutschland
      </p>

      <h2>Kontakt</h2>
      <p>
        Telefon: <a href="tel:+4915168444474">+49 151 68444474</a>
        <br />
        E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>

      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>
        Benjamin Oliver Blanke
        <br />
        Anschrift wie oben
      </p>

      <h2>Haftung für Links</h2>
      <p>
        Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte ich keinen
        Einfluss habe. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder
        Betreiber verantwortlich. Bei Bekanntwerden von Rechtsverletzungen entferne ich
        entsprechende Links umgehend.
      </p>
    </LegalPage>
  )
}
