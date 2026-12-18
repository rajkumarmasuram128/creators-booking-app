import React from "react";
import { ArrowUpRight, CalendarDays } from "lucide-react";

export function Intro({ start }) {
  return (
    <>
      <h1>Bookings</h1>
      <p>Get booked for 1:1 calls by fans and brands.</p>
      <section className="hero">
        <div>
          <small>BOOKINGS · 1:1 CALLS</small>
          <h1>
            Get paid for your time,
            <br />
            and let brands come to you
          </h1>
          <p>
            Fans book paid video or voice calls with you. Brands book calls to
            talk collabs. You set the hours and prices — and approve every
            request.
          </p>
          <button onClick={start}>
            Set up bookings <ArrowUpRight />
          </button>
          <p>
            {" "}
            Takes about 3 minutes. Nothing goes live until you share your link.
          </p>
        </div>
        <div className="sample">
          <article>
            <b>
              Ⓟ　Priya Sharma <span className="right">₹1,500</span>
            </b>
            <p>　　 Video · 30 min · Thu 4:00 PM</p>
            <div className="row">
              <span>Decline</span>
              <span className="dark">Accept</span>
            </div>
          </article>
          <span>♡ Nike wants a collab call</span>
        </div>
      </section>
      <article className="steps">
        <div className="row">
          <small>GET STARTED · 2 STEPS + 2 OPTIONAL</small>
          <span className="progress">0 of 2 done</span>
        </div>
        <div className="columns">
          <div>
            <span className="stepNumber">1</span>
            <h3>Set your hours & prices</h3>
            <p>
              Pick when people can book you and what each call costs — all on
              one page.
            </p>
            <button className="dark" onClick={start}>
              <CalendarDays /> Set hours & prices
            </button>
          </div>
          <div>
            <span className="stepNumber">2</span>
            <h3>
              Let AI take brand calls <small>Optional</small>
            </h3>
            <p>
              Your AI agent talks in your voice, finds out budget and timeline,
              and sends you a summary.
            </p>
          </div>
        </div>
      </article>
    </>
  );
}
