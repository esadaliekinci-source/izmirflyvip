import test from "node:test";
import assert from "node:assert/strict";
import {
  buildWhatsAppMessage,
  whatsappUrl,
  whatsappWebUrl,
  type WhatsAppBooking,
} from "../src/lib/whatsapp.ts";
import { siteConfig } from "../src/lib/config.ts";

const booking: WhatsAppBooking = {
  reference: "IZM-2026-0001",
  from: "İzmir Adnan Menderes Havalimanı",
  to: "Çeşme",
  pickupAddress: "İzmir Adnan Menderes Havalimanı",
  dropoffAddress: "Çeşme",
  date: "2026-11-27",
  time: "14:30",
  vehicle: "Mercedes Vito",
  passengers: 2,
  luggage: 2,
  price: 4000,
  name: "John Doe",
  phone: "+90 555 111 22 33",
  flightNumber: "TK1234",
  note: "Child seat",
};

test("message contains the reference and localized booking details", () => {
  const message = buildWhatsAppMessage(booking);
  assert.ok(message.includes("IZM-2026-0001"));
  assert.ok(message.includes("27.11.2026"));
  assert.ok(message.includes("TK1234"));
  assert.ok(message.includes("Child seat"));
  assert.ok(message.includes("Ad Soyad: John Doe"));
});

test("message omits address lines when they equal the route endpoints", () => {
  const message = buildWhatsAppMessage(booking);
  assert.ok(!message.includes("Alınış adresi"));
  assert.ok(!message.includes("Bırakılacak adres"));
});

test("message never embeds the business phone literal", () => {
  const message = buildWhatsAppMessage(booking);
  assert.ok(!message.includes(siteConfig.whatsappNumber));
});

test("whatsappUrl encodes the message in the wa.me link", () => {
  const text = buildWhatsAppMessage(booking);
  const url = whatsappUrl("905528798199", text);

  assert.ok(url.startsWith("https://wa.me/905528798199?text="));
  assert.ok(url.includes(encodeURIComponent(text)));
  assert.equal(decodeURIComponent(url.split("text=")[1]), text);
});

test("whatsappWebUrl encodes the message for web.whatsapp.com", () => {
  const text = buildWhatsAppMessage(booking);
  const url = whatsappWebUrl("905528798199", text);

  assert.ok(
    url.startsWith("https://web.whatsapp.com/send?phone=905528798199&text="),
  );
  assert.equal(decodeURIComponent(url.split("text=")[1]), text);
});
