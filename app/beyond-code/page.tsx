import type { Metadata } from "next";
import { Drawing } from "@/components/Drawing";
import { NextLink } from "@/components/NextLink";
import { PageIntro } from "@/components/PageIntro";
import { Polaroid } from "@/components/Polaroid";
import { SmartLink } from "@/components/SmartLink";
import { getSite } from "@/lib/content";
import type { Hobby } from "@/lib/content/rules";

export const metadata: Metadata = { title: "Beyond code" };

export default function BeyondCode() {
  return (
    <>
      <PageIntro
        title="when i’m not coding"
        line="trips near and far, and always a new hobby. learning makes me feel cultivated."
      />
      <ul className="hobbies">
        {getSite().hobbies.map((hobby, index) => (
          <li key={index}>
            <Polaroid caption={<Caption {...hobby} />}>
              <Drawing name={hobby.drawing} fill />
            </Polaroid>
          </li>
        ))}
      </ul>
      <NextLink after="beyond-code" />
    </>
  );
}

function Caption({ caption, link }: Hobby) {
  if (!link) return caption;
  return (
    <SmartLink className="polaroid-link" address={link.address}>
      {caption}
      <span className="visually-hidden">, {link.label}</span>
    </SmartLink>
  );
}
