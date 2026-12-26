const cases = [
  ['237', 'Desk organizer', 'Home / Lifestyle', 'Clean structure makes an everyday workspace product feel considered.'],
  ['236', 'Makeup brushes', 'Beauty', 'Soft texture and crisp detail support a premium beauty story.'],
  ['235', 'Cup sleeve', 'Food / Beverage', 'A simple branded object styled into a campaign-ready hero shot.'],
  ['234', 'Pet clothes', 'Pet / Lifestyle', 'Warm composition helps apparel feel tactile and giftable.'],
  ['233', 'Earbud case', 'Tech accessory', 'Clear silhouette and surface finish improve buyer trust.'],
  ['232', 'Candle cup', 'Home fragrance', 'Mood and material work together without visual noise.'],
  ['231', 'Folding umbrella', 'Outdoor', 'Practical hardware details stay legible in a calm frame.'],
  ['230', 'Pet training pads', 'Pet care', 'Functional everyday essentials presented cleanly and clearly.'],
  ['229', 'Phone stand', 'Desk / Tech', 'An intentional angle shows use, form, and finish in one view.'],
  ['228', 'Coffee dripper', 'Food / Beverage', 'Craft lighting cues give the product a stronger origin story.'],
  ['227', 'Sleep mask', 'Wellness', 'Quiet color and soft fabric texture create an immediate comfort signal.'],
  ['226', 'Dog ball', 'Pet / Play', 'Shape and playfulness make the use case clear at a glance.'],
  ['225', 'Kids cup', 'Family / Home', 'Clean color contrast keeps the product readable in mobile feeds.'],
  ['224', 'Camping lantern', 'Outdoor', 'Light and utility framed for high-converting marketplace listings.'],
  ['223', 'Makeup bag', 'Beauty / Travel', 'A compact hero composition makes the assortment easy to shop.']
];

function renderCases() {
  document.querySelector('#cases').innerHTML = cases.map((c, i) =>
    `<article class="case-card"><div class="case-image"><img loading="lazy" src="assets/case-${String(i + 1).padStart(2, '0')}.webp?v=cb025" alt="${c[1]} ecommerce product photography"></div><div class="case-meta"><span class="num">CASE ${c[0]}</span><h3>${c[1]}</h3><p>${c[2]} · ${c[3]}</p></div></article>`
  ).join('');
}

document.querySelector('#emailCta').addEventListener('click', () => {
  const n = document.querySelector('#name').value || 'Not provided';
  const need = document.querySelector('#need').value || 'I would like to book the $25 Paid Pilot (3 SKUs, 24-48h Async Delivery, PayPal USD).';
  const subject = encodeURIComponent('PixelCraft $25 Paid Pilot (3 SKUs, 24-48h Async Delivery, PayPal USD) request');
  const body = encodeURIComponent(`Hello PixelCraft,\n\nRequested service: $25 Paid Pilot (3 SKUs, 24-48h Async Delivery, PayPal USD)\nName / Brand: ${n}\nProduct / Brief: ${need}\n\nThank you.`);
  location.href = `mailto:pixelcraft.commerce.studio@gmail.com?subject=${subject}&body=${body}`;
});

renderCases();
