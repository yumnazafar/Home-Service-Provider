fetch("header.html")
  .then(res => res.text())
  .then(data => {
    const header = document.getElementById("header");
    if (header) header.innerHTML = data;
  });

//  Utility 
function showOnly(ids, showId) {
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = (id === showId) ? "flex" : "none";
  });
}

// HOME CLEANING / ELECTRICIAN / PAINTING 
function selectService(option) {
  const title = document.getElementById("serviceTitle");

  // Home Cleaning
  if (document.getElementById("room_fields")) {
    const fields = ["room_fields", "carpet_fields", "kitchen"];

    if (option === "deep") {
      showOnly(fields, "room_fields");
      title.textContent = "Deep Cleaning";
    }
    if (option === "carpet") {
      showOnly(fields, "carpet_fields");
      title.textContent = "Carpet & Sofa Cleaning";
    }
    if (option === "kitchen") {
      showOnly(fields, "kitchen");
      title.textContent = "Kitchen & Bathroom Cleaning";
    }
  }

  //  Electrician
  if (document.getElementById("wiring_fields")) {
    const fields = ["wiring_fields", "appliance_fields", "switch_fields"];

    if (option === "wiring") {
      showOnly(fields, "wiring_fields");
      title.textContent = "Wiring & Short-Circuit Repair";
    }
    if (option === "appliance") {
      showOnly(fields, "appliance_fields");
      title.textContent = "Appliance Installation";
    }
    if (option === "switch") {
      showOnly(fields, "switch_fields");
      title.textContent = "Switches & Breaker Repair";
    }
  }

  //  Painting 
  if (document.getElementById("interior_fields")) {
    const fields = ["interior_fields", "exterior_fields", "touchup_fields"];

    if (option === "interior") {
      showOnly(fields, "interior_fields");
      title.textContent = "Interior Wall Painting";
    }
    if (option === "exterior") {
      showOnly(fields, "exterior_fields");
      title.textContent = "Exterior Painting";
    }
    if (option === "touchup") {
      showOnly(fields, "touchup_fields");
      title.textContent = "Touch-up & Patch Repairs";
    }
  }
}

// PLUMBING 
function selectPlumbing(option) {
  const title = document.getElementById("serviceTitle");
  const fields = ["leakFields", "bathroomFields", "drainFields"];

  if (option === "leak") {
    showOnly(fields, "leakFields");
    title.textContent = "Leak Repair & Pipe Fixing";
  }
  if (option === "bathroom") {
    showOnly(fields, "bathroomFields");
    title.textContent = "Bathroom Fitting Installation";
  }
  if (option === "drain") {
    showOnly(fields, "drainFields");
    title.textContent = "Drain Cleaning";
  }
}

function saveAndGo(service, details, total) {
  localStorage.setItem("booking", JSON.stringify({ service, details, total }));
  window.location.href = "summary.html";
}

//  HOME CLEANING PRICE 
function calculateHomeCleaning() {
  const service = document.getElementById("serviceTitle").innerText;
  let total = 0;
  let details = "";

  if (service === "Deep Cleaning") {
    const beds = document.querySelector("#room_fields select:nth-child(1)").selectedIndex + 1;
    const baths = document.querySelector("#room_fields select:nth-child(2)").selectedIndex + 1;
    total = 50 + beds * 20 + baths * 15;
    details = `${beds} Bed(s), ${baths} Bath(s)`;
  }

  if (service === "Carpet & Sofa Cleaning") {
    total = 80;
    details = "Carpet & Sofa Cleaning";
  }

  if (service === "Kitchen & Bathroom Cleaning") {
    const baths = document.querySelector("#kitchen select:nth-child(1)").selectedIndex + 1;
    const kitchens = document.querySelector("#kitchen select:nth-child(2)").selectedIndex + 1;
    total = baths * 30 + kitchens * 40;
    details = `${baths} Bathroom(s), ${kitchens} Kitchen(s)`;
  }

  saveAndGo("Home Cleaning", details, total);
}

//  ELECTRICIAN 
function calculateElectrician() {
  const service = document.getElementById("serviceTitle").innerText;
  let qty = 1;
  let price = 0;

  if (service.includes("Wiring")) {
    qty = document.querySelector("#wiring_fields input").value || 1;
    price = 60;
  }
  if (service.includes("Appliance")) {
    qty = document.querySelector("#appliance_fields input").value || 1;
    price = 80;
  }
  if (service.includes("Switches")) {
    qty = document.querySelector("#switch_fields input").value || 1;
    price = 40;
  }

  saveAndGo("Electrician", `${service} x ${qty}`, qty * price);
}

// PLUMBING 
function calculatePlumbing() {
  const service = document.getElementById("serviceTitle").innerText;
  let total = service.includes("Leak") ? 70 :
              service.includes("Bathroom") ? 150 : 90;
  saveAndGo("Plumbing", service, total);
}

// PAINTING 
function calculatePainting() {
  const service = document.getElementById("serviceTitle").innerText;
  let total = 0;

  if (service.includes("Interior")) {
    const rooms = document.querySelector("#interior_fields select").selectedIndex + 1;
    total = rooms * 100;
  }
  if (service.includes("Exterior")) total = 300;
  if (service.includes("Touch-up")) total = 80;

  saveAndGo("Painting", service, total);
}
