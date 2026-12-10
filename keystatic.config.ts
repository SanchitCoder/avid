import { collection, config, fields, singleton } from "@keystatic/core";
import text from "./src/content/text-defaults.json";

/*
 * The content editor at /keystatic. Every field with "English" and "नेपाली" boxes
 * feeds both language versions of the site.
 *
 * Locally, saving writes files into content/ and public/uploads/. On the live site,
 * set NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO and saves become commits (see README).
 */
const repo = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO;

const bi = (label: string, multiline = false, description?: string) =>
  fields.object(
    { en: fields.text({ label: "English", multiline }), ne: fields.text({ label: "नेपाली", multiline }) },
    { label, description },
  );
const list = (label: string) => fields.array(bi("Item"), { label, itemLabel: (p) => p.fields.en.value || "Item" });
const img = (label: string, folder: string, description = "Landscape or portrait JPG/PNG, at least 1600 px wide.") =>
  fields.image({ label, description, directory: `public/uploads/${folder}`, publicPath: `/uploads/${folder}/` });
const order = fields.integer({ label: "Order", description: "Lower numbers appear first.", defaultValue: 100 });
const key = (label = "Name in the editor", description?: string) => fields.slug({ name: { label, description } });
const groups = fields.array(fields.object({ title: bi("Group title"), items: list("Items") }), {
  label: "Capability groups",
  itemLabel: (p) => p.fields.title.fields.en.value || "Group",
});
const titled = (label: string) =>
  fields.array(fields.object({ title: bi("Title"), body: bi("Text", true) }), { label, itemLabel: (p) => p.fields.title.fields.en.value || "Item" });

/* Interface wording: one box pair per phrase, generated from a fixed list so that
   clearing a box can never remove it from the editor. */
type Tree = { [name: string]: Tree | { en: string; ne: string } };
const isPhrase = (v: Tree | { en: string; ne: string }): v is { en: string; ne: string } => typeof (v as { en?: unknown }).en === "string";
const words = (name: string) => name.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
type Group = ReturnType<typeof fields.object>;
const phrases = (tree: Tree): Record<string, Group> =>
  Object.fromEntries(
    Object.entries(tree).map(([name, node]) => [
      name,
      (isPhrase(node) ? bi(words(name), node.en.length > 70) : fields.object(phrases(node), { label: words(name) })) as Group,
    ]),
  );

const usp = (label: string) => fields.object({ title: bi("Label"), statement: bi("Headline"), body: bi("Text", true) }, { label });
const places = (label: string) =>
  fields.array(
    fields.object({
      id: fields.text({ label: "Short id", description: "Letters only, for example: zurich" }),
      name: bi("City"),
      latitude: fields.number({ label: "Latitude", description: "North is positive." }),
      longitude: fields.number({ label: "Longitude", description: "East is positive." }),
      headquarters: fields.checkbox({ label: "Headquarters" }),
      label: fields.select({
        label: "Map label position",
        description: "Change this if two city names overlap.",
        options: ["n", "s", "e", "w", "ne", "nw", "se", "sw"].map((v) => ({ label: { n: "Above", s: "Below", e: "Right", w: "Left", ne: "Above right", nw: "Above left", se: "Below right", sw: "Below left" }[v]!, value: v })),
        defaultValue: "ne",
      }),
    }),
    { label, itemLabel: (p) => p.fields.name.fields.en.value || "City" },
  );

