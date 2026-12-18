"use client";

import React from "react";
import { Clock } from "lucide-react";
import Image from "next/image";

interface Activity {
  id: number;
  name: string;
  nameKa?: string;
  description?: string;
  duration: string;
  level?: string;
  schedule?: string;
  image?: string;
  color?: string;
}

interface ActivityCardProps {
  activity: Activity;
  index: number;
  isVisible: boolean;
  lang?: "en" | "ka";
}

export default function ActivityCard({
  activity,
  index,
  isVisible,
  lang = "en",
}: ActivityCardProps) {
  const displayName =
    lang === "ka" && activity.nameKa ? activity.nameKa : activity.name;
  const accent = activity.color || "#e11d1d";

  return (
    <>
      <style>{`
        .activity-card .activity-img { transition: transform 0.6s ease; }
        .activity-card:hover .activity-img { transform: scale(1.06); }
        .activity-card:hover { box-shadow: 0 10px 40px rgba(66, 194, 202, 0.18); }
      `}</style>
      <div
        className="activity-card"
        style={{
          borderRadius: "16px",
          overflow: "hidden",
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(30px)",
          transition: `opacity 0.6s ease ${index * 0.08}s, transform 0.6s ease ${index * 0.08}s, box-shadow 0.3s ease`,
          position: "relative",
          aspectRatio: "3 / 2",
          border: `1px solid ${accent}55`,
          background: "#0b0b0b",
        }}
      >
        <Image
          className="activity-img"
          src={activity.image || "/assets/images/activities.png"}
          alt={displayName}
          fill
          sizes="(max-width: 864px) 100vw, 33vw"
          style={{ objectFit: "cover" }}
          loading="lazy"
        />

        {/* Dark fade so the name is always readable */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.05) 25%, rgba(0,0,0,0.55) 60%, rgba(0,0,0,0.92) 100%)",
            zIndex: 1,
          }}
        />

        {/* Duration — top right */}
        <div
          style={{
            position: "absolute",
            top: "0.9rem",
            right: "0.9rem",
            zIndex: 2,
            display: "inline-flex",
            alignItems: "center",
            gap: "0.35rem",
            color: "#fff",
            fontSize: "0.78rem",
            fontWeight: 700,
            letterSpacing: "0.04em",
            padding: "0.35rem 0.7rem",
            borderRadius: "999px",
            background: "rgba(0,0,0,0.55)",
            border: "1px solid rgba(255,255,255,0.15)",
            backdropFilter: "blur(6px)",
          }}
        >
          <Clock size={12} strokeWidth={2.2} />
          {activity.duration}
        </div>

        {/* Name — bottom left */}
        <div
          style={{
            position: "absolute",
            left: "1.25rem",
            right: "1.25rem",
            bottom: "1.1rem",
            zIndex: 2,
          }}
        >
          <h3
            style={{
              margin: 0,
              fontSize: "clamp(1.6rem, 3.2vw, 2.2rem)",
              fontWeight: 900,
              color: "#fff",
              textTransform: "uppercase",
              letterSpacing: "0.04em",
              lineHeight: 1.15,
              textShadow: "0 2px 18px rgba(0,0,0,0.8)",
            }}
          >
            {displayName}
          </h3>
          <div
            style={{
              marginTop: "0.55rem",
              width: "56px",
              height: "3px",
              borderRadius: "3px",
              background: `linear-gradient(90deg, ${accent}, #42c2ca)`,
            }}
          />
        </div>
      </div>
    </>
  );
}
