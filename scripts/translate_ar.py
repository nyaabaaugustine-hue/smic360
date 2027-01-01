"""Translate src/locales/en.json with Argos Translate (open source, offline).

Outputs public/locales/{fr,es,de}.json with source English -> translated text.
Run: python scripts/translate_ar.py
Existing translations are reused, so reruns only translate new strings.
"""

import html
import json
import os
import sys
from pathlib import Path

# Argos models use older PyTorch checkpoint files. Allow trusted local models
# to load when PyTorch defaults weights_only to True.
import torch

_original_torch_load = torch.load


def _trusted_torch_load(*args, **kwargs):
    kwargs["weights_only"] = False
    return _original_torch_load(*args, **kwargs)


torch.load = _trusted_torch_load

from argostranslate import package, translate

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "src" / "locales" / "en.json"
OUT_DIR = ROOT / "public" / "locales"
TARGETS = {"fr": "French", "es": "Spanish", "de": "German"}

# Short UI labels where a literal machine translation is ambiguous.
OVERRIDES = {
    "fr": {
        "Home": "Accueil",
        "About": "À propos",
        "About Us": "À propos de nous",
        "About us": "À propos de nous",
        "Contact": "Contact",
        "Contact Us": "Contactez-nous",
        "Our Story": "Notre histoire",
        "Our Team": "Notre équipe",
        "Our Services": "Nos services",
        "Other Pages": "Autres pages",
        "Quick Links": "Liens rapides",
        "Building": "Bâtir",
        "Legacies": "un héritage",
        "Building Foundations.": "Construire les fondations.",
        "Branding Futures.": "Bâtir l'avenir des marques.",
        "Connecting Markets.": "Relier les marchés.",
        "Building Foundations. Branding Futures. Connecting Markets.": "Construire les fondations. Bâtir l'avenir des marques. Relier les marchés.",
        "Procurement & Supply Solutions": "Solutions d'approvisionnement et de fourniture",
        "Strategy & Advisory": "Stratégie et conseils",
        "Branding & Creative": "Image de marque et création",
        "Campaign Execution": "Exécution de campagnes",
        "Media & Production": "Médias et production",
        "Flagship Project": "Projet phare",
        "Our SDGs": "Nos ODD",
        "Book a call": "Réserver un appel",
        "Book a consultation": "Réserver une consultation",
        "Book a Consultation": "Réserver une consultation",
        "Get in touch": "Nous contacter",
        "Get in Touch": "Nous contacter",
        "Email": "E-mail",
        "Phone": "Téléphone",
        "Name": "Nom",
        "Message": "Message",
        "Submit": "Envoyer",
        "Send Message": "Envoyer le message",
        "Read More": "Lire la suite",
        "Learn More": "En savoir plus",
        "View All": "Tout voir",
        "All Rights Reserved": "Tous droits réservés",
        "Privacy Policy": "Politique de confidentialité",
        "Terms of Service": "Conditions d'utilisation",
        "Cookie Policy": "Politique relative aux cookies",
        "Cookie Settings": "Paramètres des cookies",
        "Office": "Bureau",
    },
    "es": {
        "Home": "Inicio",
        "About": "Acerca de",
        "About Us": "Sobre nosotros",
        "About us": "Sobre nosotros",
        "Contact": "Contacto",
        "Contact Us": "Contáctenos",
        "Our Story": "Nuestra historia",
        "Our Team": "Nuestro equipo",
        "Our Services": "Nuestros servicios",
        "Other Pages": "Otras páginas",
        "Quick Links": "Enlaces rápidos",
        "Building": "Construir",
        "Legacies": "legados",
        "Building Foundations.": "Construyendo bases.",
        "Branding Futures.": "Forjando futuros de marca.",
        "Connecting Markets.": "Conectando mercados.",
        "Building Foundations. Branding Futures. Connecting Markets.": "Construyendo bases. Forjando futuros de marca. Conectando mercados.",
        "Procurement & Supply Solutions": "Soluciones de adquisición y suministro",
        "Branding & Corporate Identity": "Marca e identidad corporativa",
        "Corporate Communications": "Comunicación corporativa",
        "Corporate Website Design": "Diseño web corporativo",
        "Media Planning & Analytics": "Planificación y análisis de medios",
        "Social Media Management": "Gestión de redes sociales",
        "Multi-Channel Media Campaign": "Campaña de medios multicanal",
        "Strong Investment Returns": "Fuerte retorno de inversión",
        "Premium Short-Stay Rentals · Accra, Ghana": "Alquileres premium de corta estancia · Accra, Ghana",
        "Flagship Real Estate Development": "Desarrollo inmobiliario emblemático",
        "Gated & Secured Community": "Comunidad cerrada y segura",
        "Motion Graphics & Animation": "Gráficos en movimiento y animación",
        "Pay Per Project or Retainer": "Pago por proyecto o retainer",
        "Strategy & Advisory": "Estrategia y asesoramiento",
        "Branding & Creative": "Marca y creatividad",
        "Campaign Execution": "Ejecución de campañas",
        "Media & Production": "Medios y producción",
        "Flagship Project": "Proyecto estrella",
        "Our SDGs": "Nuestros ODS",
        "Book a call": "Reservar una llamada",
        "Book a consultation": "Reservar una consulta",
        "Book a Consultation": "Reservar una consulta",
        "Get in touch": "Contáctenos",
        "Get in Touch": "Contáctenos",
        "Email": "Correo electrónico",
        "Phone": "Teléfono",
        "Name": "Nombre",
        "Message": "Mensaje",
        "Submit": "Enviar",
        "Send Message": "Enviar mensaje",
        "Read More": "Leer más",
        "Learn More": "Más información",
        "View All": "Ver todo",
        "All Rights Reserved": "Todos los derechos reservados",
        "Privacy Policy": "Política de privacidad",
        "Terms of Service": "Términos de servicio",
        "Cookie Policy": "Política de cookies",
        "Cookie Settings": "Configuración de cookies",
        "Office": "Oficina",
    },
    "de": {
        "Home": "Startseite",
        "About": "Über uns",
        "About Us": "Über uns",
        "About us": "Über uns",
        "Contact": "Kontakt",
        "Contact Us": "Kontaktieren Sie uns",
        "Our Story": "Unsere Geschichte",
        "Our Team": "Unser Team",
        "Our Services": "Unsere Dienstleistungen",
        "Other Pages": "Weitere Seiten",
        "Quick Links": "Schnelllinks",
        "Building": "Vermächtnis",
        "Legacies": "schaffen",
        "Building Foundations.": "Fundamente schaffen.",
        "Branding Futures.": "Marken für die Zukunft stärken.",
        "Connecting Markets.": "Märkte verbinden.",
        "Building Foundations. Branding Futures. Connecting Markets.": "Fundamente schaffen. Marken für die Zukunft stärken. Märkte verbinden.",
        "Procurement & Supply Solutions": "Beschaffungs- und Lieferlösungen",
        "Branding & Corporate Identity": "Marke und Unternehmensidentität",
        "Corporate Communications": "Unternehmenskommunikation",
        "Corporate Website Design": "Unternehmenswebsite-Design",
        "Media Planning & Analytics": "Medienplanung und -analyse",
        "Social Media Management": "Social-Media-Management",
        "Multi-Channel Media Campaign": "Multichannel-Medienkampagne",
        "Strong Investment Returns": "Starke Kapitalrendite",
        "Premium Short-Stay Rentals · Accra, Ghana": "Premium-Kurzzeitmietwohnungen · Accra, Ghana",
        "Flagship Real Estate Development": "Flaggschiff-Immobilienentwicklung",
        "Gated & Secured Community": "Geschlossene und gesicherte Gemeinschaft",
        "Motion Graphics & Animation": "Motion Graphics und Animation",
        "Pay Per Project or Retainer": "Projektbezahlung oder Retainer",
        "Strategy & Advisory": "Strategie und Beratung",
        "Branding & Creative": "Marke und Kreation",
        "Campaign Execution": "Kampagnenausführung",
        "Media & Production": "Medien und Produktion",
        "Flagship Project": "Flaggschiffprojekt",
        "Our SDGs": "Unsere SDGs",
        "Book a call": "Rückruf buchen",
        "Book a consultation": "Beratung buchen",
        "Book a Consultation": "Beratung buchen",
        "Get in touch": "Kontakt aufnehmen",
        "Get in Touch": "Kontakt aufnehmen",
        "Email": "E-Mail",
        "Phone": "Telefon",
        "Name": "Name",
        "Message": "Nachricht",
        "Submit": "Absenden",
        "Send Message": "Nachricht senden",
        "Read More": "Mehr lesen",
        "Learn More": "Mehr erfahren",
        "View All": "Alle anzeigen",
        "All Rights Reserved": "Alle Rechte vorbehalten",
        "Privacy Policy": "Datenschutzrichtlinie",
        "Terms of Service": "Nutzungsbedingungen",
        "Cookie Policy": "Cookie-Richtlinie",
        "Cookie Settings": "Cookie-Einstellungen",
        "Office": "Büro",
    },
}


