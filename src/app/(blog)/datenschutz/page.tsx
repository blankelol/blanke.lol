import type { Metadata } from "next"

import { LegalPage, Mark } from "@/components/legal-page"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  robots: { index: false },
}

export default function Datenschutz() {
  return (
    <LegalPage title="Datenschutz">
      <p>Stand: November 2026</p>

      <h2>1. Verantwortlicher</h2>
      <p>
        Benjamin Oliver Blanke
        <br />
        <Mark>Heiligenstraße 15</Mark>, <Mark>77933 Lahr</Mark>
        <br />
        E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>

      <h2>2. Überblick</h2>
      <p>
        Diese Website setzt keine Cookies, nutzt keine Analyse- oder Tracking-Tools und bindet
        keine Inhalte von Drittanbietern wie Google Fonts ein. Personenbezogene Daten werden nur
        verarbeitet, soweit es für den Betrieb der Website und die unten genannten Funktionen
        nötig ist.
      </p>

      <h2>3. Hosting und Server-Logfiles</h2>
      <p>
        Die Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA
        gehostet. Beim Aufruf der Website verarbeitet Vercel automatisch technische Daten wie
        IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browser und Betriebssystem, um die
        Website auszuliefern und vor Missbrauch zu schützen.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse liegt in einem
        sicheren und stabilen Betrieb der Website. Für Übermittlungen in die USA stützt sich
        Vercel auf das EU-US Data Privacy Framework bzw. auf Standardvertragsklauseln.
      </p>

      <h2>4. Reaktionen und Aufrufzähler</h2>
      <p>
        Unter Blogartikeln können Besucher Reaktionen abgeben, außerdem wird gezählt, wie viele
        Personen einen Artikel gelesen haben. Damit jede Person nur einmal gezählt wird, speichere
        ich einen Hashwert, der aus deiner IP-Adresse berechnet wird. Die IP-Adresse selbst wird
        nicht gespeichert. Gespeichert werden außerdem der Artikel, die gewählte Reaktion und der
        Zeitpunkt.
      </p>
      <p>
        Die Daten liegen in einer Datenbank von Neon Inc., USA. Ich nutze dafür einen Server-Standort in der EU.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse ist es, zu
        sehen, welche Artikel gelesen werden, und Mehrfachzählungen zu verhindern.
      </p>

      <h2>5. Newsletter</h2>
      <p>
        Wenn du dich für den Newsletter anmeldest, verarbeite ich deine E-Mail-Adresse, um dir
        neue Artikel und Updates zu schicken. Der Versand läuft über Loops (Loops Technologies,
        Inc., USA). Nach der Anmeldung bekommst du eine E-Mail, in der du die Anmeldung
        bestätigst (Double-Opt-in).
      </p>
      <p>
        Rechtsgrundlage ist deine Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO. Du kannst dich
        jederzeit über den Link in jeder E-Mail abmelden. Deine Daten werden dann gelöscht.
      </p>

      <h2>6. Lokaler Speicher</h2>
      <p>
        Die Website merkt sich im lokalen Speicher deines Browsers, ob du den hellen oder dunklen
        Modus nutzt. Diese Information verlässt dein Gerät nicht und ist für die gewünschte
        Darstellung technisch erforderlich (§ 25 Abs. 2 TDDDG).
      </p>

      <h2>7. GitHub-Aktivität</h2>
      <p>
        Die Zeile „Last pushed“ auf der Startseite wird von meinem Server bei GitHub abgefragt.
        Dabei werden keine Daten von Besuchern an GitHub übermittelt.
      </p>

      <h2>8. Externe Links</h2>
      <p>
        Links zu anderen Websites, z. B. zu GitHub, Instagram oder ChatGPT und Claude über den
        Button „Copy for LLM“, öffnen die jeweilige Seite erst, wenn du sie anklickst. Ab dann
        gelten die Datenschutzbestimmungen des jeweiligen Anbieters.
      </p>

      <h2>9. Deine Rechte</h2>
      <p>
        Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
        Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO) sowie das Recht, eine erteilte
        Einwilligung jederzeit zu widerrufen. Schreib mir dafür einfach an{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <p>
        Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel
        beim Landesbeauftragten für den Datenschutz und die Informationsfreiheit
        Baden-Württemberg.
      </p>
    </LegalPage>
  )
}
