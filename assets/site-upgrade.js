const createElement = (tag, className, text) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
};

const createEyeBackdrop = () => {
  const namespace = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(namespace, "svg");
  svg.classList.add("eye-backdrop");
  svg.setAttribute("viewBox", "0 0 720 380");
  svg.setAttribute("aria-hidden", "true");

  const defs = document.createElementNS(namespace, "defs");
  const gradient = document.createElementNS(namespace, "radialGradient");
  gradient.id = "eye-iris-gradient";
  gradient.innerHTML = `
    <stop offset="0" stop-color="#a62c42"/>
    <stop offset=".45" stop-color="#78182d"/>
    <stop offset="1" stop-color="#260b15"/>
  `;
  defs.append(gradient);
  svg.append(defs);

  const addShape = (tag, attributes, className) => {
    const shape = document.createElementNS(namespace, tag);
    for (const [name, value] of Object.entries(attributes)) shape.setAttribute(name, value);
    if (className) shape.classList.add(className);
    svg.append(shape);
  };

  addShape("path", {
    d: "M42 190C143 65 245 25 360 25s217 40 318 165C577 315 475 355 360 355S143 315 42 190Z",
    fill: "#170b12",
    stroke: "#681729",
    "stroke-width": "8",
  }, "eye-outline");
  addShape("path", {
    d: "M74 190C168 92 250 62 360 62s192 30 286 128C552 288 470 318 360 318S168 288 74 190Z",
    fill: "none",
    stroke: "#9e2438",
    "stroke-opacity": ".36",
    "stroke-width": "2",
  }, "eye-lid");
  addShape("circle", {
    cx: "360",
    cy: "190",
    r: "112",
    fill: "url(#eye-iris-gradient)",
    stroke: "#c62a40",
    "stroke-opacity": ".65",
    "stroke-width": "3",
  }, "eye-iris");
  addShape("circle", {
    cx: "360",
    cy: "190",
    r: "88",
    fill: "none",
    stroke: "#a33a4b",
    "stroke-opacity": ".36",
    "stroke-width": "2",
    "stroke-dasharray": "2 9",
  }, "eye-ring");
  addShape("ellipse", {
    cx: "360",
    cy: "190",
    rx: "30",
    ry: "91",
    fill: "#08070b",
    stroke: "#250812",
    "stroke-width": "5",
  }, "eye-pupil");
  addShape("circle", {
    cx: "386",
    cy: "145",
    r: "12",
    fill: "#a95363",
    "fill-opacity": ".76",
  }, "eye-glint");

  const orbit = document.createElementNS(namespace, "g");
  orbit.classList.add("eye-orbit");
  for (const [cx, cy, radius] of [["514", "190", "5"], ["246", "190", "3"], ["360", "76", "4"]]) {
    const particle = document.createElementNS(namespace, "circle");
    particle.setAttribute("cx", cx);
    particle.setAttribute("cy", cy);
    particle.setAttribute("r", radius);
    particle.classList.add("eye-orbit-particle");
    orbit.append(particle);
  }
  svg.append(orbit);
  return svg;
};

const createAmbientBackdrop = () => {
  const backdrop = createElement("div", "ambient-backdrop");
  backdrop.setAttribute("aria-hidden", "true");
  return backdrop;
};

const createProjectCard = ({ category, name, detail, description, tags }) => {
  const card = createElement("article", "project-added-card");
  card.append(
    createElement("p", "project-card-category", category),
    createElement("h3", "project-card-heading", name),
    createElement("p", "project-card-detail", detail),
    createElement("p", "project-card-description", description)
  );

  const footer = createElement("div", "project-card-footer");
  const tagList = createElement("div", "project-card-tags");
  tags.forEach((tag) => tagList.append(createElement("span", "", tag)));
  footer.append(tagList, createElement("span", "project-card-arrow", "BUILT BY WANTEDPEBKKK"));
  card.append(footer);
  return card;
};

const createBotCard = ({ name, category, summary, tags }) => {
  const card = createElement("article", "bot-project-card");
  card.append(
    createElement("p", "bot-project-category", category),
    createElement("h3", "bot-project-name", name),
    createElement("p", "bot-project-summary", summary)
  );

  const tagList = createElement("div", "bot-project-tags");
  tags.forEach((tag) => tagList.append(createElement("span", "", tag)));
  card.append(tagList);
  return card;
};

