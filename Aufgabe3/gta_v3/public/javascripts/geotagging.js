// File origin: VS1LAB A2

/* eslint-disable no-unused-vars */

// This script is executed when the browser loads index.html.

// "console.log" writes to the browser's console. 
// The console window must be opened explicitly in the browser.
// Try to find this output in the browser...
console.log("The geoTagging script is going to start...");

// Here the API used for geolocations is selected
// The following declaration is a 'mockup' that always works and returns a fixed position.
var GEOLOCATION_API = {
    getCurrentPosition: function(onsuccess) {
        onsuccess({
            "coords": {
                "latitude": 49.013790,
                "longitude": 8.390071,
                "altitude": null,
                "accuracy": 39,
                "altitudeAccuracy": null,
                "heading": null,
                "speed": null
            },
            "timestamp": 1775140116396
        });
    }
};

// This is the real API.
// If there are problems with it, comment out the line.
GEOLOCATION_API = navigator.geolocation;





/**
 * TODO: 'updateLocation'
 * A function to retrieve the current location and update the page.
 * It is called once the page has been fully loaded.
 */
// ... your code here ...
function updateLocation() {
  
    latitude =document.getElementById("latitude").value;
    longitude =document.getElementById("longitude").value;
    if(latitude !== "" && longitude !== "")
    {

            document.getElementById("discoveryLatitude").value = latitude;
            document.getElementById("discoveryLongitude").value = longitude;

            const mapManager = new MapManager();
            mapManager.initMap(latitude, longitude);
            mapManager.updateMarkers(latitude, longitude);

            document.getElementById("mapView").remove();
            document.querySelector ("#map span").remove();

    }else{
        LocationHelper.findLocation((currentPosition) => {
       
            document.getElementById("latitude").value = currentPosition.latitude;
            document.getElementById("longitude").value = currentPosition.longitude;

            document.getElementById("discoveryLatitude").value = currentPosition.latitude;
            document.getElementById("discoveryLongitude").value = currentPosition.longitude;

            const mapManager = new MapManager();
            mapManager.initMap(currentPosition.latitude, currentPosition.longitude);
            mapManager.updateMarkers(currentPosition.latitude, currentPosition.longitude);

            document.getElementById("mapView").remove();
            document.querySelector ("#map span").remove();
            
    });
    
    }
}

// Wait for the page to fully load its DOM content, then call updateLocation
document.addEventListener("DOMContentLoaded", () => {
    updateLocation();
});