def ensure_package(from_code: str, to_code: str) -> None:
    installed = {(p.from_code, p.to_code) for p in package.get_installed_packages()}
    if (from_code, to_code) in installed:
        return
    print(f"Installing Argos model {from_code} -> {to_code} ...", flush=True)
    package.update_package_index()
    available = package.get_available_packages()
    match = next(
        (p for p in available if p.from_code == from_code and p.to_code == to_code),
        None,
    )
    if not match:
        raise RuntimeError(f"No Argos package found for {from_code} -> {to_code}")
    path = match.download()
    package.install_from_path(path)


def main() -> None:
    sources = json.loads(SOURCE.read_text(encoding="utf-8"))
    if not isinstance(sources, list):
        raise SystemExit("src/locales/en.json must be a JSON array of strings")
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    for code in TARGETS:
        ensure_package("en", code)
        translation = translate.get_translation_from_codes("en", code)
        out_path = OUT_DIR / f"{code}.json"
        existing = {}
        if out_path.exists():
            try:
                existing = json.loads(out_path.read_text(encoding="utf-8"))
            except Exception:
                existing = {}
        result = {}
        pending = [s for s in sources if s not in existing or not existing[s]]
        print(f"{code}: {len(sources)} strings, {len(pending)} to translate", flush=True)
        for i, text in enumerate(sources):
            if text in existing and existing[text]:
                result[text] = html.unescape(existing[text])
                continue
            try:
                result[text] = html.unescape(translation.translate(text)).strip()
            except Exception as exc:
                print(f"  translation failed for {text[:60]!r}: {exc}", file=sys.stderr)
                result[text] = text
            if (i + 1) % 100 == 0:
                out_path.write_text(
                    json.dumps(result, ensure_ascii=False, indent=2) + "\n",
                    encoding="utf-8",
                )
                print(f"  {code}: {i + 1}/{len(sources)}", flush=True)
        result.update({k: v for k, v in OVERRIDES[code].items() if k in sources})
        out_path.write_text(
            json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
        )
        print(f"{code}: wrote {out_path}", flush=True)


if __name__ == "__main__":
    main()
