import { rooms, bookings } from "./data/data.js";
import { searchRooms, filterByCapacity } from "./utils/roomUtils.js";
import { createBooking } from "./services/bookingService.js";

const BASE_DATE = "2026-12-10";

function cloneBookings(list) {
  return list.map((item) => ({ ...item }));
}

const found301 = searchRooms(rooms, "301");
const capacityAtLeast30 = filterByCapacity(rooms, 30);
console.log("1. Поиск ('301'):", {
  expected: ["301"],
  actual: found301.map((r) => r.name)
});
console.log("1b. Вместимость >= 30:", {
  expected: ["301", "502"],
  actual: capacityAtLeast30.map((r) => r.name)
});

const res2 = createBooking(rooms, cloneBookings(bookings), {
  id: 2,
  roomId: 1,
  studentName: "Dana",
  date: BASE_DATE,
  startTime: "09:30",
  endTime: "10:30"
});
console.log("2. №301 09:30–10:30:", {
  expected: "Отказ: интервалы пересекаются",
  actual: res2
});

const res3 = createBooking(rooms, cloneBookings(bookings), {
  id: 3,
  roomId: 1,
  studentName: "Aruzhan",
  date: BASE_DATE,
  startTime: "11:30",
  endTime: "12:00"
});
console.log("3. №301 11:30–12:00:", {
  expected: "Успешно: создана новая бронь",
  actual: res3
});

const res4 = createBooking(rooms, cloneBookings(bookings), {
  id: 4,
  roomId: 2,
  studentName: "Dias",
  date: BASE_DATE,
  startTime: "10:00",
  endTime: "11:30"
});
console.log("4. №405 10:00–11:30:", {
  expected: "Успешно: другая аудитория",
  actual: res4
});

const res5 = createBooking(rooms, cloneBookings(bookings), {
  id: 5,
  roomId: 1,
  studentName: "Miras",
  date: BASE_DATE,
  startTime: "11:00",
  endTime: "10:00"
});
console.log("5. №301 11:00–10:00:", {
  expected: "Отказ: некорректный интервал времени",
  actual: res5
});

const res6 = createBooking(rooms, cloneBookings(bookings), {
  id: 6,
  roomId: 999,
  studentName: "Timur",
  date: BASE_DATE,
  startTime: "12:00",
  endTime: "13:00"
});
console.log("6. №999 (roomId: 999):", {
  expected: "Отказ: аудитория не найдена",
  actual: res6
});