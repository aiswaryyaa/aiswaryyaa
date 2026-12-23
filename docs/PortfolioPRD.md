# Personal portfolio website PRD

Dec 23, 2026 · @Aiswarya Pradeep

## Summary

This is a personal portfolio for Aiswarya Pradeep, a senior software developer at Thoughtworks in Singapore. It shows her work first, then the person behind it: her journey, hobbies and travels.

The main requirement is that the site keeps up with her life. Adding, changing or removing a company, city, trip or hobby should be a small content edit, with no redesign and no page code to change.

A draft website and matching Figma screens exist. In the draft, only the Work page can be updated this way. Journey, Beyond code and Travel stories still need the same treatment.

## Goals

1. A recruiter can tell who Aiswarya is, what she does and how to reach her from the home page and one more click.
2. Aiswarya can add, change or remove a job, city, trip or hobby herself by editing content in one place.
3. Everyone can use the site, on any screen size, in light or dark, with a keyboard or a screen reader.
4. It feels personal and hand-drawn, not like a template.

## Who it is for

| Visitor | What they need | Where they go |
| --- | --- | --- |
| Recruiters and hiring managers | Current role, projects, tools, CV | Work, Say hello |
| Developers and colleagues | What she has built, her code | Work, GitHub |
| Friends and fellow travellers | Trips, hobbies, drawings | Travel stories, Beyond code, Instagram |
| Aiswarya, as editor | A quick, safe way to update content | The content file |

## Out of scope

- A blog, comments or visitor accounts
- A contact form: people write by email, LinkedIn or Instagram
- An artwork gallery: “i draw too” links to Behance

## Pages

The site has six pages, in this order in the header.

| Page | What it shows | How it is updated in the draft |
| --- | --- | --- |
| Home | Photo, greeting in five Indian languages, current role, five drawings that link to the other pages | Role line comes from the Work list; the city is typed separately |
| Journey | Cities from Kerala to Singapore, then “Next stop?” | Page code |
| Work | Companies and projects, newest first, with CV and GitHub links | Editable list |
| Beyond code | Travel, yoga, swimming, cycling and drawing, as polaroids | Page code |
| Travel stories | Six boarding passes, from Rajasthan to Thailand | Page code |
| Say hello | Email, CV, GitHub, LinkedIn, Instagram | Page code |

## Keeping the site up to date

All changing content lives in one content file, separate from the design. Each page draws itself from its own list, so adding or removing an item never means touching layout.

| When this happens | Aiswarya edits | The site updates by itself |
| --- | --- | --- |
| She joins a new company | Adds the company at the top of the Work list and gives the old role an end date | Work page order, company dates and role range, role line on Home |
| She starts a new project or is promoted | Adds a project under the current company | Work page, role line on Home |
| She moves city | Adds a stop to the Journey list | Stop numbers, the highlighted “here now” stop, “now in…” on Journey, city on Home |
| She takes a trip | Adds a trip to the Travel list | A new boarding pass, with its colour chosen in turn |
| She picks up a hobby | Adds a hobby to the Beyond code list | A new polaroid in the grid |
| A link or the CV changes | Edits it once in the Links list | Every page that uses that link |

### Removing or hiding items

Any item can be deleted from its list, or hidden by marking it “hidden”. Hiding keeps the text and photos for later, so it is the safer choice when unsure.

| What is removed | What the site does |
| --- | --- |
| A project | The Work page closes the gap, and company dates and role range are worked out again |
| A company | All its projects go with it; if it was the current one, Home follows the between-jobs rule below |
| A journey stop | Stops are renumbered; if it was the last one, the stop before it becomes “here now” and Home’s city changes |
| A trip | Its boarding pass and photo page go, and the remaining passes fill the space |
| A hobby | Its polaroid goes, and the grid rearranges |
| A link or the CV | It disappears from every page that used it, leaving no dead buttons |

- **Empty lists:** if the last trip or hobby is removed, that page leaves the header, the drawings on Home and the “next” links. It returns when an item is added.
- **Always kept:** the site needs at least one journey stop and one way to contact her. Removing the last one stops the update with a message.
- **Old links:** a shared link to a removed trip opens Travel stories, and a link to a removed page opens Home.
- **Undo:** any deleted item can be brought back from the content file’s history.
- **Photos:** deleting a trip also takes its photos off the public site. Copies may remain in the file history, so a photo that must be fully erased is removed from there too.

