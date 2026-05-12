//  TO MAKE THE MAP APPEAR YOU MUST
// 	ADD YOUR ACCESS TOKEN FROM
// 	https://account.mapbox.com
   
    mapboxgl.accessToken = mapToken;

    const map = new mapboxgl.Map({
        container: 'map', // container ID
        //Choose from Mapbox core styles, or make your own style with Mapbox Studio
        style: "mapbox://styles/mapbox/streets-v12",//style URL
        center: listing.geometry.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 9 ,// starting zoom
    });


    //console.log(coordinates);

    const marker = new mapboxgl.Marker({color: 'red'})
     .setLngLat(listing.geometry.coordinates)//Listing.geometry.coordinates
     
     .setPopup(
        new mapboxgl.Popup({offset:25}).setHTML(
            `</h4><b>${listing.title}</b></h4><p>Exact Location provided after booking</p>`
     )
     )
.addTo(map);
