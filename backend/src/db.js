let bookings = [];
let nextId = 1;

export const initDB = async () => {
  console.log('In-memory database initialized successfully');
  console.log('Note: Data will be lost when server restarts');
};

export const createBooking = (data) => {
  const booking = {
    id: nextId++,
    ...data,
    createdAt: new Date()
  };
  bookings.push(booking);
  return booking;
};

export const getAllBookings = () => {
  return bookings.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
};

export const deleteBooking = (id) => {
  const index = bookings.findIndex(b => b.id === id);
  if (index !== -1) {
    bookings.splice(index, 1);
    return true;
  }
  return false;
};
