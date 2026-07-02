/**
 * RAKHI'S MAKEOVERS .2ND — Shared Content Data
 * Edit services, gallery items, and prices here
 */

const SALON_SERVICES = [
  { id: 'hair-cut', title: 'Hair Cut', desc: 'Precision cuts tailored to your face shape and style preference by expert stylists.', price: '₹499', img: 'photo-1521590832167-7bcbfaa6381f', icon: 'fa-cut' },
  { id: 'hair-spa', title: 'Hair Spa', desc: 'Deep conditioning treatment to nourish, repair, and restore shine to damaged hair.', price: '₹899', img: 'photo-1560066984-138d2694cd12', icon: 'fa-spa' },
  { id: 'hair-color', title: 'Hair Color', desc: 'Vibrant, long-lasting color with ammonia-free formulas for healthy, beautiful hair.', price: '₹1,499', img: 'photo-1492106087820-71f1a00d2bce', icon: 'fa-palette' },
  { id: 'balayage', title: 'Balayage', desc: 'Hand-painted highlights for a natural, sun-kissed look with seamless blending.', price: '₹3,999', img: 'photo-1522337360788-8b13dee7a37e', icon: 'fa-sun' },
  { id: 'keratin', title: 'Keratin', desc: 'Smoothing treatment that eliminates frizz and adds incredible shine for months.', price: '₹4,999', img: 'photo-1605497788041-65110a5080e5', icon: 'fa-magic' },
  { id: 'smoothening', title: 'Smoothening', desc: 'Professional hair smoothening for silky, straight, manageable hair.', price: '₹3,499', img: 'photo-1522335789203-aabd1fc54bc9', icon: 'fa-wind' },
  { id: 'rebonding', title: 'Rebonding', desc: 'Permanent straightening solution for permanently sleek, straight hair.', price: '₹4,499', img: 'photo-1562322140-8baeececf3df', icon: 'fa-compress-arrows-alt' },
  { id: 'facial', title: 'Facial', desc: 'Customized facial treatment to cleanse, exfoliate, and rejuvenate your skin.', price: '₹999', img: 'photo-1570172619644-dfd03ed5d880', icon: 'fa-smile-beam' },
  { id: 'hydra-facial', title: 'Hydra Facial', desc: 'Advanced hydradermabrasion for instant glow, deep hydration, and clear skin.', price: '₹2,499', img: 'photo-1616394584738-fc6e612e71b9', icon: 'fa-tint' },
  { id: 'clean-up', title: 'Clean Up', desc: 'Quick skin refresh with cleansing, toning, and moisturizing for a fresh look.', price: '₹599', img: 'photo-1516975080664-ed2fc6a32937', icon: 'fa-broom' },
  { id: 'body-wax', title: 'Body Wax', desc: 'Gentle, effective waxing for smooth, hair-free skin using premium wax.', price: '₹799', img: 'photo-1515377905703-c4788e51af15', icon: 'fa-feather' },
  { id: 'threading', title: 'Threading', desc: 'Precise eyebrow and facial hair removal using traditional threading technique.', price: '₹99', img: 'photo-1487412947707-4903a9f2e962', icon: 'fa-eye' },
  { id: 'bleach', title: 'Bleach', desc: 'Skin brightening bleach treatment for an even, radiant complexion.', price: '₹399', img: 'photo-1596462502278-27bfdc403348', icon: 'fa-star' },
  { id: 'pedicure', title: 'Pedicure', desc: 'Luxurious foot care with scrub, massage, and polish for beautiful feet.', price: '₹699', img: 'photo-1604654896290-198856838d1b', icon: 'fa-shoe-prints' },
  { id: 'manicure', title: 'Manicure', desc: 'Complete hand care with nail shaping, cuticle care, and polish application.', price: '₹499', img: 'photo-1604654896290-198856838d1b', icon: 'fa-hand-sparkles' },
  { id: 'acrylic-nails', title: 'Acrylic Nails', desc: 'Durable acrylic nail extensions with custom shapes and designs.', price: '₹1,499', img: 'photo-1632345031435-8727f6897d53', icon: 'fa-hand-pointer' },
  { id: 'nail-extension', title: 'Nail Extension', desc: 'Beautiful nail extensions in various lengths and styles for elegant hands.', price: '₹1,299', img: 'photo-1604654896290-198856838d1b', icon: 'fa-hand-peace' },
  { id: 'gel-polish', title: 'Gel Polish', desc: 'Long-lasting gel polish that stays chip-free for up to 3 weeks.', price: '₹799', img: 'photo-1632345031435-8727f6897d53', icon: 'fa-paint-brush' },
  { id: 'bridal-makeup', title: 'Bridal Makeup', desc: 'Stunning bridal makeup that lasts all day — flawless, photo-ready beauty.', price: '₹15,000', img: 'photo-1516975080664-ed2fc6a32937', icon: 'fa-ring' },
  { id: 'party-makeup', title: 'Party Makeup', desc: 'Glamorous party-ready makeup for any special occasion or celebration.', price: '₹3,499', img: 'photo-1487412947707-4903a9f2e962', icon: 'fa-glass-cheers' },
  { id: 'engagement-makeup', title: 'Engagement Makeup', desc: 'Elegant engagement look with soft glam that photographs beautifully.', price: '₹5,999', img: 'photo-1596462502278-27bfdc403348', icon: 'fa-heart' },
  { id: 'reception-makeup', title: 'Reception Makeup', desc: 'Bold, glamorous reception makeup to make you shine on your big day.', price: '₹7,999', img: 'photo-1522337360788-8b13dee7a37e', icon: 'fa-crown' },
  { id: 'hd-makeup', title: 'HD Makeup', desc: 'High-definition makeup perfect for photography and videography.', price: '₹4,999', img: 'photo-1516975080664-ed2fc6a32937', icon: 'fa-camera' },
  { id: 'airbrush-makeup', title: 'Airbrush Makeup', desc: 'Flawless airbrush application for a weightless, natural finish.', price: '₹6,999', img: 'photo-1487412947707-4903a9f2e962', icon: 'fa-spray-can' },
  { id: 'massage', title: 'Massage', desc: 'Relaxing body massage to relieve stress, tension, and muscle fatigue.', price: '₹1,499', img: 'photo-1544169685-4b7b7552fefa', icon: 'fa-hands' },
  { id: 'skin-care', title: 'Skin Care', desc: 'Comprehensive skin care regimen customized for your skin type and concerns.', price: '₹1,999', img: 'photo-1616394584738-fc6e612e71b9', icon: 'fa-leaf' },
  { id: 'acne-treatment', title: 'Acne Treatment', desc: 'Targeted acne treatment to clear breakouts and prevent future occurrences.', price: '₹1,499', img: 'photo-1570172619644-dfd03ed5d880', icon: 'fa-heartbeat' },
  { id: 'hair-styling', title: 'Hair Styling', desc: 'Professional blow-dry and styling for events, parties, and special occasions.', price: '₹799', img: 'photo-1522335789203-aabd1fc54bc9', icon: 'fa-user-tie' }
];

