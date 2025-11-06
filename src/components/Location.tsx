import React from 'react'

export default function Location() {
  return (
    <section id="location" className="location-section">
      <h3>Onde estamos</h3>
      <div className="map-wrap">
        <iframe
          title="BigGordo Localização"
          src="https://www.google.com/maps?q=-23.403176,-46.482874&z=17&output=embed"
          width="100%"
          height="280"
          style={{ border: 0, borderRadius: 12 }}
          loading="lazy"
        ></iframe>
      </div>
    </section>
  )
}
