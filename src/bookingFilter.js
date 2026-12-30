/** Filter bookings by status ('all', 'booked', or 'cancelled'). */
export function filterBookingsByStatus(bookings, statusFilter) {
  return bookings.filter((booking) => statusFilter === 'all' || booking.status === statusFilter);
}
