import { useEffect, useRef, useState } from "react";

import { initializeConsentDefaults, loadAdvertisingTrackers } from "@/lib/tracking";

const STORAGE_KEY = "pr-consent";
const VERSION = 1;
const MAX_AGE_DAYS = 180;
export const COOKIE_PREFERENCES_EVENT = "pizza:cookie-preferences";

type Consent = { v: number; ads: boolean; at: string };

function readConsent(): Consent | null {
  try {
    const consent = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") as Consent | null;
    if (!consent || consent.v !== VERSION) return null;
    if (Date.now() - Date.parse(consent.at) > MAX_AGE_DAYS * 864e5) return null;
    return consent;
  } catch {
    return null;
  }
}

function saveConsent(ads: boolean) {
  const consent: Consent = { v: VERSION, ads, at: new Date().toISOString() };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
  } catch {
    // Em modo privado, a escolha vale para esta visita.
  }
}

export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [adsSelected, setAdsSelected] = useState(false);
  const lastFocus = useRef<Element | null>(null);

  useEffect(() => {
    initializeConsentDefaults();
    const consent = readConsent();
    if (consent?.ads) loadAdvertisingTrackers();
    const timer = consent ? null : window.setTimeout(() => setOpen(true), 900);
    const openPreferences = () => {
      lastFocus.current = document.activeElement;
      setAdsSelected(Boolean(readConsent()?.ads));
      setCustomizing(true);
      setOpen(true);
    };
    window.addEventListener(COOKIE_PREFERENCES_EVENT, openPreferences);
    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener(COOKIE_PREFERENCES_EVENT, openPreferences);
    };
  }, []);

  const close = () => {
    setOpen(false);
    setCustomizing(false);
    if (lastFocus.current instanceof HTMLElement) lastFocus.current.focus();
  };

  const decide = (ads: boolean) => {
    const previous = readConsent();
    saveConsent(ads);
    if (ads) loadAdvertisingTrackers();
    close();
    if (!ads && previous?.ads) window.location.reload();
  };

  if (!open) return null;

  return (
    <section className="consent is-open" role="dialog" aria-labelledby="consent-title" aria-describedby="consent-text">
      <p className="consent-title" id="consent-title">Cookies e privacidade</p>
      <p className="consent-text" id="consent-text">
        Usamos cookies essenciais para o site funcionar e, com a sua permissão, cookies de publicidade do Meta e do Google para medir nossos anúncios. <a href="/politica-de-privacidade">Política de privacidade</a>
      </p>
      <div className="consent-prefs" id="consent-prefs" hidden={!customizing}>
        <div className="consent-opt">
          <div><p className="consent-opt-name">Essenciais</p><p className="consent-opt-desc">Guardam a sua escolha de cookies. Sempre ativos.</p></div>
          <span className="consent-always">Sempre</span>
        </div>
        <label className="consent-opt">
          <div><p className="consent-opt-name">Publicidade</p><p className="consent-opt-desc">Meta Pixel e Google Ads: medem visitas e cliques vindos dos anúncios.</p></div>
          <input type="checkbox" className="switch" checked={adsSelected} onChange={(event) => setAdsSelected(event.target.checked)} />
        </label>
      </div>
      <div className="consent-actions">
        <button className="btn btn-sm consent-btn-line" type="button" onClick={() => decide(false)}>Recusar</button>
        {!customizing && (
          <button
            className="btn btn-sm consent-btn-line"
            type="button"
            aria-expanded="false"
            aria-controls="consent-prefs"
            onClick={() => {
              lastFocus.current = document.activeElement;
              setCustomizing(true);
            }}
          >
            Personalizar
          </button>
        )}
        {customizing && <button className="btn btn-sm consent-btn-line" type="button" onClick={() => decide(adsSelected)}>Salvar escolhas</button>}
        <button className="btn btn-sm btn-red" type="button" onClick={() => decide(true)}>Aceitar</button>
      </div>
    </section>
  );
}
