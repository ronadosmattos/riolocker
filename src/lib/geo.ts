const RIO_LOCKER_LOCATION = {
  lat: -22.9716,
  lon: -43.1827,
};

export function calculateDistanceInKm(lat: number, lon: number) {
  const earthRadiusKm = 6371;
  const dLat = toRadians(RIO_LOCKER_LOCATION.lat - lat);
  const dLon = toRadians(RIO_LOCKER_LOCATION.lon - lon);
  const originLat = toRadians(lat);
  const destinationLat = toRadians(RIO_LOCKER_LOCATION.lat);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(originLat) * Math.cos(destinationLat);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadiusKm * c;
}

function toRadians(value: number) {
  return (value * Math.PI) / 180;
}
