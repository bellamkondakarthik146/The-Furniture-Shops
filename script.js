



// LOCATION BUTTON - open Google Maps
let locationBtn = document.getElementById("locate");

locationBtn.addEventListener("click", function() {
    let shoplat = 16.299335;
    let shoplong = 80.408761;

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function(position) {

            let userLat = position.coords.latitude;
            let userLng = position.coords.longitude;

            let url = `https://www.google.com/maps/dir/?api=1&origin=${userLat},${userLng}&destination=${shoplat},${shoplong}`;
            window.open(url, "_blank");

        }, function() {
            alert("Location access denied or not available");
        });
    } else {
        alert("Geolocation is not supported by this browser");
    }
});


document.addEventListener("DOMContentLoaded", function() {
    console.log("JS loaded");

    let furniture = document.getElementById("list");

    if (furniture) {
        furniture.addEventListener("click", function() {
            console.log("clicked");
            window.location.href = "furniture.html";
        });
    }
});


  let home = document.getElementById("home");

  home.onclick = function () {
    window.location.href = "home.html"; // change to your page name
  };
 let contactBtn = document.getElementById("contact");
 contactBtn.addEventListener("click", function() {
            window.location.href = "contact.html";
        });