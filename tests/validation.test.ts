import test from "node:test";
import assert from "node:assert/strict";
import {
  bookingContactSchema,
  bookingSchema,
  quoteRequestSchema,
} from "../src/lib/validation.ts";

const validBooking = {
  quoteToken: "a".repeat(24),
  vehicleId: "vito",
  customerName: "John Doe",
  phone: "+90 552 879 81 99",
  email: "john@example.com",
  pickupAddress: "Airport Terminal 1",
  dropoffAddress: "Cesme Marina",
  date: "2026-11-27",
  time: "14:30",
  passengerCount: 2,
  luggageCount: 2,
};

test("quote request accepts a valid payload", () => {
  const parsed = quoteRequestSchema.safeParse({
    destinationId: "konak",
    direction: "from_airport",
    passengers: 2,
  });
  assert.equal(parsed.success, true);
});

test("quote request rejects invalid direction, capacity and destination", () => {
  const base = {
    destinationId: "konak",
    direction: "from_airport",
    passengers: 2,
  };

  assert.equal(
    quoteRequestSchema.safeParse({ ...base, direction: "sideways" }).success,
    false,
  );
  assert.equal(
    quoteRequestSchema.safeParse({ ...base, passengers: 0 }).success,
    false,
  );
  assert.equal(
    quoteRequestSchema.safeParse({ ...base, passengers: 101 }).success,
    false,
  );
  assert.equal(
    quoteRequestSchema.safeParse({ ...base, destinationId: "" }).success,
    false,
  );
});

test("booking accepts a valid payload and applies optional defaults", () => {
  const parsed = bookingSchema.safeParse(validBooking);
  assert.equal(parsed.success, true);
  if (parsed.success) {
    assert.equal(parsed.data.website, undefined);
    assert.equal(parsed.data.flightNumber, "");
    assert.equal(parsed.data.note, "");
    assert.equal(parsed.data.locale, "tr");
  }
});

test("booking rejects an over-long honeypot value", () => {
  assert.equal(
    bookingSchema.safeParse({ ...validBooking, website: "http://spam.example" })
      .success,
    false,
  );
  assert.equal(
    bookingSchema.safeParse({ ...validBooking, website: "" }).success,
    true,
  );
});

test("contact fields reject malformed values", () => {
  const valid = {
    customerName: validBooking.customerName,
    phone: validBooking.phone,
    email: validBooking.email,
    pickupAddress: validBooking.pickupAddress,
    dropoffAddress: validBooking.dropoffAddress,
  };
  assert.equal(bookingContactSchema.safeParse(valid).success, true);

  assert.equal(
    bookingContactSchema.safeParse({ ...valid, customerName: "A" }).success,
    false,
  );
  assert.equal(
    bookingContactSchema.safeParse({ ...valid, phone: "abc" }).success,
    false,
  );
  assert.equal(
    bookingContactSchema.safeParse({ ...valid, email: "not-an-email" }).success,
    false,
  );
  assert.equal(
    bookingContactSchema.safeParse({ ...valid, pickupAddress: "x" }).success,
    false,
  );
  assert.equal(
    bookingContactSchema.safeParse({ ...valid, dropoffAddress: "x" }).success,
    false,
  );
});
