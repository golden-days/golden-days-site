"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import type { CircleMarker, Map as LeafletMap } from "leaflet";
import {
  centerPosition,
  findServicePlace,
  findServiceZip,
  isCorePlace,
  isCoreZip,
  servicePlaces,
  serviceZips,
  type ServicePlace,
  type ServiceZip,
} from "@/lib/serviceArea";

export type RideAreaText = {
  heading: string;
  intro: string;
  inputLabel: string;
  button: string;
  invalid: string;
  found: string;
  foundNext: string;
  maybe: string;
  foundTown: string;
  maybeTown: string;
  notFound: string;
  mapLabel: string;
  mapCaption: string;
  centerLabel: string;
  legendCenter: string;
  legendOther: string;
  legendMaybe: string;
};

type Result =
  | { kind: "found"; entry: ServiceZip }
  | { kind: "maybe"; entry: ServiceZip }
  | { kind: "town"; place: ServicePlace; core: boolean }
  | { kind: "notFound"; zip: string }
  | { kind: "invalid" }
  | null;

const NAVY = "#30317e";
const GOLD = "#e0b64a";

/** Up to 8 places or ZIPs that start with (or contain) what was typed. */
function suggest(query: string): string[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const options = [
    ...servicePlaces.map((place) => ({ label: place.name, keys: [place.name, ...place.aliases] })),
    ...serviceZips.map((entry) => ({ label: `${entry.zip} ${entry.town}`, keys: [entry.zip, entry.town] })),
  ];
  const starts = options.filter((o) => o.keys.some((k) => k.toLowerCase().startsWith(q)));
  const contains = options.filter(
    (o) => !starts.includes(o) && q.length >= 3 && o.keys.some((k) => k.toLowerCase().includes(q)),
  );
  return [...starts, ...contains].slice(0, 8).map((o) => o.label);
}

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
}: {
  text: RideAreaText;
  phoneDisplay: string;
  phoneHref: string;
  /** Home page version: smaller heading, no intro line. */
  compact?: boolean;
}) {
  const [zip, setZip] = useState("");
  const [result, setResult] = useState<Result>(null);
  const mapElement = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markersRef = useRef<Map<string, CircleMarker>>(new Map());
  const inputId = useId();
  const resultId = useId();
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  useEffect(() => {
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

      // The center gets a gold star pin so it can't be mistaken for a ZIP dot.
      L.marker([centerPosition.lat, centerPosition.lng], {
        icon: L.divIcon({
          className: "",
          html: `<div style="width:34px;height:34px;border-radius:9999px;background:${GOLD};border:3px solid ${NAVY};display:flex;align-items:center;justify-content:center;color:${NAVY};font-size:20px;line-height:1;box-shadow:0 1px 4px rgba(0,0,0,.35)">&#9733;</div>`,
          iconSize: [34, 34],
          iconAnchor: [17, 17],
        }),
        zIndexOffset: 1000,
        keyboard: false,
      })
        .bindTooltip(text.centerLabel, { permanent: true, direction: "top", offset: [0, -16] })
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
  }, [text.centerLabel]);

  const suggestions = suggest(zip);

  function check(event?: FormEvent, value?: string) {
    event?.preventDefault();
    setOpen(false);
    setActive(-1);
    const typed = (value ?? zip).trim();
    const zipMatch = typed.match(/^(\d{5})\b/);
    const map = mapRef.current;

    if (zipMatch) {
      const entry = findServiceZip(zipMatch[1]);
      if (!entry) {
        setResult({ kind: "notFound", zip: zipMatch[1] });
        return;
      }
      setResult({ kind: isCoreZip(entry) ? "found" : "maybe", entry });
      const marker = markersRef.current.get(entry.zip);
      if (map && marker) {
        map.setView([entry.lat, entry.lng], 12);
        marker.openTooltip();
      }
      return;
    }

    if (!typed || /^\d+$/.test(typed)) {
      setResult({ kind: "invalid" });
      return;
    }

    const place = findServicePlace(typed);
    if (!place) {
      setResult({ kind: "notFound", zip: typed });
      return;
    }
    setResult({ kind: "town", place, core: isCorePlace(place) });
    const points = place.zips
      .map((code) => findServiceZip(code))
      .filter((entry): entry is ServiceZip => Boolean(entry))
      .map((entry) => [entry.lat, entry.lng] as [number, number]);
    if (map && points.length > 0) {
      if (points.length === 1) map.setView(points[0], 12);
      else map.fitBounds(points, { padding: [40, 40], maxZoom: 12 });
    }
  }

  const message =
    result?.kind === "found" || result?.kind === "maybe"
      ? (result.kind === "found" ? text.found : text.maybe)
          .replace("{town}", result.entry.town)
          .replace("{zip}", result.entry.zip)
      : result?.kind === "town"
        ? (result.core ? text.foundTown : text.maybeTown).replace("{town}", result.place.name)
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
          <div className="relative mt-1">
            <input
              id={inputId}
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={open && suggestions.length > 0}
              aria-controls={listId}
              aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
              autoComplete="off"
              value={zip}
              onChange={(event) => {
                setZip(event.target.value);
                setOpen(true);
                setActive(-1);
              }}
              onFocus={() => setOpen(true)}
              onBlur={() => setTimeout(() => setOpen(false), 150)}
              onKeyDown={(event) => {
                if (!open || suggestions.length === 0) return;
                if (event.key === "ArrowDown") {
                  event.preventDefault();
                  setActive((i) => (i + 1) % suggestions.length);
                } else if (event.key === "ArrowUp") {
                  event.preventDefault();
                  setActive((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
                } else if (event.key === "Enter" && active >= 0) {
                  event.preventDefault();
                  const picked = suggestions[active];
                  setZip(picked);
                  check(undefined, picked);
                } else if (event.key === "Escape") {
                  setOpen(false);
                }
              }}
              aria-describedby={result ? resultId : undefined}
              className="block min-h-12 w-full rounded-lg border-2 border-navy bg-white px-4 text-xl"
            />
            {open && suggestions.length > 0 ? (
              <ul
                id={listId}
                role="listbox"
                className="absolute inset-x-0 top-full z-30 mt-1 max-h-72 list-none overflow-auto rounded-lg border-2 border-navy bg-white py-1 shadow-lg"
              >
                {suggestions.map((option, index) => (
                  <li
                    key={option}
                    id={`${listId}-${index}`}
                    role="option"
                    aria-selected={index === active}
                    onMouseDown={(event) => {
                      event.preventDefault();
                      setZip(option);
                      check(undefined, option);
                    }}
                    onMouseEnter={() => setActive(index)}
                    className={`cursor-pointer px-4 py-2 text-lg ${index === active ? "bg-cream text-navy" : ""}`}
                  >
                    {option}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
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
              result?.kind === "found" || (result?.kind === "town" && result.core) ? "border-gold-deep" : "border-navy"
            }`}
          >
            <p className="text-lg font-semibold">{message}</p>
            {result?.kind !== "invalid" ? (
              <p className="mt-2">
                {result?.kind === "found" || (result?.kind === "town" && result.core)
                  ? `${text.foundNext} `
                  : null}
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

      <figure className="relative isolate z-0 mt-8">
        <div
          ref={mapElement}
          role="img"
          aria-label={text.mapLabel}
          className="h-96 w-full overflow-hidden rounded-xl border-4 border-gold-deep bg-cream"
        />
        <figcaption className="mt-3 text-base">
          <span className="mr-4 inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-flex h-5 w-5 items-center justify-center rounded-full border-2 text-xs leading-none"
              style={{ background: GOLD, borderColor: NAVY, color: NAVY }}
            >
              &#9733;
            </span>
            {text.legendCenter}
          </span>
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
    </div>
  );
}
