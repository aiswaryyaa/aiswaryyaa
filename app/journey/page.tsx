import type { Metadata } from "next";
import { NextLink } from "@/components/NextLink";
import { PageIntro } from "@/components/PageIntro";
import { getSite } from "@/lib/content";

export const metadata: Metadata = { title: "Journey" };

export default function Journey() {
  const { profile, journey } = getSite();
  return (
    <>
      <PageIntro title="a route, not a single address" line={journey.line} />
      <ol className="route">
        {journey.stops.map(({ number, city, note, isNow }) => (
          <li key={number} className={isNow ? "stop stop-now" : "stop"}>
            <span className="stop-marker" aria-hidden="true">
              {number}
            </span>
            <div>
              <h2>{city}</h2>
              <p>{note}</p>
              {isNow && <p className="stop-tag">here now</p>}
            </div>
            {isNow && <Plane />}
          </li>
        ))}
        <li className="stop stop-next">
          <span className="stop-marker" aria-hidden="true">
            ?
          </span>
          <div>
            <h2>Next stop?</h2>
            <p>{profile.nextStop}</p>
          </div>
        </li>
      </ol>
      <NextLink after="journey" />
    </>
  );
}

/** Flies down the route towards the next stop. */
function Plane() {
  return (
    <svg className="stop-plane" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
    </svg>
  );
}
