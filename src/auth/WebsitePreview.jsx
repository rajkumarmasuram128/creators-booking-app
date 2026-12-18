import React from "react";
import { Image as Picture, CreditCard, Link } from "lucide-react";

export function WebsitePreview({ user, color, tint, font, type, finish }) {
  return (
    <main className="preview center" style={{ "--brand": color }}>
      <h1>Here’s your website</h1>
      <p>Preview and customize the look — you can always change this later.</p>
      <div className="layout">
        <article style={{ fontFamily: font + ",sans-serif" }}>
          <div className="note">●　●　●　　 creators.app/{user}</div>
          <div className="row">
            <b className="grow">Home　　 Exclusive</b>Log In{" "}
            <span className="brand">Join</span> ✈
          </div>
          <div className="columns">
            <div>
              <div
                className="cover"
                style={{ backgroundImage: "url(/cover.jpg)" }}
              />
              <img className="avatar" src="/portrait.jpg" alt="Maya Chen" />
              <h3>Maya Chen ✓</h3>
              <p>
                Yoga teacher & wellness coach · slow living advocate. Sharing
                what’s helping me build a life that feels good, one mindful step
                at a time. <b>see more</b>
              </p>
              <div className="row">
                <span className="brand">Send Enquiry</span> Connect ﹀
              </div>
              <article>
                Highlights<p>Yoga　Recipes　Studio　Q&A</p>
              </article>
            </div>
            <div>
              <div className="feedFilters">
                <span>All</span>
                <span>Members Only</span>
                <span>Public</span>
              </div>
              <p>Recent</p>
              <p>♡ Pinned　1h ago</p>
              <div className="tiles">
                <span>+3</span>
              </div>
              <p>Sunday market haul · what’s in my studio bag this week</p>
              <p>2h ago</p>
              <p>
                Three things I wish someone told me before my first year of
                teaching yoga: your body will not look like your students’
                bodies, rest is a practice, not a reward, and the… <br />
                see more
              </p>
              <div className="tiles" />
              <p>Studio shoot</p>
              <p>8h ago</p>
            </div>
            <div>
              <article className="brand">
                UPCOMING EVENT
                <h3>Live Q&A: Building a Slow Morning Routine</h3>
                <span className="reminder">Set Reminder</span>
              </article>
              <h3>Subscriptions</h3>
              {["Community ₹199", "Inner Circle ₹599"].map((x) => (
                <article key={x}>
                  {x}
                  <p className="brand">Subscribe</p>
                </article>
              ))}
            </div>
          </div>
        </article>
        <div className="stack">
          <article>
            <h2>Make it yours</h2>
            <p>Pick a look for your site. You can change this anytime.</p>
            <p>Color</p>
            <div className="palette">
              {Object.entries({
                Purple: "#5930ff",
                Charcoal: "#080808",
                Orange: "#ff4d00",
                Red: "#ee2525",
              }).map(([name, c]) => (
                <button
                  key={name}
                  aria-pressed={c === color}
                  className="swatch"
                  onClick={() => tint(c)}
                >
                  <i style={{ background: c }} />
                  {name}
                </button>
              ))}
            </div>
            <p>Font</p>
            {["Geist", "Figtree", "DM Sans", "Urbanist"].map((f) => (
              <button
                key={f}
                style={{
                  fontFamily: f + " Variable",
                  width: "100%",
                  marginBottom: 8,
                  borderColor: f + " Variable" === font ? "black" : "",
                }}
                onClick={() => type(f + " Variable")}
              >
                Aa　{f}
              </button>
            ))}
          </article>
          <article className="stack">
            <div>
              <Picture /> Post exclusive content for your subscribers
            </div>
            <div>
              <CreditCard /> Sell memberships & one-off unlocks
            </div>
            <div>
              <Link /> Replace every other bio link with this one
            </div>
          </article>
        </div>
      </div>
      <div className="row">
        <button className="brand" onClick={finish}>
          Complete Building the Website
        </button>
        <button onClick={finish}>Skip to Dashboard</button>
      </div>
    </main>
  );
}
