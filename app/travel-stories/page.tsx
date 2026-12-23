import type { Metadata } from "next";
import { ContentLink } from "@/components/ContentLink";
import { Drawing } from "@/components/Drawing";
import { NextLink } from "@/components/NextLink";
import { PageIntro } from "@/components/PageIntro";
import { Redirect } from "@/components/Redirect";
import { WrongTurn } from "@/components/WrongTurn";
import { getSite } from "@/lib/content";

export const metadata: Metadata = { title: "Travel stories" };

export default function TravelStories() {
  const { profile, trips } = getSite();
  if (trips.length === 0) {
    return (
      <>
        <Redirect to="/" />
        <WrongTurn />
      </>
    );
  }
  const [firstName] = profile.name.split(" ");
  return (
    <>
      <PageIntro title="travel stories" line="from long weekends to trips of more than a week" />
      <ul className="passes">
        {trips.map(({ destination, country, line, drawing, colour }, index) => (
          <li key={index} className={`pass pass-${colour}`}>
            <div className="pass-top">
              <span>{firstName} air</span>
              <span>{country}</span>
            </div>
            <h2>{destination}</h2>
            <Drawing name={drawing} fill />
            <p className="pass-line">{line}</p>
          </li>
        ))}
      </ul>
      <div className="link-row">
        <ContentLink id="instagram" />
      </div>
      <NextLink after="travel-stories" />
    </>
  );
}