export default config({
  storage: repo ? { kind: "github", repo: repo as `${string}/${string}` } : { kind: "local" },
  ui: {
    brand: { name: "Avid Partners" },
    navigation: {
      Pages: ["pages", "services", "sectors", "legal"],
      "Work & proof": ["projects", "testimonials"],
      "Site-wide": ["settings", "company", "network", "chatbot", "text"],
    },
  },
  collections: {
    pages: collection({
      label: "Extra pages",
      path: "content/pages/*",
      slugField: "key",
      format: { data: "json" },
      schema: {
        key: key("Page name", "The address of the page comes from this, for example /en/careers."),
        order,
        published: fields.checkbox({ label: "Published", defaultValue: true }),
        showInMenu: fields.checkbox({ label: "Show in the top menu" }),
        showInFooter: fields.checkbox({ label: "Show in the footer", defaultValue: true }),
        title: bi("Title"),
        intro: bi("Introduction", true),
        image: img("Header photo", "pages"),
        imageAlt: bi("Photo description (for screen readers)"),
        sections: fields.array(
          fields.object({ heading: bi("Heading"), body: bi("Text", true, "Leave a blank line between paragraphs."), image: img("Photo", "pages"), imageAlt: bi("Photo description") }),
          { label: "Sections", itemLabel: (p) => p.fields.heading.fields.en.value || "Section" },
        ),
      },
    }),
    services: collection({
      label: "Services",
      path: "content/services/*",
      slugField: "key",
      format: { data: "json" },
      schema: {
        key: key(),
        order,
        name: bi("Service name"),
        line: bi("One-line summary"),
        headline: bi("Page headline"),
        intro: bi("Introduction", true),
        image: img("Photo", "services"),
        imageAlt: bi("Photo description"),
        problemTitle: bi("Problem headline"),
        problemBody: bi("Problem text", true),
        problemPoints: list("Problem points"),
        groups,
        how: titled("How we work (steps)"),
        sectors: fields.array(fields.relationship({ label: "Sector", collection: "sectors" }), { label: "Related sectors", itemLabel: (p) => p.value || "Sector" }),
        faq: fields.array(fields.object({ q: bi("Question"), a: bi("Answer", true) }), { label: "Questions", itemLabel: (p) => p.fields.q.fields.en.value || "Question" }),
        gallery: fields.array(fields.object({ image: img("Photo", "services"), caption: bi("Caption"), alt: bi("Photo description") }), { label: "Extra photos", itemLabel: (p) => p.fields.caption.fields.en.value || "Photo" }),
      },
    }),
    sectors: collection({
      label: "Sectors",
      path: "content/sectors/*",
      slugField: "key",
      format: { data: "json" },
      schema: {
        key: key(),
        order,
        name: bi("Sector name"),
        headline: bi("Page headline"),
        intro: bi("Introduction", true),
        image: img("Photo", "sectors"),
        imageAlt: bi("Photo description"),
        highlights: list("Highlights (up to four)"),
        groups,
        services: fields.array(fields.relationship({ label: "Service", collection: "services" }), { label: "Related services", itemLabel: (p) => p.value || "Service" }),
      },
    }),
    projects: collection({
      label: "Portfolio (malls, F&B, brands)",
      path: "content/projects/*",
      slugField: "key",
      format: { data: "json" },
      schema: {
        key: key(),
        order,
        name: fields.text({ label: "Name as it appears on the site" }),
        category: fields.select({
          label: "Category",
          options: [
            { label: "Mall project", value: "mall" },
            { label: "National client", value: "national" },
            { label: "International client", value: "international" },
            { label: "Retail brand liaison", value: "retail" },
          ],
          defaultValue: "national",
        }),
        group: fields.select({
          label: "Retail brand type",
          options: [{ label: "None", value: "none" }, { label: "Fashion & apparel", value: "fashion" }, { label: "Food & beverage", value: "food" }, { label: "Beauty, accessories & lifestyle", value: "lifestyle" }],
          defaultValue: "none",
        }),
        location: bi("Location"),
        logo: img("Logo", "projects", "Transparent PNG, SVG or JPG on white. Only logos Avid has permission to show."),
        whatWeDid: bi("What we did", true, "Shown under the name. Leave empty to show the name only."),
        photos: fields.array(fields.object({ image: img("Photo", "projects"), alt: bi("Photo description") }), { label: "Photos", itemLabel: (p) => p.fields.alt.fields.en.value || "Photo" }),
        sectors: fields.array(fields.relationship({ label: "Sector", collection: "sectors" }), { label: "Also show on these sector pages", itemLabel: (p) => p.value || "Sector" }),
      },
    }),
    testimonials: collection({
      label: "Testimonials",
      path: "content/testimonials/*",
      slugField: "key",
      format: { data: "json" },
      schema: {
        key: key("Client's name", "Add only real testimonials the person has agreed to publish."),
        order,
        name: fields.text({ label: "Name as shown" }),
        role: fields.text({ label: "Role" }),
        company: fields.text({ label: "Company" }),
        quote: bi("What they said", true),
        photo: img("Picture", "testimonials", "A portrait photo."),
        videoUrl: fields.url({ label: "YouTube or Vimeo link" }),
        videoFile: fields.file({ label: "Or upload a short video (MP4, under 20 MB)", directory: "public/uploads/testimonials", publicPath: "/uploads/testimonials/" }),
      },
    }),
    legal: collection({
      label: "Legal pages",
      path: "content/legal/*",
      slugField: "key",
      format: { data: "json" },
      schema: {
        key: key("Which page", "privacy, terms or cookies"),
        title: bi("Title"),
        intro: bi("Introduction", true),
        sections: fields.array(fields.object({ heading: bi("Heading"), paragraphs: fields.array(bi("Paragraph", true), { label: "Paragraphs", itemLabel: (p) => p.fields.en.value.slice(0, 40) || "Paragraph" }) }), { label: "Sections", itemLabel: (p) => p.fields.heading.fields.en.value || "Section" }),
      },
    }),
  },
  singletons: {
    settings: singleton({
      label: "Contact, social links & photos",
      path: "content/settings",
      format: { data: "json" },
      schema: {
        tagline: bi("Tagline"),
        yearsInPractice: fields.text({ label: "Years in practice", description: "Shown in the figures, for example 10+" }),
        email: fields.text({ label: "Public contact email" }),
        phone: fields.text({ label: "Public phone number" }),
        whatsapp: fields.text({ label: "WhatsApp number for the website button", description: "With country code, digits only." }),
        address: fields.text({ label: "Office street address" }),
        officeHours: fields.text({ label: "Office hours" }),
        instagram: fields.url({ label: "Instagram link" }),
        facebook: fields.url({ label: "Facebook link" }),
        linkedin: fields.url({ label: "LinkedIn link" }),
        youtube: fields.url({ label: "YouTube link" }),
        videoUrl: fields.url({ label: "Home page video (YouTube or Vimeo)" }),
        heroImage: img("Home page photo (inside the triangle)", "settings"),
        heroImageAlt: bi("Home photo description"),
        aboutImage: img("About page photo", "settings"),
        aboutImageAlt: bi("About photo description"),
        contactImage: img("Contact page photo", "settings"),
        contactImageAlt: bi("Contact photo description"),
        workImage: img("Work page photo and video cover", "settings"),
        workImageAlt: bi("Work photo description"),
      },
    }),
    company: singleton({
      label: "About, why us & process",
      path: "content/company",
      format: { data: "json" },
      schema: {
        story: fields.array(bi("Paragraph", true), { label: "Our story", itemLabel: (p) => p.fields.en.value.slice(0, 40) || "Paragraph" }),
        vision: bi("Vision", true),
        mission: bi("Mission", true),
        values: titled("Core values"),
        usps: fields.object({ tailor: usp("Tailor-made programs"), success: usp("Success-based payments"), network: usp("Global network") }, { label: "Three reasons to choose Avid" }),
        process: fields.array(fields.object({ title: bi("Step"), body: bi("Text", true), output: bi("What the client gets"), highlight: fields.checkbox({ label: "Highlight this step" }) }), { label: "How an engagement runs", itemLabel: (p) => p.fields.title.fields.en.value || "Step" }),
        widerCapabilities: list("Wider capability list"),
        team: fields.array(fields.object({ name: fields.text({ label: "Name" }), role: bi("Role"), photo: img("Photo", "company", "A portrait photo.") }), { label: "Team (the section stays hidden while empty)", itemLabel: (p) => p.fields.name.value || "Person" }),
      },
    }),
    network: singleton({
      label: "Network map cities",
      path: "content/network",
      format: { data: "json" },
      schema: {
        regions: places("Regions in Nepal"),
        hubs: places("Global cities (the map covers longitude -104 to 126)"),
      },
    }),
    chatbot: singleton({
      label: "AI chat assistant",
      path: "content/chatbot",
      format: { data: "json" },
      schema: {
        greeting: bi("Opening message", true),
        notes: fields.text({ label: "What else should the assistant know?", multiline: true, description: "Plain notes in any language: scope of work, how engagements start, common answers. Do not put private information here." }),
        answers: fields.array(fields.object({ question: fields.text({ label: "Question" }), answer: fields.text({ label: "Approved answer", multiline: true }) }), { label: "Questions and approved answers", itemLabel: (p) => p.fields.question.value || "Question" }),
      },
    }),
    text: singleton({
      label: "Headings, buttons & labels",
      path: "content/text",
      format: { data: "json" },
      schema: phrases(text as unknown as Tree),
    }),
  },
});
