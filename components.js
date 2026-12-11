/* Reusable, dependency-free Brew & Crumb component factories. */
(function (global) {
  "use strict";

  const ICONS = {
    coffee: '<path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><path d="M6 2v3M10 2v3M14 2v3"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1 7.8 7.8 7.8-7.8 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z"/>',
    star: '<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/>'
  };

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[char];
    });
  }

  function safeIconName(name) {
    return Object.prototype.hasOwnProperty.call(ICONS, name) ? name : "coffee";
  }

  function createIcon(options) {
    const props = options || {};
    const name = safeIconName(props.name || "coffee");
    const size = Math.max(12, Math.min(96, Number(props.size) || 24));
    const color = props.color || "currentColor";
    return `<svg class="ui-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${escapeHtml(color)}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
  }

  function createButton(options) {
    const props = options || {};
    const variants = ["primary", "secondary", "outline", "ghost"];
    const sizes = ["sm", "md", "lg"];
    const variant = variants.indexOf(props.variant) >= 0 ? props.variant : "primary";
    const size = sizes.indexOf(props.size) >= 0 ? props.size : "md";
    const hasIcon = Boolean(props.icon);
    const label = props.label || "Button";
    const iconName = safeIconName(props.iconName || "coffee");
    return `<button type="button" class="ui-btn ui-btn--${variant} ui-btn--${size}"${props.disabled ? " disabled" : ""}>${hasIcon ? createIcon({ name: iconName, size: size === "sm" ? 15 : 18 }) : ""}<span>${escapeHtml(label)}</span></button>`;
  }

  const SVG_ART = {
    latte: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="latte-bg" x2="0" y2="1"><stop stop-color="#f8e8d2"/><stop offset="1" stop-color="#d9b895"/></linearGradient>
        <linearGradient id="latte-coffee" x2="0" y2="1"><stop stop-color="#9d6847"/><stop offset="1" stop-color="#593a2b"/></linearGradient>
        <filter id="latte-shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#392317" flood-opacity=".22"/></filter>
      </defs>
      <rect width="800" height="500" fill="url(#latte-bg)"/>
      <path d="M0 370h800v130H0z" fill="#b68e6d"/>
      <path d="M0 392h800M0 430h800" stroke="#9e795c" stroke-opacity=".35" stroke-width="4"/>
      <ellipse cx="410" cy="275" rx="206" ry="155" fill="#fffdf8" filter="url(#latte-shadow)"/>
      <ellipse cx="410" cy="260" rx="165" ry="121" fill="#f3eee6"/>
      <ellipse cx="410" cy="255" rx="139" ry="98" fill="url(#latte-coffee)"/>
      <path d="M410 184c-44 37-60 61-52 91 8 30 31 52 52 69 21-17 44-39 52-69 8-30-8-54-52-91Z" fill="#f8ead8"/>
      <path d="M410 198c-14 18-21 34-21 49 0 16 9 29 21 41 12-12 21-25 21-41 0-15-7-31-21-49Z" fill="#d7a982"/>
      <path d="M410 205c-39-29-73-20-72 7 1 20 34 31 72 44 38-13 71-24 72-44 1-27-33-36-72-7Z" fill="none" stroke="#fff4e8" stroke-width="10" stroke-linecap="round"/>
      <path d="M410 216c-25-20-47-14-46 5 1 13 22 22 46 31 24-9 45-18 46-31 1-19-21-25-46-5Z" fill="none" stroke="#fff4e8" stroke-width="8" stroke-linecap="round"/>
      <path d="M410 241v54" stroke="#fff4e8" stroke-width="8" stroke-linecap="round"/>
      <circle cx="128" cy="105" r="46" fill="#fff9ee" fill-opacity=".4"/>
      <circle cx="680" cy="125" r="78" fill="#fff9ee" fill-opacity=".28"/>
    </svg>`,
    croissant: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="crumb-bg" x2="0" y2="1"><stop stop-color="#fff0d6"/><stop offset="1" stop-color="#e5c49e"/></linearGradient>
        <linearGradient id="crumb-gold" x2=".15" y2="1"><stop stop-color="#ffd778"/><stop offset=".55" stop-color="#d88a32"/><stop offset="1" stop-color="#a95e23"/></linearGradient>
        <filter id="crumb-shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="13" stdDeviation="12" flood-color="#59361e" flood-opacity=".24"/></filter>
      </defs>
      <rect width="800" height="500" fill="url(#crumb-bg)"/>
      <path d="M0 368h800v132H0z" fill="#c69d75"/>
      <path d="M0 405h800M0 447h800" stroke="#a9815e" stroke-opacity=".34" stroke-width="5"/>
      <ellipse cx="400" cy="328" rx="270" ry="49" fill="#fffaf1" fill-opacity=".85"/>
      <path d="M205 322c18-93 81-159 161-174 14-3 28 4 34 17l-26 52c-9 18-13 36-11 55l-31 76c-8 19-30 30-50 24-36-10-66-25-77-50Z" fill="url(#crumb-gold)" stroke="#ae652a" stroke-width="8" filter="url(#crumb-shadow)"/>
      <path d="M595 322c-18-93-81-159-161-174-14-3-28 4-34 17l26 52c9 18 13 36 11 55l31 76c8 19 30 30 50 24 36-10 66-25 77-50Z" fill="url(#crumb-gold)" stroke="#ae652a" stroke-width="8" filter="url(#crumb-shadow)"/>
      <path d="M365 167c-25 43-34 81-28 114M400 160c-18 48-21 88-13 123M435 168c-8 43-5 80 10 112" fill="none" stroke="#ffe29a" stroke-width="12" stroke-linecap="round"/>
      <path d="M240 295c21-36 45-62 73-80M560 295c-21-36-45-62-73-80" fill="none" stroke="#f1b84e" stroke-width="9" stroke-linecap="round"/>
      <g fill="#fff4d8" opacity=".8"><circle cx="288" cy="235" r="5"/><circle cx="333" cy="208" r="4"/><circle cx="514" cy="232" r="5"/><circle cx="470" cy="205" r="4"/></g>
      <circle cx="112" cy="114" r="54" fill="#fff9ed" fill-opacity=".38"/>
      <circle cx="692" cy="102" r="76" fill="#fff9ed" fill-opacity=".24"/>
    </svg>`
  };

  const PICTURES = Object.keys(SVG_ART).reduce(function (result, name) {
    result[name] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(SVG_ART[name]);
    return result;
  }, {});

  function createPicture(options) {
    const props = options || {};
    const variant = ["plain", "caption", "overlay"].indexOf(props.variant) >= 0 ? props.variant : "caption";
    const photo = Object.prototype.hasOwnProperty.call(PICTURES, props.photo) ? props.photo : "latte";
    const alt = props.alt || "";
    const text = props.text || "";
    const media = props.broken
      ? `<div class="ui-picture__fallback" role="img" aria-label="${escapeHtml(alt || "Image unavailable")}">${createIcon({ name: "alert", size: 28 })}<strong>Image preview unavailable</strong><span>Alt text: ${escapeHtml(alt || "(No alt text provided)")}</span></div>`
      : `<img src="${PICTURES[photo]}" alt="${escapeHtml(alt)}">`;
    const overlay = variant === "overlay" && text ? `<div class="ui-picture__overlay">${escapeHtml(text)}</div>` : "";
    const caption = variant === "caption" && text ? `<figcaption class="ui-picture__caption">${escapeHtml(text)}</figcaption>` : "";
    const altInspector = props.showAlt ? `<div class="ui-picture__alt">alt="${escapeHtml(alt)}"</div>` : "";
    return `<figure class="ui-picture ui-picture--${variant}"><div class="ui-picture__media">${media}${overlay}</div>${caption}${altInspector}</figure>`;
  }

  function createMenuCard(options) {
    const props = options || {};
    const icon = safeIconName(props.icon || "coffee");
    const title = props.title || "Menu item";
    const description = props.description || "";
    const price = props.price || "";
    const popular = Boolean(props.popular);
    const status = props.status ? createItemStatus(props.status) : "";
    return `<article class="ui-menu-card${popular ? " ui-menu-card--popular" : ""}"><div class="ui-menu-card__top"><span class="ui-menu-card__tag">${popular ? "Guest favourite" : "Made with care"}</span>${createIcon({ name: icon, size: 24, color: "var(--accent)" })}</div><h3 class="ui-menu-card__title">${escapeHtml(title)}</h3><p class="ui-menu-card__description">${escapeHtml(description)}</p><div class="ui-menu-card__footer"><span class="ui-menu-card__price">${escapeHtml(price)}</span>${status}</div></article>`;
  }

  function createItemStatus(options) {
    const props = options || {};
    const variant = ["available", "fresh", "sold-out"].indexOf(props.variant) >= 0 ? props.variant : "available";
    const labels = { available: "Available", fresh: "Fresh", "sold-out": "Sold out" };
    return `<span class="ui-item-status ui-item-status--${variant}" role="status"><span class="ui-item-status__dot" aria-hidden="true"></span>${escapeHtml(props.label || labels[variant])}</span>`;
  }

  global.BrewComponents = Object.freeze({
    createButton: createButton,
    createIcon: createIcon,
    createPicture: createPicture,
    createMenuCard: createMenuCard,
    createItemStatus: createItemStatus,
    pictures: Object.freeze(PICTURES),
    iconNames: Object.freeze(Object.keys(ICONS))
  });
})(window);
