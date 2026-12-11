/* Playground bindings and the composed order demo. */
(function () {
  "use strict";

  const UI = window.BrewComponents;
  const byId = function (id) { return document.getElementById(id); };
  const json = function (value) { return JSON.stringify(value); };

  const defaults = {
    button: { variant: "primary", size: "md", label: "Order Latte", icon: true, disabled: false },
    icon: { name: "coffee", size: 40, color: "var(--primary)" },
    picture: { variant: "caption", photo: "latte", text: "Freshly poured oat flat white", alt: "A creamy latte with leaf-shaped foam art in a ceramic cup", showAlt: true, broken: false },
    menuCard: { title: "Cardamom Bun", description: "Baked this morning, with fragrant cardamom and pearl sugar.", price: "$4.50", icon: "star", popular: true },
    status: { variant: "available", label: "Available now" }
  };

  function readButton() {
    return {
      variant: byId("btn-variant").value,
      size: byId("btn-size").value,
      label: byId("btn-label").value || "Button",
      icon: byId("btn-icon").checked,
      disabled: byId("btn-disabled").checked
    };
  }

  function updateButton() {
    const props = readButton();
    byId("button-preview").innerHTML = UI.createButton(props);
    byId("button-code").textContent = `<Button variant="${props.variant}" size="${props.size}" label=${json(props.label)} icon={${props.icon}} disabled={${props.disabled}} />`;
  }

  function readIcon() {
    return {
      name: byId("icon-name").value,
      size: Number(byId("icon-size").value),
      color: byId("icon-color").value
    };
  }

  function updateIcon() {
    const props = readIcon();
    byId("icon-preview").innerHTML = UI.createIcon(props);
    byId("icon-code").textContent = `<Icon name="${props.name}" size={${props.size}} color="${props.color}" />`;
    const gallery = byId("icon-gallery");
    gallery.innerHTML = UI.iconNames.filter(function (name) { return name !== "alert"; }).map(function (name) {
      return `<button type="button" class="icon-chip${name === props.name ? " is-active" : ""}" data-icon-name="${name}" aria-pressed="${name === props.name}">${UI.createIcon({ name: name, size: 16 })}<span>${name}</span></button>`;
    }).join("");
  }

  function readPicture(prefix) {
    return {
      variant: byId(prefix + "-variant").value,
      photo: byId(prefix + "-photo").value,
      text: byId(prefix + "-text").value,
      alt: byId(prefix + "-alt").value,
      showAlt: byId(prefix + "-show-alt").checked,
      broken: prefix === "picture" && byId(prefix + "-broken").checked
    };
  }

  function updatePicture() {
    const props = readPicture("picture");
    byId("picture-preview").innerHTML = UI.createPicture(props);
    byId("picture-code").textContent = `<Picture variant="${props.variant}" photo="${props.photo}" text=${json(props.text)} alt=${json(props.alt)} showAlt={${props.showAlt}} broken={${props.broken}} />`;
  }

  function readMenuCard() {
    return {
      title: byId("card-title").value || "Menu item",
      description: byId("card-description").value,
      price: "$4.50",
      icon: byId("card-icon").value,
      popular: byId("card-popular").checked,
      status: { variant: "fresh", label: "Fresh today" }
    };
  }

  function updateMenuCard() {
    const props = readMenuCard();
    byId("card-preview").innerHTML = UI.createMenuCard(props);
    byId("card-code").textContent = `<MenuCard title=${json(props.title)} description=${json(props.description)} price=${json(props.price)} icon="${props.icon}" popular={${props.popular}} status={{ variant: "fresh", label: "Fresh today" }} />`;
  }

  function updateStatus() {
    const labels = { available: "Available now", fresh: "Fresh from the oven", "sold-out": "Sold out for today" };
    const props = {
      variant: byId("status-variant").value,
      label: byId("status-label").value || labels[byId("status-variant").value]
    };
    byId("status-preview").innerHTML = UI.createItemStatus(props);
    byId("status-code").textContent = `<ItemStatus variant="${props.variant}" label=${json(props.label)} />`;
  }

  function resetFields(prefix, values) {
    Object.keys(values).forEach(function (name) {
      const input = byId(prefix + "-" + name);
      if (input.type === "checkbox") input.checked = values[name];
      else input.value = values[name];
    });
  }

  function bindControls(ids, update) {
    ids.forEach(function (id) {
      const control = byId(id);
      control.addEventListener(control.type === "text" ? "input" : "change", update);
    });
  }

  bindControls(["btn-variant", "btn-size", "btn-label", "btn-icon", "btn-disabled"], updateButton);
  byId("button-reset").addEventListener("click", function () {
    resetFields("btn", defaults.button);
    updateButton();
  });

  bindControls(["icon-name", "icon-size", "icon-color"], updateIcon);
  byId("icon-gallery").addEventListener("click", function (event) {
    const chip = event.target.closest("[data-icon-name]");
    if (!chip) return;
    byId("icon-name").value = chip.dataset.iconName;
    updateIcon();
  });
  byId("icon-reset").addEventListener("click", function () {
    resetFields("icon", defaults.icon);
    updateIcon();
  });

  bindControls(["picture-variant", "picture-photo", "picture-text", "picture-alt", "picture-show-alt", "picture-broken"], updatePicture);
  byId("picture-reset").addEventListener("click", function () {
    resetFields("picture", defaults.picture);
    updatePicture();
  });

  bindControls(["card-title", "card-description", "card-icon", "card-popular"], updateMenuCard);
  byId("card-reset").addEventListener("click", function () {
    resetFields("card", {
      title: defaults.menuCard.title,
      description: defaults.menuCard.description,
      icon: defaults.menuCard.icon,
      popular: defaults.menuCard.popular
    });
    updateMenuCard();
  });

  const statusLabels = { available: "Available now", fresh: "Fresh from the oven", "sold-out": "Sold out for today" };
  let previousStatusVariant = byId("status-variant").value;
  byId("status-variant").addEventListener("change", function (event) {
    const labelInput = byId("status-label");
    if (labelInput.value === statusLabels[previousStatusVariant]) {
      labelInput.value = statusLabels[event.target.value];
    }
    previousStatusVariant = event.target.value;
    updateStatus();
  });
  byId("status-label").addEventListener("input", updateStatus);
  byId("status-label").addEventListener("change", updateStatus);
  byId("status-reset").addEventListener("click", function () {
    resetFields("status", defaults.status);
    previousStatusVariant = defaults.status.variant;
    updateStatus();
  });

  const tokenNames = ["bg", "primary", "secondary", "accent"];

  function updateTokenValues() {
    const styles = getComputedStyle(document.documentElement);
    tokenNames.forEach(function (name) {
      byId("token-value-" + name).textContent = styles.getPropertyValue("--" + name).trim();
    });
  }

  byId("theme-select").addEventListener("change", function (event) {
    if (event.target.value === "brew") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", event.target.value);
    updateTokenValues();
  });
  byId("radius-select").addEventListener("change", function (event) {
    document.documentElement.style.setProperty("--radius-md", event.target.value);
  });

  const menuItems = [
    {
      id: "latte", title: "Oat Flat White", description: "Double espresso, silky oat milk, and a little leaf of latte art.", price: 5.25, icon: "coffee", photo: "latte", alt: "Oat flat white with leaf-shaped latte art on a warm wooden table.", popular: true, status: "available"
    },
    {
      id: "croissant", title: "Butter Croissant", description: "Golden, flaky layers, baked fresh in our kitchen each morning.", price: 4.75, icon: "star", photo: "croissant", alt: "Golden butter croissants with crisp, flaky pastry layers.", popular: true, status: "fresh"
    },
    {
      id: "cardamom", title: "Cardamom Bun", description: "Soft, gently spiced dough finished with pearl sugar.", price: 4.5, icon: "heart", photo: "croissant", alt: "Freshly baked golden pastry, served on a bakery tray.", popular: false, status: "available"
    }
  ];
  const order = new Map();
  let selectedItemId = menuItems[0].id;

  function getSelectedItem() {
    return menuItems.find(function (item) { return item.id === selectedItemId; });
  }

  function updateDemoMenu() {
    byId("demo-menu").innerHTML = menuItems.map(function (item) {
      const unavailable = item.status === "sold-out";
      return `<button type="button" class="demo-menu-item" data-menu-id="${item.id}" aria-pressed="${item.id === selectedItemId}"${unavailable ? " disabled" : ""}>${UI.createIcon({ name: item.icon, size: 20, color: "var(--primary)" })}<span><span class="demo-menu-item__name">${item.title}</span><span class="demo-menu-item__price">$${item.price.toFixed(2)} · ${unavailable ? "Sold out" : "Choose item"}</span></span></button>`;
    }).join("");
  }

  function updateOrderSummary() {
    const entries = Array.from(order.entries()).filter(function (entry) { return entry[1] > 0; });
    const summary = byId("order-list");
    if (!entries.length) {
      summary.innerHTML = '<li class="empty-order">Your order is empty. Choose a fresh favourite to get started.</li>';
    } else {
      summary.innerHTML = entries.map(function (entry) {
        const item = menuItems.find(function (menuItem) { return menuItem.id === entry[0]; });
        return `<li><span>${item.title} × ${entry[1]}</span><strong>$${(item.price * entry[1]).toFixed(2)}</strong></li>`;
      }).join("");
    }
    const total = entries.reduce(function (sum, entry) {
      const item = menuItems.find(function (menuItem) { return menuItem.id === entry[0]; });
      return sum + item.price * entry[1];
    }, 0);
    byId("order-total").textContent = "$" + total.toFixed(2);
    byId("order-count").textContent = entries.reduce(function (sum, entry) { return sum + entry[1]; }, 0);
  }

  function updateDemo() {
    const item = getSelectedItem();
    const variant = byId("demo-picture-variant").value;
    const labelMap = { available: "Available now", fresh: "Fresh from the oven", "sold-out": "Sold out for today" };
    const statusLabel = labelMap[item.status];
    byId("demo-status").value = item.status;
    byId("demo-picture").innerHTML = UI.createPicture({
      variant: variant,
      photo: item.photo,
      text: item.title + " · " + item.description,
      alt: item.alt,
      showAlt: false,
      broken: false
    });
    byId("demo-card").innerHTML = UI.createMenuCard({
      title: item.title,
      description: item.description,
      price: "$" + item.price.toFixed(2),
      icon: item.icon,
      popular: item.popular,
      status: { variant: item.status, label: statusLabel }
    });
    byId("demo-add").outerHTML = UI.createButton({
      label: "Add to order · $" + item.price.toFixed(2),
      variant: "primary",
      size: "md",
      icon: true,
      iconName: "coffee",
      disabled: item.status === "sold-out"
    }).replace("<button ", '<button id="demo-add" ');
    updateDemoMenu();
    updateOrderSummary();
  }

  byId("demo-menu").addEventListener("click", function (event) {
    const choice = event.target.closest("[data-menu-id]");
    if (!choice) return;
    selectedItemId = choice.dataset.menuId;
    updateDemo();
  });
  byId("demo-status").addEventListener("change", function (event) {
    getSelectedItem().status = event.target.value;
    updateDemo();
  });
  byId("demo-picture-variant").addEventListener("change", updateDemo);
  byId("demo-actions").addEventListener("click", function (event) {
    if (!event.target.closest("#demo-add")) return;
    const item = getSelectedItem();
    if (item.status === "sold-out") return;
    order.set(item.id, (order.get(item.id) || 0) + 1);
    updateOrderSummary();
  });
  byId("order-clear").addEventListener("click", function () {
    order.clear();
    updateOrderSummary();
  });

  document.querySelectorAll(".nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      document.querySelectorAll(".nav-link").forEach(function (navLink) { navLink.classList.remove("is-active"); });
      link.classList.add("is-active");
    });
  });

  updateButton();
  updateIcon();
  updatePicture();
  updateMenuCard();
  updateStatus();
  updateTokenValues();
  updateDemo();
})();
