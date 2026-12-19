export function renderHeroBadges(heroBadges) {
  return heroBadges
    .map(
      (item, index) => `
      <li class="hero-badge-item">
        <span class="hero-badge-index">${String(index + 1).padStart(2, "0")}</span>
        <div>
          <p class="hero-badge-title">${item.title}</p>
          <p class="hero-badge-meta">${item.meta}</p>
        </div>
      </li>
    `,
    )
    .join("");
}

export function renderServices(services) {
  return services
    .map(
      (service, index) => `
      <article class="service-card reveal" tabindex="0" aria-label="${service.title}">
        <span class="service-index">${String(index + 1).padStart(2, "0")}</span>
        <h3>${service.title}</h3>
        <p>${service.description}</p>
      </article>
    `,
    )
    .join("");
}

export function renderProjects(projects, labels, base) {
  return projects
    .map((project) => {
      const hasMedia = Boolean(project.media);
      const isVideo = project.mediaType === "video";
      const hasLink = Boolean(project.link);
      const mediaLabel = project.name + labels.preview;
      const mediaTone = hasMedia ? "" : project.tone;
      const ratioStyle = project.imageRatio ? ` style="aspect-ratio: ${project.imageRatio}"` : "";
      const cardClass = [project.featured ? "featured" : "", hasMedia ? "has-media" : "", isVideo ? "has-video" : ""]
        .join(" ")
        .trim();
      const isExternal = hasLink && /^https?:\/\//.test(project.link);
      const linkTarget = isExternal ? 'target="_blank" rel="noopener noreferrer"' : "";
      const caseLink = project.showCaseLink && hasLink
        ? `<a class="project-link" href="${project.link}" ${linkTarget} aria-label="${labels.visit}: ${project.name}">${labels.visit}</a>`
        : "";
      const mockUrl = hasLink ? project.link : project.note ? "private project preview" : "video preview";
      const projectNote = project.note ? `<p class="project-note">${project.note}</p>` : "";

      let mediaInner = "<span>Project Preview</span>";
      if (hasMedia && isVideo) {
        const videoClass = `mock-canvas-media ${project.fillMedia ? "media-fill" : ""}`.trim();
        mediaInner = `
          <video class="${videoClass}" poster="${base}${project.poster}" muted loop controls playsinline preload="none" aria-label="${project.name}${labels.video}">
            <source data-src="${base}${project.media}" type="video/mp4" />
          </video>
          <span class="media-chip">Video Preview</span>
        `;
      } else if (hasMedia) {
        mediaInner = `<img class="mock-canvas-media" src="${base}${project.media}" alt="${project.name}${labels.preview}" loading="lazy" />`;
      }

      return `
      <article class="project-card ${cardClass} reveal" aria-label="${project.name}">
        <div class="project-media">
          <div class="mock-browser" role="group" aria-label="${mediaLabel}">
            <div class="mock-top">
              <div class="dots" aria-hidden="true"><span></span><span></span><span></span></div>
              <span class="mock-url">${mockUrl}</span>
            </div>
            <div class="mock-canvas ${mediaTone}"${ratioStyle}>
              ${mediaInner}
            </div>
          </div>
        </div>
        <div class="project-content">
          <div class="project-meta">
            <span class="project-type">${project.type}</span>
            ${caseLink}
          </div>
          <h3>${project.name}</h3>
          <p>${project.description}</p>
          ${projectNote}
          <ul class="tags" aria-label="${project.name}${labels.tags}">
            ${project.tags.map((tag) => `<li>${tag}</li>`).join("")}
          </ul>
        </div>
      </article>
    `;
    })
    .join("");
}

export function renderAwards(awards) {
  return awards
    .map(
      (award) => `
      <article class="award-item reveal" aria-label="${award.title}">
        <p class="award-year">${award.year}</p>
        <h3>${award.title}</h3>
        <p>${award.description}</p>
      </article>
    `,
    )
    .join("");
}

export function renderProofPoints(proofPoints, base) {
  return proofPoints
    .map(
      (point) => `
      <article class="proof-card ${point.layout || ""} reveal" aria-label="${point.value}">
        <figure class="proof-media">
          <img class="${point.imageClass || ""}" src="${base}${point.image}" alt="${point.alt}" loading="lazy" />
        </figure>
        <div class="proof-content">
          <p class="proof-label">${point.label}</p>
          <p class="proof-value">${point.value}</p>
          <p class="proof-desc">${point.description}</p>
        </div>
      </article>
    `,
    )
    .join("");
}
