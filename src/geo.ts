import type { Prison } from "./prisons";

export type Coordinates = Readonly<{
  latitude: number;
  longitude: number;
}>;

const earthRadiusKm = 6371;

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

const toDegrees = (radians: number) => (radians * 180) / Math.PI;

export const normalizeDegrees = (degrees: number) =>
  ((degrees % 360) + 360) % 360;

export const nearestEquivalentDegrees = (previous: number, next: number) => {
  const delta = ((next - previous + 540) % 360) - 180;

  return previous + delta;
};

export const distanceKm = (from: Coordinates, to: Coordinates) => {
  const latitudeDelta = toRadians(to.latitude - from.latitude);
  const longitudeDelta = toRadians(to.longitude - from.longitude);
  const fromLatitude = toRadians(from.latitude);
  const toLatitude = toRadians(to.latitude);

  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(fromLatitude) *
      Math.cos(toLatitude) *
      Math.sin(longitudeDelta / 2) ** 2;

  return (
    earthRadiusKm *
    2 *
    Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine))
  );
};

export const bearingDegrees = (from: Coordinates, to: Coordinates) => {
  const fromLatitude = toRadians(from.latitude);
  const toLatitude = toRadians(to.latitude);
  const longitudeDelta = toRadians(to.longitude - from.longitude);

  const y = Math.sin(longitudeDelta) * Math.cos(toLatitude);
  const x =
    Math.cos(fromLatitude) * Math.sin(toLatitude) -
    Math.sin(fromLatitude) * Math.cos(toLatitude) * Math.cos(longitudeDelta);

  return normalizeDegrees(toDegrees(Math.atan2(y, x)));
};

export const formatDistance = (kilometers: number) => {
  if (kilometers < 1) {
    return `${Math.round(kilometers * 1000)} m`;
  }

  if (kilometers < 10) {
    return `${kilometers.toFixed(1)} km`;
  }

  return `${Math.round(kilometers)} km`;
};

export const findNearestPrison = (
  location: Coordinates,
  prisons: readonly Prison[],
) =>
  prisons
    .map((prison) => ({
      prison,
      distance: distanceKm(location, prison.coordinates),
      bearing: bearingDegrees(location, prison.coordinates),
    }))
    .reduce((nearest, current) =>
      current.distance < nearest.distance ? current : nearest,
    );
