import type { Cruise } from "./cruises";
import type { Locale } from "@/lib/i18n/translations";
import de from "./cruise-translations/de.json";
import fr from "./cruise-translations/fr.json";
import it from "./cruise-translations/it.json";
import ru from "./cruise-translations/ru.json";

/* Each file maps the English text to its translation.
   Text without a translation stays in English. */
const TRANSLATIONS: Record<string, Record<string, string>> = { de, fr, it, ru };

export function translateCruiseText(text: string, locale: Locale): string {
  return TRANSLATIONS[locale]?.[text] ?? text;
}

export function localizeCruise(cruise: Cruise, locale: Locale): Cruise {
  const localize = (value: unknown): unknown => {
    if (typeof value === "string") return translateCruiseText(value, locale);
    if (Array.isArray(value)) return value.map(localize);
    if (value && typeof value === "object") {
      return Object.fromEntries(
        Object.entries(value).map(([key, item]) => [key, localize(item)])
      );
    }
    return value;
  };
  return localize(cruise) as Cruise;
}
