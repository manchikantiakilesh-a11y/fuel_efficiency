// Navigation
function showPage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(page).classList.add('active');
}

// Vehicles
function addVehicle() {
    const name = document.getElementById("vehicleName").value;
    const mpg = document.getElementById("vehicleMPG").value;

    vehicles.push({ name, mpg });
    saveVehicles();
    renderVehicles();
}

function renderVehicles() {
    const list = document.getElementById("vehicleList");
    list.innerHTML = "";

    vehicles.forEach(v => {
        list.innerHTML += `<p>${v.name} — ${v.mpg} MPG</p>`;
    });
}

renderVehicles();

// Fuel Cost Calculator
function calculateCost() {
    const miles = Number(document.getElementById("calcMiles").value);
    const mpg = Number(document.getElementById("calcMPG").value);
    const price = Number(document.getElementById("calcPrice").value);

    const gallons = miles / mpg;
    const cost = gallons * price;

    document.getElementById("calcResult").innerText =
        `Estimated Cost: $${cost.toFixed(2)}`;
}

// Trip Tracking + GPS + MPG + Chart
let watchId = null;
let tripActive = false;
let tripDistance = 0;
let lastUpdate = null;

function startGPS() {
    watchId = navigator.geolocation.watchPosition(pos => {
        const { latitude, longitude, speed } = pos.coords;

        document.getElementById("gps").innerText =
            `Lat: ${latitude.toFixed(5)}, Lon: ${longitude.toFixed(5)}`;

        const mph = speed ? speed * 2.23694 : 0;
        document.getElementById("speed").innerText =
            `Speed: ${mph.toFixed(1)} mph`;

        updateTrip(speed);
        updateLiveMPG(speed);
    });
}

startGPS();

function startTrip() {
    tripActive = true;
    tripDistance = 0;
    lastUpdate = Date.now();
    document.getElementById("trip").innerText = "Trip started...";
}

function stopTrip() {
    tripActive = false;
    const miles = tripDistance / 1609.34;

    trips.push({
        date: new Date().toLocaleString(),
        miles: miles.toFixed(2)
    });

    saveTrips();
    renderTrips();

    document.getElementById("trip").innerText =
        `Trip ended. Distance: ${miles.toFixed(2)} miles`;
}

function updateTrip(speed) {
    if (!tripActive || !speed) return;

    const now = Date.now();
    const dt = (now - lastUpdate) / 1000;
    lastUpdate = now;

    tripDistance += speed * dt;

    const miles = tripDistance / 1609.34;

    document.getElementById("trip").innerText =
        `Distance: ${miles.toFixed(2)} miles`;
}

// Live MPG
const estimatedMPG = 28;

function updateLiveMPG(speed) {
    if (!speed) return;

    const mph = speed * 2.23694;
    const mpg = estimatedMPG * (mph / 60);

    document.getElementById("liveMPG").innerText =
        `${mpg.toFixed(2)} MPG`;

    updateChart(mpg);
}

// Chart.js
const ctx = document.getElementById('mpgChart').getContext('2d');
const mpgChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: [],
        datasets: [{
            label: 'Live MPG',
            data: [],
            borderColor: '#4CAF50',
            borderWidth: 2,
            tension: 0.3
        }]
    }
});

function updateChart(mpg) {
    mpgChart.data.labels.push(new Date().toLocaleTimeString());
    mpgChart.data.datasets[0].data.push(mpg);
    mpgChart.update();
}

// Trip History
function renderTrips() {
    const history = document.getElementById("tripHistory");
    history.innerHTML = "";

    trips.forEach(t => {
        history.innerHTML += `<p>${t.date} — ${t.miles} miles</p>`;
    });
}

renderTrips()