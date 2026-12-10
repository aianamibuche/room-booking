function toMinutes(timeStr) {
  if (typeof timeStr !== "string" || !/^\d{2}:\d{2}$/.test(timeStr)) {
    return NaN;
  }
  const [hours, minutes] = timeStr.split(":").map(Number);
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    return NaN;
  }
  return hours * 60 + minutes;
}

export function isRoomAvailable(bookings, candidate) {
  if (!Array.isArray(bookings) || !candidate) return false;

  const candStart = toMinutes(candidate.startTime);
  const candEnd = toMinutes(candidate.endTime);
  if (Number.isNaN(candStart) || Number.isNaN(candEnd)) return false;

  const hasOverlap = bookings.some((b) => {
    if (b.roomId !== candidate.roomId || b.date !== candidate.date) {
      return false;
    }
    const existingStart = toMinutes(b.startTime);
    const existingEnd = toMinutes(b.endTime);
    if (Number.isNaN(existingStart) || Number.isNaN(existingEnd)) {
      return false;
    }

    return candStart < existingEnd && existingStart < candEnd;
  });

  return !hasOverlap;
}

export function createBooking(rooms, bookings, candidate) {
  const safeBookings = Array.isArray(bookings) ? bookings.map((b) => ({ ...b })) : [];
  const safeRooms = Array.isArray(rooms) ? rooms : [];

  const roomExists = safeRooms.some((room) => room.id === candidate?.roomId);
  if (!roomExists) {
    return {
      success: false,
      bookings: safeBookings,
      error: "аудитория табылмады"
    };
  }

  const startMin = toMinutes(candidate?.startTime);
  const endMin = toMinutes(candidate?.endTime);

  if (Number.isNaN(startMin) || Number.isNaN(endMin) || startMin >= endMin) {
    return {
      success: false,
      bookings: safeBookings,
      error: "уақыт аралығы дұрыс емес"
    };
  }

  const available = isRoomAvailable(safeBookings, candidate);
  if (!available) {
    return {
      success: false,
      bookings: safeBookings,
      error: "уақыт аралықтары қабаттасады"
    };
  }

  const newBooking = {
    id: candidate.id,
    roomId: candidate.roomId,
    studentName: candidate.studentName,
    date: candidate.date,
    startTime: candidate.startTime,
    endTime: candidate.endTime
  };

  return {
    success: true,
    bookings: [...safeBookings, newBooking],
    error: null
  };
}