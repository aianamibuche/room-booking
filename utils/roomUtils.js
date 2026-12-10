export function searchRooms(rooms, query) {
  if (!Array.isArray(rooms)) return [];
  const normalizedQuery = String(query ?? "").trim().toLowerCase();
  if (!normalizedQuery) return [...rooms];

  return rooms.filter((room) =>
    String(room.name ?? "").toLowerCase().includes(normalizedQuery)
  );
}

export function filterByCapacity(rooms, minCapacity) {
  if (!Array.isArray(rooms)) return [];
  const threshold = Number(minCapacity);
  if (Number.isNaN(threshold)) return [];

  return rooms.filter((room) => Number(room.capacity) >= threshold);
}