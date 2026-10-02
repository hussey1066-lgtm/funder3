"use client";

import { useEffect, useState } from "react";

type Advert = {
  id: string;
  title: string;
  price: string;
  location: string;
  image: string;
  link: string;
};

const businessAds: Advert[] = [
  {
    id: "biz1",
    title: "Coffee Shop — Fully Equipped",
    price: "€45,000",
    location: "Murcia",
    image: "/demo/business/coffee-shop.jpg",
    link: "/business/buy/biz1",
  },
  {
    id: "biz2",
    title: "Logistics Company — Contracts Included",
    price: "€120,000",
    location: "Alicante",
    image: "/demo/business/logistics.jpg",
    link: "/business/buy/biz2",
  },
  {
    id: "biz3",
    title: "Online Store — High Margin Products",
    price: "€18,000",
    location: "Cartagena",
    image: "/demo/business/online-store.jpg",
    link: "/business/buy/biz3",
  },
];

const propertyAds: Advert[] = [
  {
    id: "prop1",
    title: "3‑Bed Villa with Pool",
    price: "€240,000",
    location: "San Javier",
    image: "/demo/property/villa.jpg",
    link: "/property/buy/prop1",
  },
  {
    id: "prop2",
    title: "Modern Apartment — Sea Views",
    price: "€650/mo",
    location: "Alicante",
    image: "/demo/property/apartment.jpg",
    link: "/property/rent/prop2",
  },
  {
    id: "prop3",
    title: "Land Plot — Ready to Build",
    price: "€80,000",
    location: "Cartagena",
    image: "/demo/property/land.jpg",
    link: "/property/buy/prop3",
  },
];

export default function RotatingAds({ department }: { department: "businesses" | "property" }) {
  const ads = department === "businesses" ? businessAds : propertyAds;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ads.length);
    }, 2500); // rotates every 2.5 seconds

    return () => clearInterval(timer);
  }, [ads.length]);

  const ad = ads[index];

  return (
    <a
      href={ad.link}
      style={{
        display: "block",
        width: "100%",
        background: "#0a2a66",
        color: "white",
        padding: "16px",
        borderRadius: "8px",
        textDecoration: "none",
      }}
    >
      <div style={{ fontSize: "14px", opacity: 0.7, marginBottom: "6px" }}>
        {department}
      </div>

      <div
        style={{
          width: "100%",
          height: "160px",
          backgroundImage: `url(${ad.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "6px",
          marginBottom: "12px",
        }}
      />

      <div style={{ fontSize: "18px", fontWeight: "bold" }}>{ad.title}</div>
      <div style={{ marginTop: "4px" }}>{ad.price}</div>
      <div style={{ opacity: 0.8 }}>{ad.location}</div>
    </a>
  );
}
