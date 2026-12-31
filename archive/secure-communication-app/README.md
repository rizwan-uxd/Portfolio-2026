# SecureLine case study (hidden)

Owner, 2026-12-31: the Secure Communication App (SecureLine) case study is off the site, with no traces in the pages,
the sitemap, the JavaScript bundles or the public files. Everything needed to bring it back is kept here.

- `images/` is `public/images/work/secure-communication-app/`. Move it back there.
- The two preview scenes stay in `components/preview/scenes/secure-communication/` and `secure-communication-grid/`.
  They are no longer imported. Re-register them in `REAL_SCENES` in `components/preview/project-preview.tsx`:
  `"secure-communication-app:featured"` (SecureCommunicationScene, secureCommunicationTimeline) and
  `"secure-communication-app:grid"` (SecureCommunicationGridScene, secureCommunicationGridTimeline).
- The code below was cut from the files named in each heading. Paste each piece back where its heading says.

```ts
// ---- lib/content.ts — entry in `works` (after DubaiNow)
  {
    slug: "secure-communication-app",
    title: "Secure Communication App",
    metric: "3 months",
    metricLabel: "Dev time saved",
    metricNote: "One design system served two product lines.",
    chip: "Design systems",
    summary: "Designed a secure enterprise communication platform for iOS, Android and desktop, on a scalable design system with light and dark themes that standardised workflows across two product lines.",
    overview: [
      "SecureLine is a secure communication application designed for the defence industry. Its military-grade encryption lets employees within the organisation collaborate and share information seamlessly, schedule meetings, message each other, and hold voice and video calls.",
      "This case study explores the journey of converting a one line sentence from leadership to a full scale enterprise application with a custom built design system to a highest level of security, highlighting the challenges faced, the approach taken to address them, and the results achieved."
    ],
    facts: [
      {
        label: "Role",
        value: "Senior Product Designer"
      },
      {
        label: "Services",
        value: "UX, Design system"
      }
    ],
    initialScreens: 2,
    screens: [
      {
        src: "/images/work/secure-communication-app/banner.png",
        w: 2560,
        h: 1440,
        alt: "Secure Communication App"
      },
      {
        src: "/images/work/secure-communication-app/detail-1.png",
        w: 1400,
        h: 866,
        alt: "Secure Communication App, process detail 1"
      },
      {
        src: "/images/work/secure-communication-app/detail-2.png",
        w: 1290,
        h: 740,
        alt: "Secure Communication App, process detail 2"
      }
    ],
    client: "Confidential",
    year: "2024"
  },

// ---- lib/content.ts — `graphSection.tour`, step after DubaiNow
    { node: "secure-comms", title: "Secure Communication App", body: "A scalable design system with reusable components saved 3 months of development time." },

// ---- lib/case-studies.ts — entry in `caseStudies` (after Hajj), with its comment
  {
    // Rebuilt 2026-11-04 from three of the owner's sources: the live site, the Behance project "SecureLine Communication App"
    // (gallery 210562981) and the one-page PDF portfolio (case study 01). Owner, 2026-11-04: the name is SecureLine
    // (the screens still show SecureLine until re-exported), there was no access to users, the app was built in Flutter,
    // and the PDF is correct wherever it speaks. The saving is 3 months of development time (CV, works card, graph, AI twin; only the old page said 2). The PDF
    // names the client, but the page keeps it confidential. Key screens and the semantic colours are exports from the owner's
    // Figma files (Connect Me, TDS v1.2, 2026-11-04); the hero is still a crop of the Behance file.
    slug: "secure-communication-app",
    title: ["Secure Communication", "App"],
    eyebrow: "Design systems",
    subtitle: "Took a one-line brief from leadership to SecureLine, a secure communication app for iOS, Android and desktop, built on a design system that saved 3 months of development time.",
    summary: "Took a one-line brief from leadership to SecureLine, a secure communication app for iOS, Android and desktop, built on a design system that saved 3 months of development time.",
    tags: ["Enterprise communication", "iOS, Android + desktop", "Light + dark themes"],
    links: [{ label: "Behance case study", href: "https://www.behance.net/gallery/210562981/SecureLine-Communication-App" }],
    meta: [
      { label: "Client", value: "Confidential" },
      { label: "Year", value: "2024" },
      { label: "Role", value: "Senior Product Designer, concept to post-launch" },
      { label: "Platforms", value: "iOS, Android, desktop native" },
      { label: "Impact", value: "3 months of development time saved" },
    ],
    hero: { src: `${secure}/hero-dark.jpg`, w: 1400, h: 800, alt: "SecureLine on a laptop: the home screen with today’s meetings, recent chats, the Daily standup participants and its group chat." },
    thumbnail: `${secure}/banner.png`,
    sections: [
      {
        eyebrow: "Overview",
        title: "Overview",
        body: [
          { type: "text", text: "SecureLine is a secure communication application designed for the defence industry. Its military-grade encryption lets employees across the organisation collaborate and share information: they schedule meetings, message each other, and hold voice and video calls." },
          { type: "text", muted: true, text: "As Senior Product Designer I owned the design from concept to post-launch, and delivered and supported two product lifecycles." },
          {
            type: "cards",
            items: [
              { icon: "target", art: "team-chat", label: "Project goal", body: "Design an enterprise communication app for secure communication between employees inside the organisation." },
              { icon: "users", art: "one-app", label: "Users", body: "Employees within the client organisation, who needed one app for official communication and scheduling." },
              { icon: "layers", art: "legacy-layers", label: "Constraint", body: "New designs had to build on the organisation’s existing legacy application framework and its system rules." },
            ],
          },
        ],
      },
      {
        eyebrow: "The problem",
        title: "A one-line brief",
        body: [
          { type: "text", text: "There were no product requirements, only one line from leadership: build an enterprise app for all internal employee communication. Enterprise communication platforms already existed, but none could be tailored to the organisation’s employees or meet its security needs." },
          {
            type: "list",
            items: [
              "Tight deadline: the first key screens were due in 3 weeks.",
              "No access to users: the domain is sensitive, so direct contact with users to gather requirements was restricted.",
            ],
          },
        ],
      },
      {
        eyebrow: "Approach",
        title: "Approach",
        body: [
          { type: "text", text: "Without users to interview, I worked from the market, from the system, and from quick validation:" },
          {
            type: "features",
            items: [
              { icon: "search", art: "feature-checklist", label: "Competitor analysis", body: "Competitor analysis of enterprise communication apps set the essential features to build.", points: ["User onboarding", "Chat", "Video and audio calls", "Meetings", "Settings", "User profile"] },
              { icon: "component", art: "component-kit", label: "Design system first", body: "I built on a design system framework and designed the most frequently used components first, which is how the 3-week deadline was met.", image: { src: `${secure}/tds-buttons.png`, w: 1480, h: 740, alt: "The TDS button matrix for mobile: primary and secondary buttons in small, medium and large, with and without icons." } },
              { icon: "user-check", art: "test-loop", label: "Iterative guerrilla testing", body: "Guerrilla testing validated the designs, found usability issues and tested our assumptions, round after round." },
            ],
          },
        ],
      },
      {
        eyebrow: "Design system",
        title: "One system for mobile, desktop and web",
        body: [
          { type: "text", text: "The library is organised the way it is used: foundations, then tokens, then components." },
          {
            type: "iconGrid",
            items: [
              { icon: "palette", label: "Foundations", body: "Colour, border, layout, spacing, typography and icons, each a page of the Figma library." },
              { icon: "braces", label: "Semantic tokens", body: "54 semantic colours in five groups: 17 for content, 17 for backgrounds, 11 for borders, 7 surface levels and 2 overlays. Each name points to a different primitive in light and dark, so a component never changes when the theme does." },
              { icon: "sun-moon", label: "Variables and modes", body: "Figma variables carry the light and dark modes across mobile, desktop and code." },
              { icon: "component", label: "Components", body: "Avatars, buttons, badges, chips and tags, top, bottom and title bars, the navigation drawer, controls, text input, alerts, banners, snackbars, lists and message bubbles, with their variants and sizes for mobile and web." },
            ],
          },
        ],
        figures: [
          { src: `${secure}/tds-semantic-colors.png`, w: 1008, h: 812, alt: "The Semantic colors page of the TDS design system: content tokens such as Content Primary, Content Brand and Content Link, each mapped to a neutral or brand primitive, shown side by side in light and dark.", caption: "Semantic content colours in TDS v1.2, light beside dark. Same token names, different primitives." },
          { src: `${secure}/detail-1.png`, w: 1400, h: 866, alt: "The SecureLine home screen on mobile and desktop, each split half dark and half light, next to Figma’s variable mode menu set to Dark.", caption: "The same screens in dark and light, switched by variable mode in Figma." },
          { src: `${secure}/detail-2.png`, w: 1290, h: 740, alt: "The component library pages in Figma, laid out at an angle: buttons, typography headings, colour scales and navigation.", caption: "The component library." },
        ],
      },
      {
        eyebrow: "Key screens",
        title: "Home, meetings, calls and one way to start anything",
        body: [{ type: "text", text: "Four screens from the mobile app, exported from the product’s Figma file. Each one comes in both themes, built from the same design tokens." }],
        showcase: [
          {
            label: "Home",
            lead: "Today at a glance: the next meetings and the latest chats on one screen.",
            points: [
              "Meetings sit at the top as swipeable cards, each with its time, purpose, organiser and status.",
              "Recent chats follow, with attachments, read receipts and unread counts.",
              "The bottom bar reaches Meetings, Calls and Chats in one tap.",
            ],
            dark: { src: `${secure}/screens/home-dark.png`, w: 750, h: 1624, alt: "SecureLine home screen in dark mode: a Daily standup meeting card marked Pending, then recent chats with unread counts." },
            light: { src: `${secure}/screens/home-light.png`, w: 750, h: 1624, alt: "SecureLine home screen in light mode: a Daily standup meeting card marked Pending, then recent chats with unread counts." },
          },
          {
            label: "Meetings",
            lead: "A dashboard to manage and understand ongoing and upcoming meetings.",
            points: [
              "Each card carries the date and time, the meeting’s purpose and who organised it.",
              "Status chips show what still needs a response.",
              "Sort and filter controls keep a long schedule manageable.",
            ],
            dark: { src: `${secure}/screens/meetings-dark.png`, w: 750, h: 1624, alt: "SecureLine meetings screen in dark mode: Daily standup, Sprint backlog and Product road map cards with sort and filter icons." },
            light: { src: `${secure}/screens/meetings-light.png`, w: 750, h: 1624, alt: "SecureLine meetings screen in light mode: Daily standup, Sprint backlog and Product road map cards with sort and filter icons." },
          },
          {
            label: "Calls",
            lead: "Recent call logs with their history, and a call back by video or voice from each one.",
            points: [
              "A missed call stands out in the brand colour.",
              "An arrow shows whether each call came in or went out, with its time.",
              "Video and voice buttons sit on every row for a one-tap call back.",
            ],
            dark: { src: `${secure}/screens/calls-dark.png`, w: 750, h: 1624, alt: "SecureLine calls screen in dark mode: four recent calls, the first a missed call in orange, each with video and voice buttons." },
            light: { src: `${secure}/screens/calls-light.png`, w: 750, h: 1624, alt: "SecureLine calls screen in light mode: four recent calls, the first a missed call in orange, each with video and voice buttons." },
          },
          {
            label: "Create new",
            lead: "One plus button starts anything: a meeting, a call or a chat.",
            points: [
              "The same button sits in the top bar of every screen.",
              "A bottom sheet keeps the current screen in view behind it.",
              "Its three options match the three tabs in the bottom bar.",
            ],
            dark: { src: `${secure}/screens/create-dark.png`, w: 750, h: 1624, alt: "SecureLine Create New bottom sheet in dark mode over the dimmed home screen, offering Meeting, Calls and Chats." },
            light: { src: `${secure}/screens/create-light.png`, w: 750, h: 1624, alt: "SecureLine Create New bottom sheet in light mode over the dimmed home screen, offering Meeting, Calls and Chats." },
          },
        ],
      },
      {
        eyebrow: "After launch",
        title: "Requests from a custom-built product",
        body: [
          { type: "text", text: "Because the product was tailored to one organisation, its users came back with requests of their own:" },
          {
            type: "definitions",
            items: [
              { label: "My Teams and departments", body: "Lets users organise and reach colleagues within their own teams and departments." },
              { label: "Chats with moderators", body: "Users can create chat rooms and give moderators special privileges to manage discussions." },
              { label: "Late design tokens", body: "Design tokens came into Figma near the end of the product cycle, which challenged our design plan." },
            ],
          },
        ],
      },
      {
        eyebrow: "Accomplishments & takeaways",
        title: "Accomplishments & takeaways",
        body: [
          {
            type: "list",
            items: [
              "Thrived in the understanding and concept phase, developing solutions that worked despite limited user interaction.",
              "Organised one design system to serve two product lines, saving 3 months of development time.",
              "Implementing Figma variables for the Flutter environment had a learning curve, but integrating them for dark and light mode through design tokens was ultimately rewarding.",
            ],
          },
        ],
      },
    ],
    conclusion: {
      statement: ["SecureLine’s pilot release shipped within the agreed timeframe,", "and a client has signed off on its implementation for their organisation."],
      rest: "Reusable components from the design system streamlined development, and iterative usability testing earned positive feedback from potential clients. SecureLine is now a prominent product in the company’s portfolio.",
    },
  },

// ---- lib/case-studies.ts — path constant above `caseStudies`
const secure = "/images/work/secure-communication-app";

// ---- lib/works-highlights.ts — `workHighlights`
  "secure-communication-app": [
    { icon: "search", label: "Competitor analysis", body: "Defined primary features to build through secondary research & competitor analysis." },
    { icon: "user-check", label: "Iterative guerrilla testing", body: "Conducted guerrilla testing for validation to identify usability issues and test design assumptions." },
  ],

// ---- lib/graph.ts — projects seeds
      project("secure-comms", "Secure comms", "secure-communication-app"),

// ---- lib/graph.ts — impact seeds
      metric("impact-secure", "secure-communication-app"),

// ---- lib/graph.ts — crossLinks, industries
 ["secure-comms", "enterprise"], ["secure-comms", "government"],

// ---- lib/graph.ts — crossLinks, impact (restore the second pair)
 ["ai-copilot", "impact-copilot"], ["secure-comms", "impact-secure"],

// ---- lib/graph.ts — crossLinks, skills
 ["workflow-design", "secure-comms"],

// ---- lib/graph.ts — crossLinks, skills
 ["design-systems", "secure-comms"],

// ---- lib/graph.ts — crossLinks, skills
 ["component-systems", "secure-comms"],

// ---- lib/graph.ts — comment above crossLinks
// The Secure Communication App has no employer link because its client is confidential (components.md).

// ---- lib/twin.ts — design systems topic: add result("secure-communication-app") back to points
points: [systemsAcrossProducts, systemFoundations, result("secure-communication-app")] },

// ---- lib/twin.ts — topic after DubaiNow
  {
    keywords: ["secure", "securelink", "secureline", "communication"],
    answer: { lead: work("secure-communication-app").summary, points: [result("secure-communication-app")], link: caseStudy("secure-communication-app") },
  },

// ---- components/WorkPreview.tsx — `shape`
  "secure-communication-app": { variant: "grid", ratio: 4 / 3 },

```
