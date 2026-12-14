
// File origin: VS1LAB A2

/* eslint-disable no-unused-vars */

console.log("The geoTagging script is going to start...");

// Geolocation API
var GEOLOCATION_API = navigator.geolocation;

function updateLocation() {
    const latitudeInput = document.getElementById("latitude");
    const longitudeInput = document.getElementById("longitude");

    function initializeMap(latitude, longitude) {
        // Update Discovery Form
        document.getElementById("discoveryLatitude").value = latitude;
        document.getElementById("discoveryLongitude").value = longitude;

        // Remove Map placeholder
        const mapView = document.getElementById("mapView");
        if (mapView) mapView.remove();

        const mapSpan = document.querySelector("#map > span");
        if (mapSpan) mapSpan.remove();

        // Read GeoTags
        const mapElement = document.getElementById("map");
        const tags = JSON.parse(mapElement.dataset.tags || "[]");

        // Initialize Map and Markers
        const mapManager = new MapManager();
        mapManager.initMap(latitude, longitude);
        mapManager.updateMarkers(latitude, longitude, tags);
    }

    if (latitudeInput.value !== "" && longitudeInput.value !== "") {
        initializeMap(latitudeInput.value, longitudeInput.value);
    } else {
        LocationHelper.findLocation((helper) => {
            latitudeInput.value = helper.latitude;
            longitudeInput.value = helper.longitude;

            initializeMap(helper.latitude, helper.longitude);
        });
    }
}

document.addEventListener("DOMContentLoaded", updateLocation);
