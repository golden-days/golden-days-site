"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import type { CircleMarker, Map as LeafletMap } from "leaflet";
import { centerPosition, findServiceZip, isCoreZip, serviceZips, type ServiceZip } from "@/lib/serviceArea";

export type RideAreaText = {
  heading: string;
  intro: string;
  inputLabel: string;
  button: string;
  invalid: string;
  found: string;
  foundNext: string;
  maybe: string;
  notFound: string;
  mapLabel: string;
  mapCaption: string;
  centerLabel: string;
  legendOther: string;
  legendMaybe: string;
};

type Result =
  | { kind: "found"; entry: ServiceZip }
  | { kind: "maybe"; entry: ServiceZip }
  | { kind: "notFound"; zip: string }
  | { kind: "invalid" }
  | null;

const NAVY = "#30317e";

/**
 * "Do you drive to my ZIP code?" box plus a map of the ZIP codes we usually
 * serve. The map uses OpenStreetMap tiles and loads only in the browser.
 * Nothing typed here is sent anywhere.
 */
export default function RideAreaChecker({
  text,
  phoneDisplay,
  phoneHref,
  compact = false,
  mapLink,
}: {
  text: RideAreaText;
  phoneDisplay: string;
  phoneHref: string;
  /** Home page version: smaller heading, no map, a link to the full map instead. */
  compact?: boolean;
  mapLink?: ReactNode;
}) {
  const [zip, setZip] = useState("");
  const [result, setResult] = useState<Result>(null);
  const mapElement = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markersRef = useRef<Map<string, CircleMarker>>(new Map());
  const inputId = useId();
  const resultId = useId();

  useEffect(() => {
    if (compact) return;
    let cancelled = false;
    let map: LeafletMap | null = null;
    const markers = markersRef.current;

    import("leaflet").then((L) => {
      if (cancelled || !mapElement.current) return;
      map = L.map(mapElement.current, {
        scrollWheelZoom: false,
        attributionControl: true,
      });
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 15,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);
      // Plain text prefix: Leaflet's default prefix includes a flag icon.
      map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');

      const bounds = L.latLngBounds([]);
      for (const entry of serviceZips) {
        const core = isCoreZip(entry);
        const marker = L.circleMarker([entry.lat, entry.lng], {
          radius: 9,
          color: core ? "#ffffff" : NAVY,
          weight: core ? 2 : 3,
          fillColor: core ? NAVY : "#ffffff",
          fillOpacity: 0.9,
        })
          .bindTooltip(`${entry.zip} · ${entry.town}`)
          .addTo(map);
        markers.set(entry.zip, marker);
        bounds.extend([entry.lat, entry.lng]);
      }

      L.circleMarker([centerPosition.lat, centerPosition.lng], {
        radius: 13,
        color: NAVY,
        weight: 4,
        fillColor: "#ffffff",
        fillOpacity: 1,
      })
        .bindTooltip(text.centerLabel, { permanent: true, direction: "top", offset: [0, -12] })
        .addTo(map);

      map.fitBounds(bounds.pad(0.05));
      mapRef.current = map;
    });

    return () => {
      cancelled = true;
      map?.remove();
      mapRef.current = null;
      markers.clear();
    };
  }, [text.centerLabel, compact]);

  function check(event: FormEvent) {
    event.preventDefault();
    const cleaned = zip.trim();
    if (!/^\d{5}$/.test(cleaned)) {
      setResult({ kind: "invalid" });
      return;
    }
    const entry = findServiceZip(cleaned);
    if (!entry) {
      setResult({ kind: "notFound", zip: cleaned });
      return;
    }
    setResult({ kind: isCoreZip(entry) ? "found" : "maybe", entry });
    const map = mapRef.current;
    const marker = markersRef.current.get(entry.zip);
    if (map && marker) {
      map.setView([entry.lat, entry.lng], 12);
      marker.openTooltip();
    }
  }

  const message =
    result?.kind === "found" || result?.kind === "maybe"
      ? (result.kind === "found" ? text.found : text.maybe)
          .replace("{town}", result.entry.town)
          .replace("{zip}", result.entry.zip)
      : result?.kind === "notFound"
        ? text.notFound.replace("{zip}", result.zip)
        : result?.kind === "invalid"
          ? text.invalid
          : "";

  return (
    <div>
      {compact ? (
        <h3 className="text-xl sm:text-2xl">{text.heading}</h3>
      ) : (
        <>
          <h2 className="text-2xl sm:text-3xl">{text.heading}</h2>
          <p className="mt-3 max-w-3xl">{text.intro}</p>
        </>
      )}

      <form onSubmit={check} className="mt-6 flex max-w-xl flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor={inputId} className="block font-semibold">
            {text.inputLabel}
          </label>
          <input
            id={inputId}
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            value={zip}
            onChange={(event) => setZip(event.target.value.replace(/\D/g, ""))}
            aria-describedby={result ? resultId : undefined}
            className="mt-1 block min-h-12 w-full rounded-lg border-2 border-navy bg-white px-4 text-xl tracking-widest"
          />
        </div>
        <button
          type="submit"
          className="min-h-12 rounded-lg bg-navy px-6 text-lg font-semibold text-white hover:bg-navy-dark"
        >
          {text.button}
        </button>
      </form>

      <div id={resultId} role="status" aria-live="polite" className="mt-4 max-w-3xl">
        {message ? (
          <div
            className={`rounded-xl border-l-8 bg-white p-5 ${
              result?.kind === "found" ? "border-gold-deep" : "border-navy"
            }`}
          >
            <p className="text-lg font-semibold">{message}</p>
            {result?.kind !== "invalid" ? (
              <p className="mt-2">
                {result?.kind === "found" ? `${text.foundNext} ` : null}
                <a
                  href={phoneHref}
                  className="inline-flex min-h-12 items-center font-semibold text-navy underline decoration-2 underline-offset-4"
                >
                  {phoneDisplay}
                </a>
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      {compact ? mapLink : null}

      {compact ? null : (
      <figure className="mt-8">
        <div
          ref={mapElement}
          role="img"
          aria-label={text.mapLabel}
          className="h-96 w-full overflow-hidden rounded-xl border-4 border-gold-deep bg-cream"
        />
        <figcaption className="mt-3 text-base">
          <span className="mr-4 inline-flex items-center gap-2">
            <span aria-hidden="true" className="inline-block h-4 w-4 rounded-full" style={{ background: NAVY }} />
            {text.legendOther}
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-4 w-4 rounded-full border-[3px] bg-white"
              style={{ borderColor: NAVY }}
            />
            {text.legendMaybe}
          </span>
          <span className="mt-1 block">{text.mapCaption}</span>
        </figcaption>
      </figure>
      )}
    </div>
  );
}