const SALON_GALLERY = [
  { cat: 'hair', title: 'Balayage Highlights', img: 'photo-1522335789203-aabd1fc54bc9' },
  { cat: 'bridal', title: 'Bridal Makeup', img: 'photo-1516975080664-ed2fc6a32937' },
  { cat: 'skin', title: 'Skin Glow Treatment', img: 'photo-1616394584738-fc6e612e71b9' },
  { cat: 'nails', title: 'Nail Art Design', img: 'photo-1604654896290-198856838d1b' },
  { cat: 'facial', title: 'Hydra Facial', img: 'photo-1570172619644-dfd03ed5d880' },
  { cat: 'hair', title: 'Hair Coloring', img: 'photo-1492106087820-71f1a00d2bce' },
  { cat: 'bridal', title: 'Reception Look', img: 'photo-1487412947707-4903a9f2e962' },
  { cat: 'skin', title: 'Facial Treatment', img: 'photo-1570172619644-dfd03ed5d880' },
  { cat: 'nails', title: 'Gel Manicure', img: 'photo-1632345031435-8727f6897d53' },
  { cat: 'hair', title: 'Keratin Treatment', img: 'photo-1605497788041-65110a5080e5' },
  { cat: 'facial', title: 'Classic Facial', img: 'photo-1516975080664-ed2fc6a32937' },
  { cat: 'bridal', title: 'Engagement Makeup', img: 'photo-1596462502278-27bfdc403348' }
];

