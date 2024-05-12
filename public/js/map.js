maptilersdk.config.apiKey = mapToken;

const map = new maptilersdk.Map({
  container: "map", // container's id or the HTML element to render the map
  style: maptilersdk.MapStyle.STREETS,
  center: listing.geometry.coordinates, // starting position [lng, lat]
  zoom: 8, // starting zoom
});

// Set optionsf
const marker = new maptilersdk.Marker({
  color: "#FF0000",
})
  .setLngLat(listing.geometry.coordinates)
  .setPopup(
    new maptilersdk.Popup().setHTML(
      `<h4>${listing.title}</h4><p>Exact location will be provided after booking!</p>`
    )
  )
  .addTo(map);
