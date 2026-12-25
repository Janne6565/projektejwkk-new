import type { Metadata } from 'next';
import Link from 'next/link';
import LegalLayout from '@/components/display/Legal/LegalLayout';

export const metadata: Metadata = {
  title: 'ReWie: Datenschutzerklärung – Janne Keipert',
  description: 'Welche Daten die iPhone-App ReWie verarbeitet, gemäß Art. 13 DSGVO.',
  alternates: { canonical: '/rewie/datenschutz' },
  robots: { index: false, follow: true },
};

// NOTE (Janne): linked from the app and from App Store Connect. Whenever ReWie stores
// something new or talks to another service, update this page and the App Store privacy details.

export default function RewieDatenschutzPage() {
  return (
    <LegalLayout title="Datenschutzerklärung für ReWie">
      <p>Stand: 25. Dezember 2026</p>

      <h2>1. Verantwortlicher</h2>
      <p>
        Janne Keipert, Marchlewskistraße 102, 10243 Berlin, Deutschland
        <br />
        E-Mail:{' '}
        <a href="mailto:jabbekeipert@gmail.com">jabbekeipert@gmail.com</a>
        <br />
        Siehe auch das <Link href="/impressum">Impressum</Link>.
      </p>

      <h2>2. Kurz gesagt</h2>
      <p>
        ReWie zeigt keine Werbung und gibt keine Daten dafür weiter. Es gibt
        kein Tracking und keine Analyse-Dienste in der App. Mit dem Demo-Konto
        werden gar keine Daten übertragen: Alle Bons dort sind erfunden und liegen
        nur auf dem Gerät.
      </p>

      <h2>3. Daten mit einem eigenen Konto</h2>
      <ul>
        <li>
          Konto: Benutzername, Name und E-Mail-Adresse. Die Anmeldung läuft über
          den eigenen Dienst <code>sso.jannekeipert.de</code>.
        </li>
        <li>
          Kassenbons: das PDF und sein Inhalt, also Markt, Zeitpunkt, Artikel,
          Preise, Zahlungsart, die letzten vier Ziffern der Karte und
          Bonusguthaben.
        </li>
        <li>
          Eigene Angaben: Profile, deren Filter und die Zuordnung von Produkten zu
          Kategorien.
        </li>
      </ul>
      <p>
        Die Daten dienen allein dazu, die Auswertungen in der App anzuzeigen.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Bons gelangen als Upload
        oder, wenn das eingerichtet wurde, aus dem verbundenen E-Mail-Postfach auf
        den Server.
      </p>

      <h2>4. Daten auf dem Gerät</h2>
      <p>
        Die Anmeldung liegt im Schlüsselbund des iPhones. Einstellungen und letzte
        Suchen werden in der App gespeichert. Face ID prüft das iPhone selbst, die
        App erhält nur das Ergebnis.
      </p>

      <h2>5. Server-Protokolle</h2>
      <p>
        Beim Abruf verarbeitet der Server die IP-Adresse, den Zeitpunkt und die
        aufgerufene Adresse, um den Betrieb zu sichern und Fehler zu finden (Art. 6
        Abs. 1 lit. f DSGVO). Technische Protokolle werden dafür an Grafana Labs
        (Grafana Cloud) übermittelt und nach kurzer Frist gelöscht.
      </p>

      <h2>6. Empfänger</h2>
      <ul>
        <li>
          Anthropic (USA): erhält die Namen von Produkten, um sie automatisch einer
          Kategorie zuzuordnen. Bons, Namen, Zeitpunkte und Zahlungsdaten werden
          nicht übermittelt.
        </li>
        <li>
          Produktsuche von REWE: erhält ebenfalls nur Produktnamen, ohne Bezug zu
          einer Person.
        </li>
        <li>Grafana Labs: technische Protokolle, siehe Ziffer 5.</li>
      </ul>
      <p>Daten werden nicht verkauft.</p>

      <h2>7. Speicherdauer und Löschung</h2>
      <p>
        Konto und Bons bleiben gespeichert, bis sie gelöscht werden sollen. Eine
        E-Mail an die oben genannte Adresse genügt. Das Entfernen der App löscht
        nur die Daten auf dem Gerät.
      </p>

      <h2>8. Rechte</h2>
      <p>
        Es besteht das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung,
        Datenübertragbarkeit und Widerspruch (Art. 15 bis 21 DSGVO) sowie auf
        Beschwerde bei einer Aufsichtsbehörde (Art. 77 DSGVO), etwa bei der
        Berliner Beauftragten für Datenschutz und Informationsfreiheit, Alt-Moabit
        59–61, 10555 Berlin.
      </p>
    </LegalLayout>
  );
}