function renderServiceCard(service, delay = 0) {
  return `
    <div class="col-md-6 col-lg-4 col-xl-3" data-aos="fade-up" data-aos-delay="${delay}" id="${service.id}">
      <article class="service-card">
        <div class="service-card-image">
          <img src="https://images.unsplash.com/${service.img}?w=400&q=80" alt="${service.title} service at RAKHI'S MAKEOVERS .2ND" loading="lazy" width="400" height="220">
        </div>
        <div class="service-card-body">
          <h4><i class="fas ${service.icon} text-rose me-2"></i>${service.title}</h4>
          <p>${service.desc}</p>
          <div class="service-price">${service.price}</div>
          <div class="service-card-actions">
            <a href="packages.html" class="btn-outline-rose btn-sm">View Price</a>
            <a href="appointment.html?service=${encodeURIComponent(service.title)}" class="btn-rose btn-sm">Book Now</a>
          </div>
        </div>
      </article>
    </div>`;
}

function renderGalleryItem(item) {
  const url = `https://images.unsplash.com/${item.img}?w=600&q=80`;
  return `
    <div class="gallery-item" data-category="${item.cat}">
      <a href="${url}" class="glightbox" data-gallery="salon-gallery" data-title="${item.title}">
        <img src="${url}" alt="${item.title} - RAKHI'S MAKEOVERS .2ND gallery" loading="lazy" width="600" height="400">
        <div class="gallery-overlay"><span>${item.title}</span></div>
      </a>
    </div>`;
}

function renderServicesGrid(containerId, limit = null) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const services = limit ? SALON_SERVICES.slice(0, limit) : SALON_SERVICES;
  container.innerHTML = services.map((s, i) => renderServiceCard(s, (i % 4) * 100)).join('');
}

function renderGalleryGrid(containerId, limit = null) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const items = limit ? SALON_GALLERY.slice(0, limit) : SALON_GALLERY;
  container.innerHTML = items.map(renderGalleryItem).join('');
}

const SALON_PACKAGES = [
  'Basic Package',
  'Silver Package',
  'Gold Package',
  'Bridal Package',
  'Luxury Package'
];

function populateServiceSelect(selectId) {
  const select = document.getElementById(selectId);
  if (!select) return;

  const servicesGroup = document.createElement('optgroup');
  servicesGroup.label = 'Services';
  SALON_SERVICES.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.title;
    opt.textContent = `${s.title} — ${s.price}`;
    servicesGroup.appendChild(opt);
  });
  select.appendChild(servicesGroup);

  const packagesGroup = document.createElement('optgroup');
  packagesGroup.label = 'Packages';
  SALON_PACKAGES.forEach(name => {
    const opt = document.createElement('option');
    opt.value = name;
    opt.textContent = name;
    packagesGroup.appendChild(opt);
  });
  select.appendChild(packagesGroup);

  const params = new URLSearchParams(window.location.search);
  const preselect = params.get('service');
  if (preselect) {
    const decoded = decodeURIComponent(preselect);
    const exists = [...select.options].some(o => o.value === decoded);
    if (!exists) {
      const custom = document.createElement('option');
      custom.value = decoded;
      custom.textContent = decoded;
      select.appendChild(custom);
    }
    select.value = decoded;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderServicesGrid('servicesGrid', 8);
  renderServicesGrid('allServicesGrid');
  renderGalleryGrid('homeGallery', 8);
  renderGalleryGrid('fullGallery');
  populateServiceSelect('serviceSelect');
});
