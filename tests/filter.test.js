import {readFileSync} from 'node:fs';
import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {filterBookingsByStatus} from '../src/bookingFilter.js';

describe('MyBookings status filter', () => {
  const sample = [
    {id: 1, title: 'Họp 1', status: 'booked'},
    {id: 2, title: 'Họp 2', status: 'cancelled'},
    {id: 3, title: 'Họp 3', status: 'booked'},
  ];

  it('filters all, booked, and cancelled bookings', () => {
    assert.deepEqual(filterBookingsByStatus(sample, 'all').map((b) => b.id), [1, 2, 3]);
    assert.deepEqual(filterBookingsByStatus(sample, 'booked').map((b) => b.id), [1, 3]);
    assert.deepEqual(filterBookingsByStatus(sample, 'cancelled').map((b) => b.id), [2]);
  });

  it('reflects status change immediately after cancelling a booking', () => {
    const afterCancel = sample.map((b) => (b.id === 1 ? {...b, status: 'cancelled'} : b));
    assert.deepEqual(filterBookingsByStatus(afterCancel, 'booked').map((b) => b.id), [3]);
    assert.deepEqual(filterBookingsByStatus(afterCancel, 'cancelled').map((b) => b.id), [1, 2]);
  });

  it('MyBookingsView includes bookings in useMemo deps and has no delete action', () => {
    const source = readFileSync(new URL('../src/MyBookingsView.jsx', import.meta.url), 'utf8');
    assert.match(source, /\[bookings,\s*statusFilter\]/);
    assert.doesNotMatch(source, /method:\s*['"]DELETE['"]/);
    assert.doesNotMatch(source, /handleDelete/);
  });
});
