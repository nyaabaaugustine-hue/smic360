'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export type Language = 'en' | 'fr' | 'es' | 'de';

interface Translations {
  [key: string]: string;
}

const translations: Record<Language, Translations> = {
  en: {
    welcome: 'Welcome',
    home: 'Home',
    clientLogin: 'Client Login',
    services: 'Services',
    about: 'About',
    contact: 'Contact',
    portfolio: 'Portfolio',
    solutions: 'Solutions',
    blog: 'Blog',
    getStarted: 'Get Started',
    learnMore: 'Learn More',
    ourServices: 'Our Services',
    whyChooseUs: 'Why Choose Us',
    contactUs: 'Contact Us',
    bookConsultation: 'Book a Consultation',
    marketing: 'Marketing',
    branding: 'Branding',
    advertising: 'Advertising',
    procurement: 'Procurement',
    realEstate: 'Real Estate',
    viewAll: 'View All',
    readMore: 'Read More',
    submit: 'Submit',
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    message: 'Message',
    send: 'Send Message',
    loading: 'Loading...',
    thankYou: 'Thank You!',
    ourTeam: 'Our Team',
    recentWork: 'Recent Work',
    testimonials: 'Testimonials',
    faq: 'FAQ',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
  },
  fr: {
    welcome: 'Bienvenue',
    home: 'Accueil',
    clientLogin: 'Espace Client',
    services: 'Services',
    about: 'À propos',
    contact: 'Contact',
    portfolio: 'Portfolio',
    solutions: 'Solutions',
    blog: 'Blog',
    getStarted: 'Commencer',
    learnMore: 'En savoir plus',
    ourServices: 'Nos Services',
    whyChooseUs: 'Pourquoi Nous Choisir',
    contactUs: 'Contactez-nous',
    bookConsultation: 'Réserver une Consultation',
    marketing: 'Marketing',
    branding: 'Image de Marque',
    advertising: 'Publicité',
    procurement: 'Approvisionnement',
    realEstate: 'Immobilier',
    viewAll: 'Voir Tout',
    readMore: 'Lire Plus',
    submit: 'Soumettre',
    name: 'Nom',
    email: 'E-mail',
    phone: 'Téléphone',
    message: 'Message',
    send: 'Envoyer',
    loading: 'Chargement...',
    thankYou: 'Merci!',
    ourTeam: 'Notre Équipe',
    recentWork: 'Travail Récent',
    testimonials: 'Témoignages',
    faq: 'FAQ',
    privacy: 'Politique de Confidentialité',
    terms: 'Conditions d\'Utilisation',
  },
  es: {
    welcome: 'Bienvenido',
    home: 'Inicio',
    clientLogin: 'Acceso Clientes',
    services: 'Servicios',
    about: 'Acerca de',
    contact: 'Contacto',
    portfolio: 'Portafolio',
    solutions: 'Soluciones',
    blog: 'Blog',
    getStarted: 'Empezar',
    learnMore: 'Más información',
    ourServices: 'Nuestros Servicios',
    whyChooseUs: 'Por Qué Elegirnos',
    contactUs: 'Contáctenos',
    bookConsultation: 'Reservar una Consulta',
    marketing: 'Marketing',
    branding: 'Marca',
    advertising: 'Publicidad',
    procurement: 'Adquisiciones',
    realEstate: 'Bienes Raíces',
    viewAll: 'Ver Todo',
    readMore: 'Leer Más',
    submit: 'Enviar',
    name: 'Nombre',
    email: 'Correo',
    phone: 'Teléfono',
    message: 'Mensaje',
    send: 'Enviar Mensaje',
    loading: 'Cargando...',
    thankYou: '¡Gracias!',
    ourTeam: 'Nuestro Equipo',
    recentWork: 'Trabajos Recientes',
    testimonials: 'Testimonios',
    faq: 'Preguntas Frecuentes',
    privacy: 'Política de Privacidad',
    terms: 'Términos de Servicio',
  },
  de: {
    welcome: 'Willkommen',
    home: 'Startseite',
    clientLogin: 'Kundenlogin',
    services: 'Dienstleistungen',
    about: 'Über uns',
    contact: 'Kontakt',
    portfolio: 'Portfolio',
    solutions: 'Lösungen',
    blog: 'Blog',
    getStarted: 'Loslegen',
    learnMore: 'Mehr erfahren',
    ourServices: 'Unsere Dienstleistungen',
    whyChooseUs: 'Warum Uns Wählen',
    contactUs: 'Kontaktieren Sie Uns',
    bookConsultation: 'Beratung Buchen',
    marketing: 'Marketing',
    branding: 'Markenbildung',
    advertising: 'Werbung',
    procurement: 'Beschaffung',
    realEstate: 'Immobilien',
    viewAll: 'Alle Anzeigen',
    readMore: 'Mehr Lesen',
    submit: 'Absenden',
    name: 'Name',
    email: 'E-Mail',
    phone: 'Telefon',
    message: 'Nachricht',
    send: 'Nachricht Senden',
    loading: 'Laden...',
    thankYou: 'Danke!',
    ourTeam: 'Unser Team',
    recentWork: 'Aktuelle Arbeit',
    testimonials: 'Referenzen',
    faq: 'FAQ',
    privacy: 'Datenschutzrichtlinie',
    terms: 'Nutzungsbedingungen',
  },
};