const createExperienceEntry = ({ role, name, members, description, tags }) => {
  const entry = createElement("div", "relative pl-8 md:pl-12 group");
  entry.append(createElement(
    "div",
    "absolute left-0 top-2 w-3 h-3 bg-background border-2 border-primary -translate-x-[7px] group-hover:bg-primary transition-colors duration-300"
  ));

  const metadata = createElement("div", "flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2");
  const memberCount = createElement("div", "flex items-center gap-4");
  memberCount.append(createElement("span", "font-mono text-xs text-muted-foreground border border-border/50 px-2 py-0.5", members));
  metadata.append(createElement("h3", "text-xl md:text-2xl font-bold uppercase tracking-tight", role), memberCount);

  const title = createElement("h4", "font-mono text-muted-foreground uppercase tracking-widest text-sm mb-4", `@ ${name}`);
  const details = createElement("p", "text-muted-foreground leading-relaxed mb-6 max-w-3xl", description);
  const skillTags = createElement("div", "flex flex-wrap gap-2");
  tags.forEach((tag) => skillTags.append(createElement(
    "span",
    "px-3 py-1 bg-secondary text-secondary-foreground font-mono text-xs uppercase tracking-wider border border-border",
    tag
  )));

  entry.append(metadata, title, details, skillTags);
  return entry;
};

const updateBranding = () => {
  document.title = "Wantedpebkkk | Discord Community Manager & Bot Developer";
  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.content =
      "Discord communities, server operations, and original bots. Meet Wantedpebkkk and explore MineStone and Destrin.";
  }

  const walker = document.createTreeWalker(document.querySelector("#root"), NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    node.textContent = node.textContent
      .replace(/20-year-old/gi, "21-year-old")
      .replace(/\bPebkkk\b/gi, "Wantedpebkkk")
      .replace(/\bPEBKKK\b/g, "WANTEDPEBKKK");
  }

  for (const element of document.querySelectorAll("#root [aria-label], #root [title]")) {
    for (const attribute of ["aria-label", "title"]) {
      const value = element.getAttribute(attribute);
      if (value) {
        element.setAttribute(
          attribute,
          value.replace(/20-year-old/gi, "21-year-old")
            .replace(/\bPebkkk\b/gi, "Wantedpebkkk")
            .replace(/\bPEBKKK\b/g, "WANTEDPEBKKK")
        );
      }
    }
  }
};

