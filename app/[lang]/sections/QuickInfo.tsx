"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Clock, Phone } from "lucide-react";
import { useDictionary } from "@/app/context/DictionaryContext";
import { MAP_LINKS } from "@/components/LocationsCard";

const GRADIENT = "linear-gradient(90deg, #cc0000, #e11d1d, #42c2ca, #2dd4bf)";
const ACCENT = "#42c2ca";
const RED = "#e11d1d";
const PHONE_HREF = "tel:+995322560109";

export default function QuickInfo() {
  const { dict, lang } = useDictionary();
  const t = dict.quickInfo;
  const cards = dict.locationsPage.cards;
  const plans = dict.pricingPage.plans;

  const branches = [cards.card1, cards.card2].map((c, i) => ({
    ...c,
    map: MAP_LINKS[i],
  }));

  const prices = [
    { name: plans.unlimited.badge, price: plans.unlimited.price, unit: t.perMonth, hours: `${plans.unlimited.startTime}–${plans.unlimited.endTime}` },
    { name: plans.dayPass.badge, price: plans.dayPass.price, unit: t.perMonth, hours: `${plans.dayPass.startTime}–${plans.dayPass.endTime}` },
    { name: plans.singleVisit.badge, price: plans.singleVisit.price, unit: t.perVisit, hours: "" },
  ];

  return (
    <>
      <style>{`
        .qi-section { max-width: 1400px; margin: 0 auto; padding: 6rem 3rem 2rem; }
        .qi-title {
          display: inline-block;
          font-size: clamp(2.5rem, 6vw, 5rem); font-weight: 900; margin: 0 0 0.75rem;
          background: ${GRADIENT}; -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent; letter-spacing: 0.05em; line-height: 1.15;
          filter: drop-shadow(0 0 20px rgba(204, 0, 0, 0.3));
        }
        .qi-text { display: block; color: #aaa; font-size: clamp(1rem, 2vw, 1.2rem); margin: 0 0 2.5rem; }
        .qi-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
        .qi-card {
          background: rgba(15, 15, 15, 0.8); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px; padding: 1.75rem; backdrop-filter: blur(8px);
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .qi-card:hover { border-color: rgba(66,194,202,0.35); box-shadow: 0 8px 32px rgba(66,194,202,0.12); }
        .qi-name { color: #fff; font-size: 1.4rem; font-weight: 800; margin: 0 0 1rem; }
        .qi-row { display: flex; align-items: center; gap: 0.6rem; color: rgba(255,255,255,0.85); margin-bottom: 0.6rem; font-size: 1rem; }
        .qi-actions { display: flex; gap: 0.75rem; margin-top: 1.25rem; flex-wrap: wrap; }
        .qi-btn {
          display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.7rem 1.4rem;
          border-radius: 999px; font-weight: 700; font-size: 0.95rem; text-decoration: none;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .qi-btn:hover { transform: translateY(-2px); }
        .qi-btn-main { color: #fff; background: ${GRADIENT}; box-shadow: 0 0 24px rgba(204,0,0,0.35); }
        .qi-btn-ghost { color: #fff; border: 1px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.04); }
        .qi-prices { margin-top: 1.5rem; display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
        .qi-price { background: rgba(15,15,15,0.8); border: 1px solid rgba(204,0,0,0.25); border-radius: 16px; padding: 1.25rem; text-align: center; }
        .qi-price-name { color: #aaa; font-size: 0.95rem; margin-bottom: 0.35rem; }
        .qi-price-value { color: #fff; font-size: 2rem; font-weight: 900; }
        .qi-price-unit { color: #aaa; font-size: 0.9rem; font-weight: 400; }
        .qi-price-hours { color: ${ACCENT}; font-size: 0.85rem; margin-top: 0.25rem; min-height: 1em; }
        .qi-more { display: inline-block; margin-top: 1.25rem; color: ${ACCENT}; font-weight: 700; text-decoration: none; }
        .qi-more:hover { text-decoration: underline; }
        @media (max-width: 900px) {
          .qi-section { padding: 4rem 1.25rem 1rem; text-align: center; }
          .qi-grid, .qi-prices { grid-template-columns: 1fr; }
          .qi-card { text-align: left; }
          .qi-actions { justify-content: flex-start; }
        }
      `}</style>

      <section className="qi-section">
        <h2 className="qi-title">{t.title}</h2>
        <p className="qi-text">{t.text}</p>

        <div className="qi-grid">
          {branches.map((b) => (
            <div key={b.name} className="qi-card">
              <h3 className="qi-name">{b.name}</h3>
              <div className="qi-row">
                <MapPin size={18} color={RED} style={{ flexShrink: 0 }} />
                <span>{b.address}, {b.city}</span>
              </div>
              <div className="qi-row">
                <Clock size={18} color={ACCENT} style={{ flexShrink: 0 }} />
                <span>{b.hours}</span>
              </div>
              <div className="qi-row">
                <Phone size={18} color={RED} style={{ flexShrink: 0 }} />
                <span>032 256 01 09</span>
              </div>
              <div className="qi-actions">
                <a className="qi-btn qi-btn-main" href={PHONE_HREF}>
                  <Phone size={16} /> {t.call}
                </a>
                <a className="qi-btn qi-btn-ghost" href={b.map} target="_blank" rel="noopener noreferrer">
                  <MapPin size={16} /> {t.map}
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="qi-prices">
          {prices.map((p) => (
            <div key={p.name} className="qi-price">
              <div className="qi-price-name">{p.name}</div>
              <div className="qi-price-value">
                {p.price} ₾ <span className="qi-price-unit">/ {p.unit}</span>
              </div>
              <div className="qi-price-hours">{p.hours}</div>
            </div>
          ))}
        </div>
        <Link className="qi-more" href={`/${lang}/pricing`}>
          {t.allPrices} →
        </Link>
      </section>
    </>
  );
}