type Dictionary = Record<string, string>;
type LoadedDictionary = { lang: Language; data: Dictionary };

const dictionaryCache: Partial<Record<Language, Dictionary>> = {};
const textState = new WeakMap<Text, { source: string; rendered: string; lead: string; trail: string }>();
const attrState = new WeakMap<Element, Map<string, { source: string; rendered: string }>>();
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'TEXTAREA', 'SVG']);
const TRANSLATE_ATTRS = ['placeholder', 'aria-label', 'title'];

function normalizeText(value: string) {
  return value.replace(/\s+/g, ' ').trim();
}

function isSkippedNode(node: Node) {
  const el = node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement;
  if (!el) return true;
  if (SKIP_TAGS.has(el.tagName)) return true;
  if (el.closest('[data-no-translate]')) return true;
  return false;
}

function translateTextNode(node: Text, dict: Dictionary) {
  const raw = node.nodeValue || '';
  const trimmed = normalizeText(raw);
  if (!trimmed) return;
  const lead = raw.match(/^\s*/)?.[0] ?? '';
  const trail = raw.match(/\s*$/)?.[0] ?? '';
  let state = textState.get(node);
  if (!state || raw !== state.rendered) {
    state = { source: trimmed, rendered: raw, lead, trail };
    textState.set(node, state);
  }
  const translated = dict[state.source];
  const next = `${lead}${translated ?? state.source}${trail}`;
  if (node.nodeValue !== next) node.nodeValue = next;
  state.rendered = next;
  state.lead = lead;
  state.trail = trail;
}

function translateElementAttrs(el: Element, dict: Dictionary) {
  let states = attrState.get(el);
  for (const attr of TRANSLATE_ATTRS) {
    const raw = el.getAttribute(attr);
    if (!raw) continue;
    const source = normalizeText(raw);
    if (!source) continue;
    if (!states) {
      states = new Map();
      attrState.set(el, states);
    }
    let state = states.get(attr);
    if (!state || raw !== state.rendered) {
      state = { source, rendered: raw };
      states.set(attr, state);
    }
    const next = dict[state.source] ?? state.source;
    if (raw !== next) el.setAttribute(attr, next);
    state.rendered = next;
  }
}

function translateRoot(root: Node, dict: Dictionary) {
  if (root.nodeType === Node.TEXT_NODE) {
    if (!isSkippedNode(root)) translateTextNode(root as Text, dict);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        return isSkippedNode(node) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
      if (isSkippedNode(node)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  let current = walker.currentNode;
  while (current) {
    if (current.nodeType === Node.TEXT_NODE) translateTextNode(current as Text, dict);
    else if (current.nodeType === Node.ELEMENT_NODE) translateElementAttrs(current as Element, dict);
    current = walker.nextNode();
  }
}

function restoreAllTranslations() {
  if (typeof document === 'undefined' || !document.body) return;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  let current = walker.nextNode();
  while (current) {
    if (current.nodeType === Node.TEXT_NODE) {
      const node = current as Text;
      const state = textState.get(node);
      if (state && node.nodeValue === state.rendered) {
        node.nodeValue = `${state.lead}${state.source}${state.trail}`;
      }
    } else if (current.nodeType === Node.ELEMENT_NODE) {
      const el = current as Element;
      const states = attrState.get(el);
      if (states) {
        for (const [attr, state] of states) {
          if (el.getAttribute(attr) === state.rendered) el.setAttribute(attr, state.source);
        }
      }
    }
    current = walker.nextNode();
  }
}

function DomTranslator({ language, dictionary }: { language: Language; dictionary: LoadedDictionary | null }) {
  const pathname = usePathname();

  useEffect(() => {
    if (language === 'en' || !dictionary || dictionary.lang !== language) return;
    const dict = dictionary.data;
    translateRoot(document.body, dict);

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === 'characterData') {
          const node = mutation.target;
          if (node.nodeType === Node.TEXT_NODE && !isSkippedNode(node)) {
            translateTextNode(node as Text, dict);
          }
        } else if (mutation.type === 'childList') {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.TEXT_NODE || node.nodeType === Node.ELEMENT_NODE) {
              translateRoot(node, dict);
            }
          });
        }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });

    return () => {
      observer.disconnect();
      restoreAllTranslations();
    };
  }, [language, dictionary, pathname]);

  return null;
}

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [dictionary, setDictionary] = useState<LoadedDictionary | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('smic-language') as Language;
    if (saved && translations[saved]) {
      setLanguage(saved);
      document.documentElement.lang = saved;
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (language === 'en') {
      setDictionary(null);
      return;
    }
    const cached = dictionaryCache[language];
    if (cached) {
      setDictionary({ lang: language, data: cached });
      return;
    }
    setDictionary(null);
    fetch(`/locales/${language}.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Dictionary | null) => {
        if (!data || typeof data !== 'object') return;
        dictionaryCache[language] = data;
        if (!cancelled) setDictionary({ lang: language, data });
      })
      .catch(() => {
        /* translation file unavailable; keep English */
      });
    return () => {
      cancelled = true;
    };
  }, [language]);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('smic-language', lang);
    document.documentElement.lang = lang;
  };

  const t = (key: string): string => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      <DomTranslator language={language} dictionary={dictionary} />
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