const setupScrollMotion = () => {
  const eye = document.querySelector(".eye-backdrop");
  const ambient = document.querySelector(".ambient-backdrop");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let frame = 0;
  const updateEye = () => {
    frame = 0;
    const progress = window.scrollY;
    eye?.style.setProperty("--eye-drift", `${Math.sin(progress * 0.002) * 58}px`);
    eye?.style.setProperty("--eye-side-drift", `${Math.cos(progress * 0.0011) * 36}px`);
    eye?.style.setProperty("--eye-rotation", `${-8 + Math.sin(progress * 0.001) * 4}deg`);
    eye?.style.setProperty("--eye-opacity", `${0.43 + (Math.sin(progress * 0.0014) + 1) * 0.1}`);
    ambient?.style.setProperty("--ambient-shift", `${(progress * 0.14) % 180}px`);
  };

  if (!reducedMotion) {
    window.addEventListener("scroll", () => {
      if (!frame) frame = window.requestAnimationFrame(updateEye);
    }, { passive: true });

    const revealTargets = document.querySelectorAll([
      "main > section:not(:first-child)",
      "#about .grid > *",
      "#experience .space-y-16 > .group",
      "#skills .grid > .bg-card",
      "#projects .space-y-12 > * > a",
      "#projects .space-y-12 > * > .project-added-card",
      "#bots .bot-project-card",
      "#contact > .container > .bg-card",
      "#contact .mt-16 > a",
      "#servers .server-card",
    ].join(","));

    const observer = new IntersectionObserver((entries, currentObserver) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -5% 0px" });

    revealTargets.forEach((element, index) => {
      element.classList.add("scroll-reveal");
      element.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
      observer.observe(element);
    });
  }

  updateEye();
};

const createServerCard = ({ name, initials, role, members, index, invite }) => {
  const card = createElement("article", "server-card");
  const meta = createElement("div", "server-card-meta");
  meta.append(
    createElement("span", "server-platform", "DISCORD COMMUNITY"),
    createElement("span", "server-index", `SERVER // ${index}`)
  );

  const emblem = createElement("div", "server-emblem", initials);
  emblem.setAttribute("aria-hidden", "true");

  const title = createElement("h3", "server-name", name);
  const details = createElement("div", "server-details");
  details.append(
    createElement("span", "server-role", role),
    createElement("span", "server-members", members)
  );

  const action = createElement(
    "a",
    "server-action",
    invite ? "OPEN SERVER ↗" : "REQUEST AN INVITE ↗"
  );
  action.href = invite || "#contact";
  if (invite) {
    action.target = "_blank";
    action.rel = "noopener noreferrer";
    action.setAttribute("aria-label", `Open the ${name} Discord invite in a new tab`);
  } else {
    action.setAttribute("aria-label", `Contact Wantedpebkkk to request an invite to ${name}`);
  }

  card.append(meta, emblem, title, details, action);
  return card;
};

const addShowcase = () => {
  const projects = document.querySelector("#projects");
  const projectList = projects?.querySelector(".space-y-12");
  const experienceList = document.querySelector("#experience .relative.border-l");
  const nav = document.querySelector("nav");
  const main = document.querySelector("main");
  if (!projects || !projectList || !experienceList || !nav || !main || document.querySelector("#servers")) return false;

  const hero = main.querySelector(":scope > section:first-child");
  hero?.classList.add("upgrade-hero");
  document.body.classList.add("portfolio-upgrade");

  const botsLink = createElement(
    "a",
    "font-mono text-xs tracking-widest transition-colors relative text-muted-foreground hover:text-foreground",
    "BOTS"
  );
  botsLink.href = "#bots";
  const serversLink = createElement(
    "a",
    "font-mono text-xs tracking-widest transition-colors relative text-muted-foreground hover:text-foreground",
    "SERVERS"
  );
  serversLink.href = "#servers";
  const projectsLink = nav.querySelector('a[href="#projects"]');
  projectsLink?.after(botsLink, serversLink);

  const botSection = createElement("section", "bot-showcase");
  botSection.id = "bots";
  botSection.setAttribute("aria-labelledby", "bot-showcase-title");

  const botContainer = createElement("div", "container mx-auto px-6");
  const botHeading = createElement("div", "bot-showcase-heading");
  const botEyebrow = createElement("p", "bot-showcase-eyebrow", "06 // BUILT BY WANTEDPEBKKK");
  const botTitle = createElement("h2", "bot-showcase-title", "BOT PROJECTS");
  botTitle.id = "bot-showcase-title";
  botHeading.append(botEyebrow, botTitle);

  const botCards = createElement("div", "bot-project-grid");
  botCards.append(
    createBotCard({
      name: "MineStone",
      category: "MUSIC BOT",
      summary: "Spotify search → best-match YouTube audio. 48 kHz stereo via yt-dlp + FFmpeg. Play, queue, loop, shuffle + more. 24/7 mode is currently closed.",
      tags: ["Music", "48 kHz stereo", "24/7 closed"],
    }),
    createBotCard({
      name: "Destrin",
      category: "ALL-IN-ONE SERVER BOT",
      summary: "In development. Implemented: command foundation, permissions and major moderation commands. Planned: anti-raid, tickets, automod and community tools.",
      tags: ["Moderation", "Permissions", "In development"],
    })
  );
  botContainer.append(botHeading, botCards);
  botSection.append(botContainer);

  const serverSection = createElement("section", "server-showcase");
  serverSection.id = "servers";
  serverSection.setAttribute("aria-labelledby", "server-showcase-title");

  const container = createElement("div", "container mx-auto px-6");
  const heading = createElement("div", "server-showcase-heading");
  const eyebrow = createElement("p", "server-eyebrow", "07 // COMMUNITIES IN ORBIT");
  const title = createElement("h2", "server-showcase-title", "SERVER SPOTLIGHT");
  title.id = "server-showcase-title";
  const cursor = createElement("span", "server-title-cursor", "_");
  title.append(cursor);
  const intro = createElement(
    "p",
    "server-showcase-intro",
    "Big communities. Clear systems. Better places to hang out."
  );
  heading.append(eyebrow, title, intro);

  const cards = createElement("div", "server-grid");
  cards.append(createServerCard({
    name: "Senpai Spider Minecraft",
    initials: "SSM",
    role: "MODERATOR",
    members: "400K+ COMMUNITY",
    index: "01",
    invite: "https://discord.gg/senpaispiderminecraft",
  }));

  const communityEntry = createExperienceEntry({
    role: "ADMIN",
    name: "UG Civilization",
    members: "40K MEMBERS",
    description: "Admin for the UG Civilization community.",
    tags: ["Administration", "Community Management"],
  });
  experienceList.prepend(communityEntry);

  const footer = createElement(
    "p",
    "server-showcase-footer",
    "GOOD COMMUNITIES DON'T HAPPEN BY ACCIDENT."
  );
  container.append(heading, cards, footer);
  serverSection.append(container);
  projects.after(botSection, serverSection);
  document.querySelector("#root")?.prepend(createEyeBackdrop(), createAmbientBackdrop());
  updateBranding();
  setupScrollMotion();
  return true;
};

if (!addShowcase()) {
  const observer = new MutationObserver(() => {
    if (addShowcase()) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
}
