import React from "react";

export function Landing({ next }) {
  return (
    <>
      <header className="row">
        <i />
        <nav>Nav 1　　 Nav 2　　 Nav 3　　 Nav 4</nav>
        <div className="row">
          <button className="plain" onClick={() => next("welcome")}>
            Sign In
          </button>
          <button className="dark" onClick={() => next("welcome")}>
            Join as a Creator
          </button>
        </div>
      </header>
      <div className="introText">
        <small>PLACEHOLDER EYEBROW TEXT</small>
        <h1>Lo-Fi Dummy Headline Goes Here</h1>
        <p>
          Placeholder supporting copy for the dummy landing page. This text
          stands in for real messaging until content is finalized.
        </p>
        <button className="dark" onClick={() => next("welcome")}>
          Get Started
        </button>{" "}
        <button
          onClick={() =>
            document
              .querySelector(".placeholder")
              .scrollIntoView({ behavior: "smooth" })
          }
        >
          Learn More
        </button>
      </div>
      <div className="placeholder">IMAGE PLACEHOLDER</div>
    </>
  );
}
