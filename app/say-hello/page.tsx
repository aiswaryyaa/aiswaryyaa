import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { SmartLink } from "@/components/SmartLink";
import { getSite } from "@/lib/content";

export const metadata: Metadata = { title: "Say hello" };

export default function SayHello() {
  const { profile, contacts } = getSite();
  return (
    <>
      <PageIntro title="say hello" line={profile.contactLine} />
      <ul className="contacts">
        {contacts.map(({ label, address, tag, detail }) => (
          <li key={address} className="card">
            <p className="contact-tag">{tag}</p>
            <h2>
              <SmartLink className="cover-link" address={address}>
                {label}
              </SmartLink>
            </h2>
            <p className="contact-detail">{detail}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
