
type LocationData = {
  name: string;
  coords: { lat: number; lng: number };
};

const locationData: LocationData[] = [
  { name: 'Aeropuerto de Maiquetía', coords: { lat: 10.604, lng: -67.032 } },
  { name: 'Agua Salud', coords: { lat: 10.512, lng: -66.933 } },
  { name: 'Altamira', coords: { lat: 10.498, lng: -66.852 } },
  { name: 'Antímano', coords: { lat: 10.458, lng: -66.981 } },
  { name: 'Artigas', coords: { lat: 10.487, lng: -66.945 } },
  { name: 'Baruta', coords: { lat: 10.428, lng: -66.878 } },
  { name: 'Bellas Artes', coords: { lat: 10.503, lng: -66.899 } },
  { name: 'Bello Monte', coords: { lat: 10.485, lng: -66.877 } },
  { name: 'Caño Amarillo', coords: { lat: 10.505, lng: -66.928 } },
  { name: 'Capitolio', coords: { lat: 10.504, lng: -66.916 } },
  { name: 'Capuchinos', coords: { lat: 10.498, lng: -66.933 } },
  { name: 'Caricuao', coords: { lat: 10.439, lng: -66.974 } },
  { name: 'Catia', coords: { lat: 10.513, lng: -66.953 } },
  { name: 'Caurimare', coords: { lat: 10.468, lng: -66.841 } },
  { name: 'Chacaíto', coords: { lat: 10.493, lng: -66.871 } },
  { name: 'Chacao', coords: { lat: 10.499, lng: -66.862 } },
  { name: 'Ciudad Universitaria', coords: { lat: 10.485, lng: -66.890 } },
  { name: 'Coche', coords: { lat: 10.449, lng: -66.914 } },
  { name: 'Colegio de Ingenieros', coords: { lat: 10.500, lng: -66.890 } },
  { name: 'Colinas de Bello Monte', coords: { lat: 10.481, lng: -66.878 } },
  { name: 'El Cafetal', coords: { lat: 10.462, lng: -66.839 } },
  { name: 'El Cementerio', coords: { lat: 10.479, lng: -66.912 } },
  { name: 'El Hatillo', coords: { lat: 10.407, lng: -66.825 } },
  { name: 'El Junquito', coords: { lat: 10.467, lng: -67.078 } },
  { name: 'El Paraíso', coords: { lat: 10.489, lng: -66.932 } },
  { name: 'El Recreo', coords: { lat: 10.495, lng: -66.885 } },
  { name: 'El Rosal', coords: { lat: 10.493, lng: -66.865 } },
  { name: 'El Silencio', coords: { lat: 10.501, lng: -66.919 } },
  { name: 'El Valle', coords: { lat: 10.457, lng: -66.909 } },
  { name: 'Gato Negro', coords: { lat: 10.512, lng: -66.940 } },
  { name: 'La Boyera', coords: { lat: 10.418, lng: -66.843 } },
  { name: 'La California', coords: { lat: 10.489, lng: -66.824 } },
  { name: 'La Candelaria', coords: { lat: 10.505, lng: -66.901 } },
  { name: 'La Castellana', coords: { lat: 10.501, lng: -66.856 } },
  { name: 'La Florida', coords: { lat: 10.499, lng: -66.886 } },
  { name: 'La Hoyada', coords: { lat: 10.501, lng: -66.909 } },
  { name: 'La Paz', coords: { lat: 10.481, lng: -66.958 } },
  { name: 'La Pastora', coords: { lat: 10.518, lng: -66.921 } },
  { name: 'La Rinconada', coords: { lat: 10.434, lng: -66.909 } },
  { name: 'La Trinidad', coords: { lat: 10.435, lng: -66.865 } },
  { name: 'La Urbina', coords: { lat: 10.492, lng: -66.818 } },
  { name: 'La Yaguara', coords: { lat: 10.474, lng: -66.974 } },
  { name: 'La Vega', coords: { lat: 10.473, lng: -66.958 } },
  { name: 'Las Acacias', coords: { lat: 10.488, lng: -66.892 } },
  { name: 'Las Adjuntas', coords: { lat: 10.430, lng: -66.994 } },
  { name: 'Las Mercedes', coords: { lat: 10.482, lng: -66.862 } },
  { name: 'Los Chaguaramos', coords: { lat: 10.482, lng: -66.894 } },
  { name: 'Los Cortijos', coords: { lat: 10.491, lng: -66.829 } },
  { name: 'Los Dos Caminos', coords: { lat: 10.496, lng: -66.832 } },
  { name: 'Los Jardines', coords: { lat: 10.453, lng: -66.908 } },
  { name: 'Los Palos Grandes', coords: { lat: 10.499, lng: -66.844 } },
  { name: 'Los Símbolos', coords: { lat: 10.473, lng: -66.899 } },
  { name: 'Macaracuay', coords: { lat: 10.474, lng: -66.828 } },
  { name: 'Mamera', coords: { lat: 10.454, lng: -66.985 } },
  { name: 'Maripérez', coords: { lat: 10.504, lng: -66.892 } },
  { name: 'Maternidad', coords: { lat: 10.495, lng: -66.938 } },
  { name: 'Mercado', coords: { lat: 10.444, lng: -66.911 } },
  { name: 'Miranda', coords: { lat: 10.497, lng: -66.838 } },
  { name: 'Montalbán', coords: { lat: 10.475, lng: -66.968 } },
  { name: 'Nuevo Circo', coords: { lat: 10.497, lng: -66.906 } },
  { name: 'Palo Verde', coords: { lat: 10.479, lng: -66.791 } },
  { name: 'Parque Carabobo', coords: { lat: 10.502, lng: -66.904 } },
  { name: 'Parque Central', coords: { lat: 10.497, lng: -66.898 } },
  { name: 'Pérez Bonalde', coords: { lat: 10.510, lng: -66.959 } },
  { name: 'Petare', coords: { lat: 10.476, lng: -66.804 } },
  { name: 'Plaza Sucre', coords: { lat: 10.511, lng: -66.951 } },
  { name: 'Plaza Venezuela', coords: { lat: 10.496, lng: -66.882 } },
  { name: 'Prados del Este', coords: { lat: 10.448, lng: -66.862 } },
  { name: 'Propatria', coords: { lat: 10.505, lng: -66.965 } },
  { name: 'Sabana Grande', coords: { lat: 10.494, lng: -66.879 } },
  { name: 'San Agustín', coords: { lat: 10.493, lng: -66.901 } },
  { name: 'San Bernardino', coords: { lat: 10.509, lng: -66.901 } },
  { name: 'San José', coords: { lat: 10.514, lng: -66.908 } },
  { name: 'San Juan', coords: { lat: 10.498, lng: -66.928 } },
  { name: 'San Martín', coords: { lat: 10.497, lng: -66.938 } },
  { name: 'Santa Eduvigis', coords: { lat: 10.501, lng: -66.837 } },
  { name: 'Santa Fe', coords: { lat: 10.457, lng: -66.853 } },
  { name: 'Santa Mónica', coords: { lat: 10.475, lng: -66.897 } },
  { name: 'Santa Rosa de Lima', coords: { lat: 10.463, lng: -66.859 } },
  { name: 'Sebucán', coords: { lat: 10.503, lng: -66.836 } },
  { name: 'Simón Rodríguez (Sarría)', coords: { lat: 10.508, lng: -66.894 } },
  { name: 'Teatros', coords: { lat: 10.500, lng: -66.911 } },
  { name: 'Terminal de La Bandera', coords: { lat: 10.466, lng: -66.911 } },
  { name: 'Terminal de Oriente', coords: { lat: 10.468, lng: -66.801 } },
  { name: '23 de Enero', coords: { lat: 10.508, lng: -66.942 } },
  { name: 'Zona Rental', coords: { lat: 10.495, lng: -66.880 } },
  { name: 'Zoológico', coords: { lat: 10.435, lng: -66.981 } },
];

export const locations = locationData.map(loc => loc.name).sort();

const locationMap = new Map(locationData.map(loc => [loc.name.toLowerCase(), loc.coords]));

export function getLocationCoords(name: string): { lat: number; lng: number } | undefined {
  return locationMap.get(name.toLowerCase());
}

/**
 * Calculates the Haversine distance between two points on the Earth.
 * @param p1 - The first point { lat: number, lng: number }.
 * @param p2 - The second point { lat: number, lng: number }.
 * @returns The distance in kilometers.
 */
export function haversineDistance(
  p1: { lat: number; lng: number },
  p2: { lat: number; lng: number }
): number {
  const R = 6371; // Radius of Earth in kilometers
  const dLat = ((p2.lat - p1.lat) * Math.PI) / 180;
  const dLng = ((p2.lng - p1.lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((p1.lat * Math.PI) / 180) *
      Math.cos((p2.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}
