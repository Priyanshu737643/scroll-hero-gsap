"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLImageElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  const percentRef = useRef<HTMLHeadingElement>(null);
  const usersRef = useRef<HTMLHeadingElement>(null);
  const ratingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Headline animation
      gsap.from(".letter", {
        opacity: 0,
        y: 100,
        stagger: 0.05,
        duration: 1.2,
        ease: "power4.out",
      });

      // Stats fade in
      gsap.from(".stat", {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.2,
        delay: 0.5,
        ease: "power3.out",
        onComplete: startCounters,
      });

      // Car scroll animation (UNCHANGED)
      gsap.to(carRef.current, {
        x: 700,
        scale: 1.1,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      // Headline parallax
      gsap.to(headlineRef.current, {
        y: -150,
        opacity: 0.3,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Counter animation
      function startCounters() {
        const percent = { value: 0 };
        const users = { value: 0 };
        const rating = { value: 0 };

        gsap.to(percent, {
          value: 98,
          duration: 2,
          onUpdate: () => {
            if (percentRef.current) {
              percentRef.current.innerText = Math.floor(percent.value) + "%";
            }
          },
        });

        gsap.to(users, {
          value: 120,
          duration: 2.5,
          onUpdate: () => {
            if (usersRef.current) {
              usersRef.current.innerText = Math.floor(users.value) + "K+";
            }
          },
        });

        gsap.to(rating, {
          value: 4.9,
          duration: 2,
          onUpdate: () => {
            if (ratingRef.current) {
              ratingRef.current.innerText = rating.value.toFixed(1) + "★";
            }
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const headline = "WELCOME ITZFIZZ".split("");

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section
        ref={heroRef}
        className="relative h-screen w-full bg-black text-white flex flex-col justify-center items-center overflow-hidden"
      >
        {/* HEADLINE */}
        <h1
          ref={headlineRef}
          className="text-5xl md:text-7xl font-bold tracking-[0.6em] flex"
        >
          {headline.map((char, index) => (
            <span key={index} className="letter">
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>

        {/* STATS */}
        <div className="flex gap-12 mt-10 text-center">
          <div className="stat">
            <h2 ref={percentRef} className="text-3xl font-bold">
              0%
            </h2>
            <p className="text-gray-400 text-sm">Customer Satisfaction</p>
          </div>

          <div className="stat">
            <h2 ref={usersRef} className="text-3xl font-bold">
              0K+
            </h2>
            <p className="text-gray-400 text-sm">Active Users</p>
          </div>

          <div className="stat">
            <h2 ref={ratingRef} className="text-3xl font-bold">
              0★
            </h2>
            <p className="text-gray-400 text-sm">App Rating</p>
          </div>
        </div>

        {/* CAR IMAGE */}
        <img
          ref={carRef}
          src="/car.png"
          alt="car"
          className="absolute bottom-10 left-0 w-[350px] pointer-events-none"
        />
      </section>

      {/* ================= GROWTH SECTION (ONLY THIS ADDED) ================= */}
      <section className="min-h-screen bg-black text-white flex flex-col justify-center items-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center">
          Driving Real Business Growth
        </h2>

        <div className="grid md:grid-cols-3 gap-16 text-center">
          <div>
            <h3 className="text-6xl font-bold text-green-400">300%</h3>
            <p className="mt-4 text-gray-400">Average ROI Increase</p>
          </div>

          <div>
            <h3 className="text-6xl font-bold text-green-400">5M+</h3>
            <p className="mt-4 text-gray-400">Leads Generated</p>
          </div>

          <div>
            <h3 className="text-6xl font-bold text-green-400">150+</h3>
            <p className="mt-4 text-gray-400">Brands Scaled</p>
          </div>
        </div>
      </section>
    </>
  );
}
