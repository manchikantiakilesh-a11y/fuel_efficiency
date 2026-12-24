let vehicles = JSON.parse(localStorage.getItem("vehicles") || "[]");
let trips = JSON.parse(localStorage.getItem("trips") || "[]");

function saveVehicles() {
    localStorage.setItem("vehicles", JSON.stringify(vehicles));
}

function saveTrips() {
    localStorage.setItem("trips", JSON.stringify(trips));
