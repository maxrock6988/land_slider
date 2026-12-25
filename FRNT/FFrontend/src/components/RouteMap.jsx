
import { useEffect, useState } from "react";
import "./RouteMap.css";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  CircleMarker,
  ZoomControl,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Default coordinates
const defaultStart = [23.8315, 91.2868];
const defaultDestination = [24.0185, 92.2654];

// Demo landslide hotspots
const hotspots = [
  {
    position: [23.89, 91.48],
    risk: "Moderate Risk",
    color: "#e9a332",
  },
  {
    position: [23.94, 91.72],
    risk: "High Risk",
    color: "#df5948",
  },
  {
    position: [23.98, 91.95],
    risk: "Moderate Risk",
    color: "#e9a332",
  },
];

// Automatically zoom to the route
function RouteFit({ route }) {
  const map = useMap();

  useEffect(() => {
    if (route.length > 0) {
      const bounds = L.latLngBounds(route);

      map.fitBounds(bounds, {
        padding: [40, 40],
        maxZoom: 12,
      });
    }
  }, [route, map]);

  return null;
}

// Convert place name into coordinates
async function getCoordinates(place) {
  const query = `${place}, India`;

  const url =
    `https://nominatim.openstreetmap.org/search?` +
    `format=json&limit=1&q=${encodeURIComponent(query)}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Location search failed.");
  }

  const data = await response.json();

  if (!data.length) {
    throw new Error(`Location not found: ${place}`);
  }

  return [
    Number(data[0].lat),
    Number(data[0].lon),
  ];
}

// Fetch actual road route
async function getRoadRoute(start, destination) {
  const url =
    `https://router.project-osrm.org/route/v1/driving/` +
    `${start[1]},${start[0]};` +
    `${destination[1]},${destination[0]}` +
    `?overview=full&geometries=geojson`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Route API request failed.");
  }

  const data = await response.json();

  if (data.code !== "Ok" || !data.routes?.length) {
    throw new Error("No road route found for these locations.");
  }

  const coordinates =
    data.routes[0].geometry.coordinates.map(
      ([lng, lat]) => [lat, lng]
    );

  return {
    coordinates,
    distance: data.routes[0].distance / 1000,
    duration: data.routes[0].duration / 60,
  };
}

// Main Map Component
export default function RouteMap({
  from = "Agartala, Tripura",
  to = "Jampui Hills, Tripura",
  analyzeTrigger = 0,
}) {
  const [start, setStart] = useState(defaultStart);
  const [destination, setDestination] = useState(
    defaultDestination
  );

  const [route, setRoute] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [routeInfo, setRouteInfo] = useState(null);

  useEffect(() => {
    if (analyzeTrigger === 0) return;

    let cancelled = false;

    async function fetchRoute() {
      setLoading(true);
      setError("");

      try {
        // Find coordinates for both locations
        const startCoordinates = await getCoordinates(from);

        // Respect Nominatim's public service rate limit
        await new Promise((resolve) =>
          setTimeout(resolve, 1100)
        );

        const destinationCoordinates =
          await getCoordinates(to);

        // Fetch the road route
        const result = await getRoadRoute(
          startCoordinates,
          destinationCoordinates
        );

        if (!cancelled) {
          setStart(startCoordinates);
          setDestination(destinationCoordinates);
          setRoute(result.coordinates);
          setRouteInfo({
            distance: result.distance,
            duration: result.duration,
          });
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to calculate route.");
          setRoute([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchRoute();

    return () => {
      cancelled = true;
    };
  }, [from, to, analyzeTrigger]);

  return (
    <div className="routesafe-map">
      <MapContainer
        center={[23.92, 91.70]}
        zoom={9}
        scrollWheelZoom={true}
        zoomControl={false}
        className="routesafe-leaflet"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <ZoomControl position="topright" />

        <Marker position={start}>
          <Popup>
            <strong>Starting Point</strong>
            <br />
            {from}
          </Popup>
        </Marker>

        <Marker position={destination}>
          <Popup>
            <strong>Destination</strong>
            <br />
            {to}
          </Popup>
        </Marker>

        {route.length > 0 && (
          <Polyline
            positions={route}
            pathOptions={{
              color: "#ffffff",
              weight: 8,
              opacity: 0.9,
            }}
          />
        )}

        {route.length > 0 && (
          <Polyline
            positions={route}
            pathOptions={{
              color: "#639b43",
              weight: 5,
              opacity: 1,
            }}
          />
        )}

        {hotspots.map((spot, index) => (
          <CircleMarker
            key={index}
            center={spot.position}
            radius={9}
            pathOptions={{
              color: "#ffffff",
              fillColor: spot.color,
              fillOpacity: 1,
              weight: 2,
            }}
          >
            <Popup>
              {spot.risk} Landslide Hotspot
            </Popup>
          </CircleMarker>
        ))}

        <RouteFit route={route} />
      </MapContainer>

      {loading && (
        <div className="map-loading">
          Searching locations and calculating route...
        </div>
      )}

      {error && (
        <div className="map-error">
          {error}
        </div>
      )}

      {routeInfo && !loading && !error && (
        <div className="map-route-info">
          <strong>
            {routeInfo.distance.toFixed(1)} km
          </strong>
          <span>
            Approx. {(routeInfo.duration / 60).toFixed(1)} hours by road
          </span>
        </div>
      )}
    </div>
  );
}