### What each item holds

| List | Required | Optional |
| --- | --- | --- |
| Company | Name, at least one project | None |
| Project | Title, role, place, start, end or “now”, one or more points | Tools |
| Journey stop | City, one line about it | None |
| Trip | Destination, country, places or a short line | Drawing, photos, dates, a memory |
| Hobby | Name or caption | Drawing or photo, link |
| Link | Label, address | None |

### Rules for unusual cases

- **Job and city are independent.** Changing company does not move her on Journey, and moving city does not change Work.
- **Between jobs:** when no project ends in “now”, Home shows a line she writes herself, such as “open to new roles”.
- **Returning to a city:** the same city can appear twice as two stops.
- **No picture yet:** a trip or hobby without a drawing gets a simple default one, so nothing waits on artwork.
- **Missing optional details:** the line is left out, with no empty gaps or “N/A”.
- **Mistakes:** if a required field is missing, the update stops with a message naming the item, and the live site stays as it was.
- **Growth:** pages must still look right with 5 companies, 15 stops, 30 trips and 15 hobbies.

## Requirements

### Must have

- One content file feeds Home, Journey, Work, Beyond code, Travel stories and Say hello.
- Each list in the file starts with a short note and an example to copy.
- Every page has its own link that can be shared and works with the browser’s back button.
- Light and dark themes: follow the device at first, then remember the visitor’s choice.
- Layouts work from 320 px phones to wide computer screens without sideways scrolling.
- Pages change with a short transition, which is off for visitors who ask for reduced motion.

### Accessibility

The target is WCAG 2.2 level AA.

- Text contrast of at least 4.5:1 in both themes
- Full keyboard use, with visible focus and a skip link
- Buttons and menu links at least 44 px tall
- Text descriptions for photos, and drawings hidden from screen readers when they only decorate
- Each greeting marked with its language, so screen readers pronounce it properly
- Text that still fits when enlarged to 200%

### Look and feel

- Hand-drawn scrapbook style: polaroids, boarding passes and a dotted route
- Handwriting for headings, typewriter for small details, a highly readable font for body text
- Calm home page: photo and greeting first, drawings smaller below

### Speed and privacy

- The main content appears within 2.5 seconds on a typical mobile connection.
- Trip photos are resized and load only when needed.
- No tracking cookies. Email is the only private contact detail shown.

## Release plan

1. **Launch.** Move Journey, Beyond code, Travel stories and links into the content file, then put the site on a public address.
2. **Trip photos.** Selecting a boarding pass opens that trip’s photos and a short memory. Trips without photos stay as plain passes.
3. **Later ideas.** A home page that offers “my work” and “beyond work” as two paths, and an edit screen in place of the content file.

## Ready to launch when

- [ ] A test company, city, trip and hobby can each be added, hidden, deleted and brought back by editing only the content file
- [ ] Each of those edits takes under 10 minutes
- [ ] Home and Journey show the new role and city without a second edit
- [ ] Deleting items leaves no gaps, wrong numbers or dead links, and a missing required field gives a clear message and leaves the live site unchanged
- [ ] All six pages pass an accessibility check in light and dark, on phone and computer
- [ ] Someone who doesn’t know Aiswarya can find her current role and contact details within 30 seconds
- [ ] The CV opens in a private browser window and shows no phone number or home address

## Open questions

| Question | Suggested answer |
| --- | --- |
| How will updates be made? | Edit the content file on GitHub, and the site rebuilds itself. This suits a developer and keeps a history to undo from. |
| Where will the site live, and at what address? | A free static host with a personal domain |
| Which framework, if any? | A static site with no database; the choice is Aiswarya’s |
| What does each trip page need? | 6 to 8 photos and one line of memory, starting with Rajasthan |
| Which work results can be shared publicly? | One measurable result per project, cleared against client confidentiality |
| Should the site say she is open to work? | Off by default, as one line she can switch on |

## Risks

- **Content goes stale.** Keep edits small, and review the site whenever the CV changes.
- **Client confidentiality.** Describe projects without client names, as the draft does.
- **Photos of other people.** Ask before posting anyone recognisable.
