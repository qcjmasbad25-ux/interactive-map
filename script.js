/* ============ STATE ============ */
let activeCategory = "All";
let searchText = "";
let userPos = null;
let userMarker = null;
const markers = {};   // id -> Leaflet marker

/* ============ MAP SETUP ============ */
const map = L.map("map").setView(START_VIEW.center, START_VIEW.zoom);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

/* ============ FUNCTIONS ============ */

// Haversine formula: distance in km between two coordinates
function distanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371, rad = d => d * Math.PI / 180;
  const dLat = rad(lat2 - lat1), dLng = rad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 +
            Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function makeIcon(spot) {
  return L.divIcon({
    className: "",
    html: `<div class="marker" style="background:${CATEGORY_COLORS[spot.category]}"><span>${spot.icon}</span></div>`,
    iconSize: [34, 34], iconAnchor: [17, 34], popupAnchor: [0, -30]
  });
}

function popupHTML(spot) {
  let dist = "";
  if (userPos) {
    const d = distanceKm(userPos.lat, userPos.lng, spot.lat, spot.lng);
    dist = `<p>📏 About ${d.toFixed(1)} km from you (straight line)</p>`;
  }
  const url = `https://www.google.com/maps/dir/?api=1&destination=${spot.lat},${spot.lng}`;
  return `<div class="popup">
    <h3>${spot.icon} ${spot.name}</h3>
    <p><b>${spot.category}</b></p>
    <p>${spot.desc}</p>${dist}
    <p><a href="${url}" target="_blank" rel="noopener">Get directions on Google Maps ↗</a></p>
  </div>`;
}

function getVisibleSpots() {
  const q = searchText.trim().toLowerCase();
  return SPOTS.filter(s =>
    (activeCategory === "All" || s.category === activeCategory) &&
    (q === "" || s.name.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q))
  );
}

function renderMarkers(spots) {
  Object.values(markers).forEach(m => map.removeLayer(m));
  for (const key in markers) delete markers[key];
  spots.forEach(spot => {
    const m = L.marker([spot.lat, spot.lng], { icon: makeIcon(spot), title: spot.name }).addTo(map);
    m.bindPopup(() => popupHTML(spot));
    m.on("click", () => selectSpot(spot.id, false));   // EVENT: marker click
    markers[spot.id] = m;
  });
}

function renderList(spots) {
  const list = document.getElementById("list");
  list.innerHTML = "";
  if (spots.length === 0) {
    list.innerHTML = '<li class="empty">No spots found.</li>';
    return;
  }
  spots.forEach(spot => {
    const li = document.createElement("li");
    li.dataset.id = spot.id;
    const distText = userPos
      ? ` • ${distanceKm(userPos.lat, userPos.lng, spot.lat, spot.lng).toFixed(1)} km away` : "";
    li.innerHTML = `<div class="name">${spot.icon} ${spot.name}</div>
                    <div class="meta">${spot.category}${distText}</div>`;
    list.appendChild(li);
  });
}

function renderFilters() {
  const box = document.getElementById("filters");
  const cats = ["All", ...new Set(SPOTS.map(s => s.category))];
  box.innerHTML = "";
  cats.forEach(cat => {
    const b = document.createElement("button");
    b.className = "pill" + (cat === activeCategory ? " active" : "");
    b.textContent = cat;
    b.addEventListener("click", () => setCategory(cat));   // EVENT: filter click
    box.appendChild(b);
  });
}

function setCategory(cat) {
  activeCategory = cat;
  renderFilters();
  refresh(true);
}

function selectSpot(id, fly = true) {
  const spot = SPOTS.find(s => s.id === id);
  if (!spot) return;
  document.querySelectorAll("#list li").forEach(li =>
    li.classList.toggle("selected", Number(li.dataset.id) === id));
  if (fly) {
    map.flyTo([spot.lat, spot.lng], 13, { duration: 1.4 });
    map.once("moveend", () => markers[id] && markers[id].openPopup());
  }
}

function fitToSpots(spots) {
  if (spots.length === 0) return;
  const bounds = L.latLngBounds(spots.map(s => [s.lat, s.lng]));
  map.flyToBounds(bounds, { padding: [50, 50], duration: 1 });
}

function refresh(fit = false) {
  const spots = getVisibleSpots();
  renderMarkers(spots);
  renderList(spots);
  if (fit) fitToSpots(spots);
}

function locateUser() {
  if (!navigator.geolocation) { alert("Geolocation is not supported by your browser."); return; }
  navigator.geolocation.getCurrentPosition(
    pos => {
      userPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      if (userMarker) map.removeLayer(userMarker);
      userMarker = L.circleMarker([userPos.lat, userPos.lng],
        { radius: 9, color: "#fff", weight: 3, fillColor: "#1a73e8", fillOpacity: 1 })
        .addTo(map).bindPopup("You are here");
      map.flyTo([userPos.lat, userPos.lng], 10);
      refresh(false);
    },
    () => alert("Could not get your location. Please allow location access.")
  );
}

function resetView() {
  activeCategory = "All";
  searchText = "";
  document.getElementById("search").value = "";
  renderFilters();
  refresh(false);
  map.flyTo(START_VIEW.center, START_VIEW.zoom);
}

/* ============ EVENTS ============ */
document.getElementById("search").addEventListener("input", e => {   // typing in search box
  searchText = e.target.value;
  refresh(false);
});

document.getElementById("list").addEventListener("click", e => {     // click on list item
  const li = e.target.closest("li[data-id]");
  if (li) selectSpot(Number(li.dataset.id));
});

document.getElementById("locateBtn").addEventListener("click", locateUser);
document.getElementById("resetBtn").addEventListener("click", resetView);

map.on("click", e => {                                               // click on empty map
  L.popup().setLatLng(e.latlng)
    .setContent(`Lat: ${e.latlng.lat.toFixed(4)}<br>Lng: ${e.latlng.lng.toFixed(4)}`)
    .openOn(map);
});

/* ============ START ============ */
renderFilters();
refresh(false);