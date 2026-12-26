"use client";

import { useState } from "react";

// Client ke hisaab se bas yeh 3 cheezein badlo
const BIZ = {
  name: "Dhobi Express",
  phone: "919999999999", // 91 + number, bina + ke
  hours: "Open daily, 8 am to 9 pm",
};

const SERVICES = [
  { id: "fold", name: "Wash and fold", price: 79, unit: "kg" },
  { id: "iron", name: "Wash and iron", price: 109, unit: "kg" },
  { id: "press", name: "Steam press", price: 15, unit: "piece" },
  { id: "dry", name: "Suit dry cleaning", price: 299, unit: "piece" },
];

const STEPS = [
  ["Book a pickup", "Send your order and address on WhatsApp."],
  ["We clean", "Your clothes are washed, dried and pressed."],
  ["Delivered home", "Fresh clothes back within 48 hours."],
];

export default function LaundrySite() {
  const [qty, setQty] = useState({});
  const [address, setAddress] = useState("");

  const change = (id, by) =>
    setQty((q) => ({ ...q, [id]: Math.max(0, (q[id] || 0) + by) }));

  const total = SERVICES.reduce((sum, s) => sum + s.price * (qty[s.id] || 0), 0);
  const items = SERVICES.filter((s) => qty[s.id]).map(
    (s) => `${s.name}: ${qty[s.id]} ${s.unit}`
  );
  const message = [
    `Hi ${BIZ.name}, I want to book a pickup.`,
    ...items,
    `Estimate: ₹${total}`,
    `Address: ${address}`,
  ].join("\n");
  const whatsapp = `https://wa.me/${BIZ.phone}?text=${encodeURIComponent(message)}`;

  const round = "h-8 w-8 rounded-full border border-blue-900 font-bold hover:bg-yellow-300";

  return (
    <div className="min-h-screen bg-sky-100 font-sans text-blue-950">
      <header className="mx-auto flex max-w-5xl items-center justify-between p-5">
        <span className="text-xl font-extrabold">{BIZ.name}</span>
        <nav className="flex items-center gap-4 text-sm font-medium">
          <a href="#how" className="hover:underline">How it works</a>
          <a href="#order" className="rounded-full bg-blue-900 px-4 py-2 text-white">Book pickup</a>
        </nav>
      </header>

      <main className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-10 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
            Laundry day, without the laundry.
          </h1>
          <p className="mt-5 max-w-md text-lg">
            We pick up your clothes, clean and press them, and bring them back to your door.
          </p>
        </div>
<h1>Hii me govind hu</h1>
        <section id="order" className="rounded-lg border-2 border-dashed border-blue-900 bg-white p-6">
          <h2 className="text-2xl font-bold">Your laundry slip</h2>
          {SERVICES.map((s) => (
            <div key={s.id} className="flex items-center justify-between gap-3 border-b border-sky-100 py-3">
              <div>
                <p className="font-semibold">{s.name}</p>
                <p className="text-sm text-slate-600">₹{s.price} per {s.unit}</p>
              </div>
              <div className="flex items-center gap-3">
                <button className={round} onClick={() => change(s.id, -1)} aria-label={`Remove ${s.name}`}>−</button>
                <span className="w-6 text-center">{qty[s.id] || 0}</span>
                <button className={round} onClick={() => change(s.id, 1)} aria-label={`Add ${s.name}`}>+</button>
              </div>
            </div>
          ))}
          <p className="my-4 flex justify-between text-xl font-bold">
            <span>Estimate</span>
            <span>₹{total}</span>
          </p>
          <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Pickup address"
            aria-label="Pickup address"
            className="w-full rounded border border-slate-300 p-3"
          />
          <a href={whatsapp} target="_blank" rel="noreferrer" className="mt-3 block rounded bg-yellow-300 p-3 text-center font-bold hover:bg-yellow-400">
            Send order on WhatsApp
          </a>
        </section>
      </main>

      <section id="how" className="bg-blue-900 text-white">
        <ol className="mx-auto grid max-w-5xl gap-8 px-5 py-12 md:grid-cols-3">
          {STEPS.map(([title, text], i) => (
            <li key={title}>
              <p className="text-3xl font-extrabold text-yellow-300">{i + 1}</p>
              <h3 className="mt-2 text-lg font-bold">{title}</h3>
              <p className="mt-1 text-sky-100">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <footer className="p-6 text-center text-sm">
        <p>{BIZ.hours}</p>
        <a href={`tel:+${BIZ.phone}`} className="font-bold underline">Call +{BIZ.phone}</a>
      </footer>
    </div>
  );
}
