import Link from "next/link";
import { Drawing, type DrawingName } from "@/components/Drawing";
import { Polaroid } from "@/components/Polaroid";
import { getSite } from "@/lib/content";
import { shownPages, type PageId } from "@/lib/pages";
import photoLarge from "@/photos/me-640.webp";
import photoSmall from "@/photos/me-320.webp";

const greetings = [
  { language: "ml", text: "നമസ്കാരം" },
  { language: "gu", text: "નમસ્તે" },
  { language: "ta", text: "வணக்கம்" },
  { language: "mr", text: "नमस्कार" },
  { language: "kn", text: "ನಮಸ್ಕಾರ" },
];

const pageDrawings: Record<Exclude<PageId, "home">, DrawingName> = {
  journey: "map",
  work: "laptop",
  "beyond-code": "bicycle",
  "travel-stories": "boarding-pass",
  "say-hello": "paper-plane",
};

export default function Home() {
  const site = getSite();
  const { profile, roleLine } = site;
  return (
    <>
      <div className="hello">
        <Polaroid caption="that’s me">
          <img
            src={photoLarge.src}
            srcSet={`${photoSmall.src} 320w, ${photoLarge.src} 640w`}
            sizes="(max-width: 760px) 206px, 236px"
            width={photoLarge.width}
            height={photoLarge.height}
            alt={profile.photoAlt}
            fetchPriority="high"
          />
        </Polaroid>
        <div className="hello-words">
          <p className="greetings">
            {greetings.map(({ language, text }) => (
              <span key={language} lang={language}>
                {text}
              </span>
            ))}
          </p>
          <h1>hi! i’m aiswarya!</h1>
          <p>{roleLine}</p>
          <p className="soft">welcome! pick something up to learn about me :)</p>
        </div>
      </div>
      <ul className="picks">
        {shownPages(site).map(({ id, href, label }) =>
          id === "home" ? null : (
            <li key={id}>
              <Link className={`pick pick-${pageDrawings[id]}`} href={href}>
                <Drawing name={pageDrawings[id]} />
                <span>{label}</span>
              </Link>
            </li>
          ),
        )}
      </ul>
    </>
  );
}
