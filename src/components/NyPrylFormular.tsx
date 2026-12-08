// Dag 9 · Ett kontrollerat formulär med validering.
// Regler vi följer: varje fält har en label, fel visas i text (inte bara färg), och fel kopplas till fältet med aria-describedby.
//
// UPPGIFT (gör i den här ordningen):
//   1. State: formular (start: tomtFormular), forsoktSkicka (false), skapad (string | null, null).
//   2. fel = validera(formular);  synligaFel = forsoktSkicka ? fel : {};
//   3. hanteraAndring: const { name, value } = e.target; setFormular({ ...formular, [name]: value }); setSkapad(null);
//      Koppla till alla fyra fält: value={formular.xxx} onChange={hanteraAndring}  (name="namn" | "kategori" | "pris" | "agare")
//   4. hanteraSkicka: e.preventDefault(); setForsoktSkicka(true); om !arGiltigt(fel) → return;
//      annars onSkapa(formular); setSkapad(formular.namn.trim()); setFormular(tomtFormular); setForsoktSkicka(false);
//   5. Fel under varje fält: <p id="fel-namn" className="formular__fel">{synligaFel.namn}</p> (och fel-kategori, fel-pris, fel-agare)
//      samt på fältet: aria-invalid={synligaFel.namn ? true : undefined} aria-describedby={synligaFel.namn ? "fel-namn" : undefined}
//   6. Sammanfattning överst när antalFel > 0: <p role="alert">Rätta {antalFel} fel innan du skickar.</p>
//   7. Efter lyckad sändning: <p role="status">Tack! {skapad} är utlagd.</p>
//   8. <form onSubmit={hanteraSkicka} noValidate> och <Button type="submit">Lägg ut prylen</Button>
import type { PrylFormular } from "../types.ts";
import { kategorier } from "../data/kategorier.ts";
import Button from "./Button.tsx";

type NyPrylFormularProps = {
  onSkapa: (formular: PrylFormular) => void;
};

export default function NyPrylFormular({ onSkapa }: NyPrylFormularProps) {
  void onSkapa;
  return (
    <form className="formular" aria-label="Lägg ut en pryl" noValidate>
      <label>
        Namn på prylen
        <input name="namn" type="text" />
      </label>
      <label>
        Kategori
        <select name="kategori">
          <option value="">Välj kategori…</option>
          {kategorier.map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      </label>
      <label>
        Pris per dag (kr)
        <input name="pris" type="text" inputMode="numeric" />
      </label>
      <label>
        Ditt namn
        <input name="agare" type="text" />
      </label>
      <Button type="submit">Lägg ut prylen</Button>
    </form>
  );
}
