"use client";

import { useMemo } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import Link from "next/link";
import "leaflet/dist/leaflet.css";

import type {
  CafeWithVisit,
  AppLocation,
} from "@/lib/types/database";

interface CoffeeMapProps {
  cafes: CafeWithVisit[];
  locations: AppLocation[];
  center?: [number, number];
}

function cafeIcon(visited: boolean) {
  const background = visited ? "#F8F3EA" : "#F8F3EA";
  const color = visited ? "#FFFFFF" : "#8B5E3C";
  const border = visited ? "#D9CFC3" : "#D9CFC3";

  return L.divIcon({
    className: "",
    html: `
      <div
        style="
          width:26px;
          height:26px;
          border-radius:9999px;
          background:${background};
          color:${color};
          border:2px solid ${border};

          display:flex;
          align-items:center;
          justify-content:center;

          font-size:14px;
          line-height:1;

          box-shadow:
            0 0 0 4px rgba(163,59,46,.08),
            0 6px 14px rgba(0,0,0,.12);

          transition:all .2s ease;
          cursor:pointer;
        "

        onmouseover="
          this.style.transform='scale(1.12)';
        "

        onmouseout="
          this.style.transform='scale(1)';
        "
      >
        ${visited ? "❤️" : "☕"}
      </div>
    `,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
    popupAnchor: [0, -14],
  });
}

function workIcon(color: string) {
  return L.divIcon({
    className: "",

    html: `
      <div
        style="
          width:18px;
          height:18px;
          border-radius:999px;
          background:${color};

          border:3px solid white;

          box-shadow:
            0 4px 10px rgba(0,0,0,.15);
        "
      >
      </div>
    `,

    iconSize: [18, 18],
    iconAnchor: [9, 9],
    popupAnchor: [0, -10],
  });
}

export function CoffeeMap({
  cafes,
  locations,
  center = [-0.2019, -78.4877],
}: CoffeeMapProps) {
  const bounds = useMemo(() => {
    const points = [
      ...cafes.map(
        (c) => [c.latitude, c.longitude] as [number, number]
      ),

      ...locations.map(
        (l) => [l.latitude, l.longitude] as [number, number]
      ),
    ];

    return points.length
      ? L.latLngBounds(points)
      : undefined;
  }, [cafes, locations]);

  return (
    <MapContainer
      center={center}
      zoom={15}
      bounds={bounds}
      boundsOptions={{
        padding: [50, 50],
      }}
      scrollWheelZoom
      className="h-full w-full rounded-[28px]"
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />

      {cafes.map((cafe) => (
        <Marker
          key={cafe.id}
          position={[
            cafe.latitude,
            cafe.longitude,
          ]}
          icon={cafeIcon(!!cafe.visit?.visited)}
        >
          <Popup minWidth={200}>
            <div className="space-y-3">

              <div className="space-y-1">
                <span className="text-[11px] uppercase tracking-wider text-ink/40">
                  Sello #{cafe.stamp_number}
                </span>

                <h3 className="font-semibold text-sm text-ink">
                  {cafe.name}
                </h3>

                <p className="text-xs text-ink/50">
                  📍 {cafe.neighborhood}
                </p>
              </div>

              <Link
                href={`/cafeterias/${cafe.id}`}
                className="
    inline-flex
    items-center
    rounded-full
    border
    border-[#241812]/10
    px-3
    py-1.5
    text-xs
    font-medium
    text-ink
    transition
    hover:bg-[#F8F3EA]
  "
              >
                Ver cafetería
              </Link>
            </div>
          </Popup>
        </Marker>
      ))}

      {locations.map((location) => (
        <Marker
          key={location.id}
          position={[
            location.latitude,
            location.longitude,
          ]}
          icon={workIcon(location.icon_color)}
        >
          <Popup>

            <div className="space-y-1">

              <p className="font-semibold text-sm">
                {location.label}
              </p>

              <p className="text-xs capitalize text-ink/50">
                {location.kind}
              </p>

            </div>

          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}