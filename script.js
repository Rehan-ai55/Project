  let visits = localStorage.getItem("visitorcount");
    visits = Number(visits) + 1; //increment of visitors
    localStorage.setItem("visitorcount", visits);
    document.getElementById("count").innerText = visits;


// Date and Time Start
function showDateTime() {
    let now = new Date();

    document.getElementById("currentTime").innerText =
        now.toLocaleTimeString();

    document.getElementById("current-date").innerText =
        now.toLocaleDateString();
}

showDateTime();
setInterval(showDateTime, 1000);
// Date and Time End


// Contact Page Map Start
// This map runs only on the Contact Us page where the map element exists.
let mapElement = document.getElementById("map");

if (mapElement) {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function (position) {
                let latitude = position.coords.latitude;
                let longitude = position.coords.longitude;

                let map = L.map("map").setView([latitude, longitude], 13);

                L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
                    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                }).addTo(map);

                L.marker([latitude, longitude])
                    .addTo(map)
                    .bindPopup("Your Current Location")
                    .openPopup();
            },
            function () {
                mapElement.textContent = "Unable to access your location. Please allow location permission in your browser.";
            }
        );
    } else {
        mapElement.textContent = "Geolocation is not supported by this browser.";
    }
}
// Contact Page Map End
