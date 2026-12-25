import type { Metadata } from 'next';
import Link from 'next/link';
import LegalLayout from '@/components/display/Legal/LegalLayout';

export const metadata: Metadata = {
  title: 'ReWie: Hilfe – Janne Keipert',
  description: 'Hilfe und Kontakt zur iPhone-App ReWie.',
  alternates: { canonical: '/rewie' },
  robots: { index: false, follow: true },
};

export default function RewiePage() {
  return (
    <LegalLayout title="ReWie">
      <p>
        ReWie ist eine iPhone-App, die digitale Kassenbons auswertet: was die
        Einkäufe kosten, wofür das Geld ausgegeben wird und wie sich Preise
        entwickeln. Die App ist ein unabhängiges Projekt und nicht mit REWE
        verbunden.
      </p>

      <h2>Häufige Fragen</h2>
      <h3>Wie bekomme ich ein Konto?</h3>
      <p>
        Konten gibt es zurzeit nur für eingeladene Personen. Ohne Konto lässt sich
        die App mit erfundenen Bons ausprobieren: „Anmelden“,
        dann „In der App“, Benutzername <code>demouser</code>, Passwort{' '}
        <code>demo</code>.
      </p>
      <h3>Wie kommen meine Bons in die App?</h3>
      <p>
        In den Einstellungen unter „Ältere Bons hochladen“ oder über „Teilen“ aus
        einer anderen App, jeweils als PDF. Bons mit Passwort müssen vorher ohne
        Passwort gespeichert werden.
      </p>
      <h3>Ein Produkt steht in der falschen Kategorie. Was nun?</h3>
      <p>
        Unter „Produkte“ lässt sich jedes Produkt neu zuordnen. Die Änderung gilt
        auch für alle früheren Bons.
      </p>
      <h3>Wie lösche ich mein Konto und meine Daten?</h3>
      <p>
        Eine E-Mail an die unten genannte Adresse genügt. Konto und Bons werden
        dann vollständig gelöscht.
      </p>

      <h2>Kontakt</h2>
      <p>
        <a href="mailto:jabbekeipert@gmail.com">jabbekeipert@gmail.com</a>
      </p>
      <p>
        <Link href="/rewie/datenschutz">Datenschutz in der App</Link>,{' '}
        <Link href="/impressum">Impressum</Link>
      </p>
    </LegalLayout>
  );
}
