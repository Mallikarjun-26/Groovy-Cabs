(() => {
  const cfg=window.CAB_CONFIG||{}, data=window.CAB_DATA||{}, root=document.querySelector('#app');
  const basePath=window.NANDI_BASE_PATH||'';
  const currentPath=basePath&&location.pathname.startsWith(basePath)?location.pathname.slice(basePath.length)||'/':location.pathname;
  let decodedPath;try{decodedPath=decodeURI(currentPath)}catch{decodedPath=currentPath}const path=decodedPath.replace(/\/$/,'')||'/', parts=path.split('/').filter(Boolean);
  const titleCase=s=>s.replaceAll('-',' ').replace(/\b\w/g,c=>c.toUpperCase());
  const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money=n=>'₹'+Number(n).toLocaleString('en-IN');
  const routeSlug=parts[0]==='routes'&&parts[1]&&parts[1]!=='index'?parts[1]:'';
  const route=data.routes.find(r=>r.slug===routeSlug);
  const page=route?'route':parts[0]||'home';
  const names={home:'Bengaluru cab service, made more considered', 'airport-cabs':'Bengaluru airport cab service','local-cabs':'Local cab hire in Bengaluru','outstation-cabs':'Outstation cabs from Bengaluru',routes:'Popular cab routes from Bengaluru',about:'A more considered way to travel',contact:'Talk to our Bengaluru cab team',terms:'Booking terms',privacy:'Privacy policy'};
  document.title=`${route?`Bangalore to ${route.name} Cab`:names[page]||names.home} | ${cfg.brand||'Groovy Cabs'}`;
  const nav=[['Home','/'],['Airport','/airport-cabs/'],['Local','/local-cabs/'],['Outstation','/outstation-cabs/'],['Routes','/routes/'],['About','/about/'],['Contact','/contact/']];
  const brand=`<a class="brand" href="/" aria-label="${cfg.brand||'Groovy Cabs'} home"><span class="brand-logo-frame"><img class="brand-logo" src="/assets/groovy-cabs-logo.svg" alt="" width="142" height="58"></span></a>`;
  const tel=cfg.phoneLink?`tel:${cfg.phoneLink}`:'/contact/';
  const whatsappIcon='<svg class="whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 2 17.7L.5 23.5l6-1.6A11.8 11.8 0 1 0 20.5 3.5Zm-8.4 17.1a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.5.9.9-3.4-.2-.4a9.8 9.8 0 1 1 8.2 4.5Zm5.4-7.3c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.3c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.5 6.5 0 0 0 1.4 3.4 14.8 14.8 0 0 0 5.7 5c.8.3 1.4.5 1.9.6.8.1 1.5.1 2-.1.7-.2 1.8-.8 2-1.5s.3-1.3.2-1.5-.3-.3-.6-.4Z"/></svg>';
  const wa=(text='Hello, I would like to enquire about a cab booking.')=>{const number=String(cfg.whatsappNumber||'').replace(/\D/g,'');return number?`https://wa.me/${number}?text=${encodeURIComponent(text)}`:'#contact-details'};
  const header=`<a class="skip-link" href="#main">Skip to content</a><header class="nav"><div class="wrap nav-inner">${brand}<nav class="nav-links" id="primary-nav" aria-label="Main navigation">${nav.map(([n,u])=>`<a href="${u}" ${((page==='home'&&u==='/')||(page===u.split('/')[1])||(page==='route'&&n==='Routes'))?'aria-current="page"':''}>${n}</a>`).join('')}<a class="btn btn-primary mobile-menu-book" href="#book" data-conversion="booking_cta_click">Book a ride <span>↗</span></a></nav><div class="nav-actions"><a class="call-top link-arrow" href="${tel}" aria-label="Call Groovy Cabs">Call now</a><a class="btn btn-primary" href="#book" data-conversion="booking_cta_click">Book a ride <span>↗</span></a><button class="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="primary-nav">☰</button></div></div></header>`;
  const mobileCta=`<aside class="mobile-cta" aria-label="Quick contact"><div class="mobile-cta-contact"><a class="mobile-contact-btn mobile-call" href="${tel}" aria-label="Call us" data-conversion="phone_call_click"><svg class="phone-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.56 3.58.56.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.46.56 3.58a1 1 0 0 1-.25 1.01l-2.19 2.2Z"/></svg><span>Call now</span></a><a class="mobile-contact-btn mobile-whatsapp" href="${wa()}" referrerpolicy="no-referrer" aria-label="Chat on WhatsApp" data-conversion="whatsapp_click">${whatsappIcon}<span>WhatsApp</span></a></div></aside>`;
  const footer=`<footer class="footer" id="contact-details"><div class="wrap"><div class="footer-grid"><div>${brand}<p>Private rides around Bengaluru and across South India. Thoughtful journeys, with the details agreed before you go.</p></div><div><h3>Our services</h3><div class="footer-links"><a href="/airport-cabs/">Airport transfers</a><a href="/local-cabs/">Bengaluru by the hour</a><a href="/outstation-cabs/">Outstation journeys</a><a href="/routes/">Popular routes</a></div></div><div><h3>Explore</h3><div class="footer-links"><a href="/about/">About Groovy Cabs</a><a href="/contact/">Contact</a><a href="/terms/">Booking terms</a><a href="/privacy/">Privacy</a></div></div><div><h3>Get in touch</h3><div class="footer-links"><a href="${tel}">${cfg.phoneDisplay||'Phone details to be confirmed'}</a><a class="whatsapp-link" href="${wa()}" referrerpolicy="no-referrer">${whatsappIcon} WhatsApp our team</a><span class="footer-location">#3, 1st Main, Krishna Temple Road, Dwaraka Nagar, BSK 3rd Stage, Bengaluru 560085</span><span>Availability and fares confirmed directly.</span></div></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} ${cfg.brand||'Groovy Cabs'}. All rights reserved.</span></div></div></footer>${mobileCta}<div class="booking-modal" id="booking-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-panel"><button class="modal-close" aria-label="Close booking">×</button><p class="eyebrow" data-booking-kicker aria-live="polite">STEP 1 OF 2 · TRIP DETAILS</p><h2 id="modal-title">Plan your trip</h2><div class="modal-progress" role="progressbar" aria-label="Booking progress" aria-valuemin="1" aria-valuemax="2" aria-valuenow="1"><span style="width:50%"></span></div><div class="modal-step active" data-step="1"><div class="field-grid"><div class="field full"><label for="m-service">Service</label><select id="m-service"><option>Airport</option><option>Local</option><option>Outstation</option></select></div><div class="field"><label for="m-pickup">Pickup</label><input id="m-pickup" required maxlength="180" placeholder="Pickup location"></div><div class="field"><label for="m-drop">Destination</label><input id="m-drop" required maxlength="180" placeholder="Where to?"></div><div class="field"><label for="m-date">Date (IST)</label><input id="m-date" type="date" required></div><div class="field"><label for="m-time">Time (IST)</label><input id="m-time" type="time" required></div><div class="field"><label for="m-passengers">Passengers</label><select id="m-passengers" required></select></div><div class="field"><label for="m-trip">Trip type</label><select id="m-trip"><option>One-way</option><option>Round-trip</option><option>Local · 4 hours</option><option>Local · 8 hours</option><option>Local · Full day</option></select></div><div class="field" data-outstation-only hidden><label for="m-days">Trip days</label><input id="m-days" type="number" min="1" max="30" step="1" inputmode="numeric" placeholder="Number of trip days"></div><div class="field full" data-outstation-only hidden><label for="m-distance">Estimated total km (optional)</label><input id="m-distance" type="number" min="1" max="100000" step="1" inputmode="numeric" aria-describedby="m-km-breakdown" placeholder="Round trip plus local travel"><small id="m-km-breakdown" aria-live="polite"></small></div></div><p class="status-message" aria-live="polite"></p><div class="modal-actions"><span></span><button class="btn btn-primary" data-next="2">Continue →</button></div></div><div class="modal-step" data-step="2"><p class="summary-box" id="booking-trip-recap"></p><div class="field"><label for="m-vehicle">Vehicle</label><select id="m-vehicle" required></select></div><div class="field-grid" id="package-estimate-fields" hidden>
  <div class="field"><label for="m-package-distance">Estimated distance (km, optional)</label><input id="m-package-distance" type="number" min="1" max="100000" step="1" inputmode="numeric"></div>
  <div class="field" id="package-hours-field"><label for="m-package-hours">Estimated total hours (optional)</label><input id="m-package-hours" type="number" min="1" max="24" step="1" inputmode="numeric"></div>
</div><div class="summary-box" id="fare-preview" aria-live="polite"></div><div class="field-grid"><div class="field"><label for="m-name">Your name</label><input id="m-name" required maxlength="100" autocomplete="name" placeholder="Your name"></div><div class="field"><label for="m-phone">Phone number</label><input id="m-phone" required type="tel" autocomplete="tel" placeholder="Mobile number"></div><div class="field full"><label for="m-email">Email (optional)</label><input id="m-email" type="email" maxlength="254" autocomplete="email" placeholder="Email address (optional)"></div><div class="field full"><label for="m-request">Anything else? (optional)</label><textarea id="m-request" maxlength="600" placeholder="Flight number, child seat, luggage…"></textarea></div></div><p class="status-message" id="booking-status" role="status">Review your request and tap Send in WhatsApp.</p><div class="modal-actions"><button class="btn btn-light" data-next="1">← Edit trip</button><button class="btn btn-primary" type="button" data-send-booking>Continue to WhatsApp ↗</button></div></div><div class="modal-step" data-step="4"><div class="summary-box" id="booking-summary"></div><div class="modal-actions"><button class="btn btn-light" data-next="2">← Edit</button><a class="btn whatsapp-cta" id="confirm-whatsapp" href="#contact-details" target="_blank" rel="noopener">Request confirmation ↗</a></div></div></div></div>`;
  const localVehicleNames=Object.fromEntries(data.vehicles.map(v=>[v.id,v.name]));
  const localVehicleSeats=Object.fromEntries(data.vehicles.map(v=>[v.id,v.seats]));
  const bookCard=`<form class="booking-card" id="quick-book"><h2>Plan your ride</h2><div class="service-tabs" role="group" aria-label="Choose a service"><button type="button" class="active" aria-pressed="true" data-service="Airport">Airport</button><button type="button" aria-pressed="false" data-service="Local">Local</button><button type="button" aria-pressed="false" data-service="Outstation">Outstation</button></div><div class="field-grid"><div class="field"><label for="q-pickup">Pickup</label><input id="q-pickup" required maxlength="180" placeholder="Pickup area" autocomplete="street-address"></div><div class="field"><label for="q-drop">${page==='home'?'Destination':'Drop-off / destination'}</label><input id="q-drop" required maxlength="180" placeholder="Where to?"></div><div class="field"><label for="q-date">Date (IST)</label><input id="q-date" type="date" required></div><div class="field"><label for="q-time">Time (IST)</label><input id="q-time" type="time" required></div><div class="field full" data-outstation-only hidden><label for="q-days">Trip days</label><input id="q-days" type="number" min="1" max="30" step="1" inputmode="numeric" placeholder="Number of trip days"></div><div class="field full" data-outstation-only hidden><label for="q-distance">Estimated total km (optional)</label><input id="q-distance" type="number" min="1" max="100000" step="1" inputmode="numeric" aria-describedby="q-km-breakdown" placeholder="Round trip plus local travel"><small id="q-km-breakdown" aria-live="polite"></small></div><div class="field full"><label for="q-phone">Your contact number</label><input id="q-phone" type="tel" required autocomplete="tel" inputmode="tel" placeholder="Mobile number"></div><details class="booking-options"><summary><span>Add trip preferences</span><span class="booking-options-icon" aria-hidden="true">＋</span></summary><div class="booking-option-grid"><div class="field"><label for="q-pax">Passengers</label><select id="q-pax" required></select></div><div class="field"><label for="q-vehicle">Vehicle preference</label><select id="q-vehicle"><option value="">Any suitable vehicle</option></select></div></div></details></div><button class="btn btn-primary" type="submit">Continue <span>→</span></button></form>`;
  const vehicleCarousel=(mode)=>homeRateCarousel(mode);
  const homeRates=data.vehicles;
  const rateRows=(v,mode)=>v.groupOnly?[['Outstation · min. 300 km/day',v.outstation]]:mode==='airport'?[['Airport · up to 35 km',v.airport]]:mode==='local'?[['Local · 4 hr / 40 km',v.local4],['Local · 8 hr / 80 km',v.local8],['Local · full day / 300 km',v.fullDay]]:mode==='outstation'?[['Outstation · min. 300 km/day',v.outstation]]:[['Airport · up to 35 km',v.airport],['Local · 4 hr / 40 km',v.local4],['Local · 8 hr / 80 km',v.local8],['Local · full day / 300 km',v.fullDay],['Outstation · min. 300 km/day',v.outstation]];
  const rateNote=(v,mode)=>{if(v.groupOnly)return `Outstation · minimum ${v.minKm} km/day · night allowance after 10 PM ${money(v.night)} · toll, parking & permit extra`;if(mode==='airport')return `Up to 35 km · airport toll included · extra distance ${money(v.airportExtra)}/km`;if(mode==='local')return `Extra km / hour · 4 hr: ${money(v.local4Km)}/km + ${money(v.local4Hour)}/hr · 8 hr: ${money(v.local8Km)}/km + ${money(v.local8Hour)}/hr · night after 10 PM ${money(v.night)}`;if(mode==='outstation')return `Minimum ${v.minKm} km/day · night allowance after 10 PM ${money(v.night)} · toll, parking & permit extra`;return `Airport up to 35 km · local extras from ${money(v.local4Km)}/km · outstation minimum ${v.minKm} km/day`};
  const homeRateCarousel=(mode='all')=>`<div class="local-rate-shell home-rate-shell"><div class="local-rate-controls"><span class="eyebrow">${mode==='airport'?'Airport vehicles':mode==='local'?'Local packages':mode==='outstation'?'Outstation vehicles':'Airport · local · outstation'}</span><div class="carousel-controls"><button type="button" data-home-rate-prev aria-label="Previous vehicle rates">←</button><button type="button" data-home-rate-next aria-label="Next vehicle rates">→</button></div></div><div class="local-rate-carousel home-rate-carousel" data-home-rate-carousel>${homeRates.filter(v=>mode==='all'||mode==='outstation'||!v.groupOnly).map(v=>`<article class="local-rate-card home-rate-card"><img src="${escape(v.image)}" alt="${escape(v.name)} vehicle${v.name==='Mini Bus'?' (21 seater)':''}" loading="lazy"><span class="vehicle-tag${v.name==='Ertiga'?' vehicle-tag-featured':''}">${escape(v.tag)}</span><div class="local-rate-content"><h3>${escape(v.name)} <span>${escape(v.seats)}</span></h3><div class="home-rate-prices">${rateRows(v,mode).map(([label,price])=>`<div><span>${label}</span><strong>${money(price)}</strong></div>`).join('')}</div><p class="home-rate-note">${rateNote(v,mode)}</p><a class="btn btn-light home-rate-enquire" href="${wa(`Hello, I would like to enquire about the ${v.name} (${v.seats}) for a ${mode==='all'?'cab':mode} trip. Please confirm availability and final fare.`)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Enquire about ${escape(v.name)} ↗</a></div></article>`).join('')}</div></div>`;
  const routesMarkup=(list=data.routes)=>`<div class="route-carousel-shell"><div class="carousel-controls"><button type="button" data-carousel-prev aria-label="Scroll to previous routes">←</button><button type="button" data-carousel-next aria-label="Scroll to next routes">→</button></div><div class="route-carousel" data-route-carousel>${list.map(r=>`<article class="route-card" data-route-card="${escape(r.slug)}" tabindex="0" role="button" aria-label="View ${escape(r.name)} route details"><img class="route-photo" src="/assets/routes/${escape(r.slug.replace(/^bangalore-to-/,''))}.webp" data-local-route-photo="true" data-wiki-image="${escape(r.places?.[0]||r.wiki||r.name)}" data-wiki-alternates="${escape((r.places||[]).slice(1).join('|'))}" data-wiki-fallback="${escape(r.wiki||r.name)}" alt="${escape(r.places?.[0]||r.name)} photo for the ${escape(r.name)} route" loading="lazy" decoding="async"><div class="route-copy"><span class="eyebrow">From Bengaluru</span><h3><a href="/routes/${r.slug}/" data-route-link="${escape(r.slug)}">${escape(r.name)} <span class="route-arrow">↗</span></a></h3><p>${escape(r.distance)} · ${escape(r.time)}</p></div></article>`).join('')}</div></div>`;
  const faqsMarkup=(scope='all')=>`<div class="faq-list">${data.faqs.filter(([q])=>scope==='all'||(scope==='airport'?/airport|advance|tolls|parking|driver details|cancellation|pay online/i.test(q):scope==='local'?/local cab packages|advance|driver details|cancellation|pay online/i.test(q):/outstation|tolls|parking|one-way|advance|driver details|cancellation|pay online/i.test(q))).map(([q,a],i)=>`<div class="faq-item"><button class="faq-q" aria-expanded="false" aria-controls="faq-${i}"><span>${q}</span><span>+</span></button><div class="faq-a" id="faq-${i}">${a}</div></div>`).join('')}</div>`;
  const trust='';
  const bookingSteps=`<div class="steps">${[['01','Tell us the plan','Choose your service, pickup and travel time.'],['02','Pick your vehicle','Compare seating and indicative fares.'],['03','Request confirmation','Send your details directly to our team.'],['04','Travel with clarity','Driver and final trip details follow confirmation.']].map(x=>`<div class="step"><span class="step-no">${x[0]}</span><h3>${x[1]}</h3><p>${x[2]}</p></div>`).join('')}</div>`;
  function home(){return `<main id="main"><section class="hero"><div class="wrap hero-inner"><div class="hero-copy"><span class="eyebrow">Private rides · Bengaluru & beyond</span><h1>Groovy Cabs <span class="serif">Book direct.</span></h1><div class="hero-buttons"><a href="${tel}" class="btn btn-gold" data-conversion="phone_call_click">Call now</a><a href="${wa('Hello Groovy Cabs, I would like to enquire about a cab booking in Bengaluru.')}" class="btn btn-outline whatsapp-cta" referrerpolicy="no-referrer" data-conversion="whatsapp_click">${whatsappIcon} WhatsApp our team</a></div><div class="hero-meta"><span>Clear fares before you travel</span><span>Private vehicles</span></div></div><div id="book">${bookCard}</div></div></section>${trust}<section class="section"><div class="wrap split"><div class="photo-panel"><span class="photo-caption">Take the long way, comfortably.</span></div><div><span class="eyebrow">Travel, thoughtfully arranged</span><h2>For the everyday ride and the <span class="serif">once-in-a-while.</span></h2><p class="muted">A dependable car service for getting across Bengaluru, catching a flight or heading out of town. Tell us what you need and we’ll help shape the journey.</p><div class="service-list"><div class="service-row"><span class="service-no">01</span><div><h3>Airport transfers</h3><p>BLR pickup and drop, planned around your flight.</p></div><a href="/airport-cabs/">Explore ↗</a></div><div class="service-row"><span class="service-no">02</span><div><h3>Local by the hour</h3><p>One car for meetings, errands and full city days.</p></div><a href="/local-cabs/">Explore ↗</a></div><div class="service-row"><span class="service-no">03</span><div><h3>Outstation journeys</h3><p>Private rides to Karnataka and beyond.</p></div><a href="/outstation-cabs/">Explore ↗</a></div></div></div></div></section><section class="section soft"><div class="wrap"><div class="section-head"><span class="eyebrow">Our fleet &amp; fares</span><h2>Choose the right ride.</h2><p>Compare airport, local and outstation rates across cars and group vehicles.</p></div>${homeRateCarousel()}</div></section><section class="section"><div class="wrap"><div class="section-head"><span class="eyebrow">Go a little further</span><h2>Popular roads from <span class="serif">Bengaluru.</span></h2><p>Set out on your own schedule, with a private car for the road ahead.</p></div>${routesMarkup()}<p style="margin:30px 0 0"><a class="link-arrow" href="/routes/">See all routes</a></p></div></section><section class="section journey-overview"><div class="wrap"><div class="section-head center journey-heading"><span class="eyebrow">Travel with confidence</span><h2>One smooth journey, <span class="serif">from enquiry to arrival.</span></h2></div><div class="journey-cards"><article class="journey-promise-card"><span class="journey-card-kicker">THE GROOVY CABS DIFFERENCE</span><h3>Thoughtful rides.<br><span class="serif">Clear at every step.</span></h3><p>Know what to expect, choose the right car and plan your trip with our local team.</p><ul><li><strong>Clear pricing</strong><span>See indicative fares before you enquire.</span></li><li><strong>A car for your group</strong><span>Compare sedan, MPV and larger vehicle options.</span></li><li><strong>Real booking support</strong><span>Coordinate directly with the team over WhatsApp or phone.</span></li><li><strong>Plans that fit</strong><span>Share your route and timing to check availability.</span></li></ul></article><article class="journey-steps-card"><div class="journey-steps-heading"><span class="journey-card-kicker">YOUR BOOKING, SIMPLIFIED</span><h3>Four easy steps</h3></div><ol><li><span>01</span><div><strong>Tell us the plan</strong><p>Choose your service, pickup and travel time.</p></div></li><li><span>02</span><div><strong>Pick your vehicle</strong><p>Compare seating and indicative fares.</p></div></li><li><span>03</span><div><strong>Request confirmation</strong><p>Send your details directly to our team.</p></div></li><li><span>04</span><div><strong>Travel with clarity</strong><p>Driver and final trip details follow confirmation.</p></div></li></ol></article></div></div></section><section class="section faq-section-premium"><div class="wrap"><header class="faq-section-heading"><div><span class="eyebrow">GOOD TO KNOW</span><h2>Before you <span class="serif">book.</span></h2></div></header><div class="faq-shell">${faqsMarkup()}</div></div></section></main>`}
  function servicePage(kind){let airport=kind==='airport-cabs',local=kind==='local-cabs';let label=airport?'Airport transfers':local?'Local by the hour':'Outstation journeys';let title=airport?'A smoother start, or a softer landing.':local?'Your own car for the shape of your day.':'Take the road out of town, at your pace.';let desc=airport?'Private Bengaluru airport pickup and drop, with your timing and luggage in mind. Share your flight details and request a fare before confirming.':local?'Keep one vehicle and driver through your Bengaluru day. Choose a 4-hour or 8-hour package and confirm any extra distance with the team.':'Round-trip private cabs from Bengaluru for one or more days. Compare vehicle rates and ask for a route-specific quote before travel.';return `<main id="main"><section class="page-hero${airport?' page-hero-airport':local?' page-hero-local':' page-hero-outstation'}"><div class="wrap"><div class="breadcrumb"><a href="/">Home</a> / ${label}</div><span class="eyebrow">${label} · Bengaluru</span><h1>${title}</h1><div class="page-hero-actions"><a href="${tel}" class="btn btn-gold" data-conversion="phone_call_click">Call now</a><a href="${wa(airport?'Hello Groovy Cabs, I need an airport cab in Bengaluru. Please share availability and fare.':local?'Hello Groovy Cabs, I need a local cab in Bengaluru. Please share availability and fare.':'Hello Groovy Cabs, I need an outstation cab from Bengaluru. Please share vehicle options and fare.')}" class="btn btn-light whatsapp-cta" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" data-conversion="whatsapp_click">${whatsappIcon} WhatsApp</a><a href="#book" class="page-hero-booking" data-conversion="booking_cta_click">Request a fare</a></div></div></section>${trust}<section class="section"><div class="wrap"><div class="section-head"><span class="eyebrow">Choose your vehicle</span><h2>${airport?'Airport fares, with room to choose.':local?'A package that fits the day.':'Choose the right car for the road.'}</h2><p>${airport?'Starting fare estimates for Bengaluru airport transfers. Confirm your pickup, drop and fare with the operator.':local?'Choose a 4-hour / 40 km or 8-hour / 80 km package. Extra distance, driver allowance and night charges are shown on each card.':`Round-trip fares from one day. Minimum ${data.vehicles[0].minKm} km per day; toll, parking and night charges are additional where applicable.`}</p></div>${vehicleCarousel(airport?'airport':local?'local':'outstation')}</div></section><section class="section soft"><div class="wrap"><div class="section-head center"><span class="eyebrow">Common questions</span><h2>Before you go.</h2></div>${faqsMarkup(airport?'airport':local?'local':'outstation')}</div></section></main>`}
  function routesPage(){return `<main id="main"><section class="routes-index"><div class="wrap"><header class="routes-index-heading"><span class="eyebrow">BENGALURU & BEYOND</span><h1>Popular outstation routes</h1></header>${routesMarkup(data.routes)}</div></section></main>`}
  function routePage(r){return `<main id="main"><section class="route-simple-heading"><div class="wrap"><a class="route-back-link" href="/routes/">← All routes</a><span class="eyebrow">BENGALURU · ${escape(r.distance)} · ${escape(r.time)}</span><h1>Bengaluru to ${escape(r.name)}</h1></div></section><section class="wiki-destination" data-wiki-destination="${escape(r.wiki||r.name)}"><div class="wrap wiki-destination-layout"><img class="wiki-destination-photo" alt="${escape(r.name)}" loading="lazy" hidden><div><h2>About ${escape(r.name)}</h2><p class="wiki-destination-extract">Loading Wikipedia…</p><a class="wiki-destination-link" href="https://en.wikipedia.org/wiki/${encodeURIComponent((r.wiki||r.name).replaceAll(' ','_'))}" target="_blank" rel="noopener noreferrer">Read on Wikipedia ↗</a><a class="wiki-destination-credit" target="_blank" rel="noopener noreferrer"></a></div></div></section><section class="section wiki-section"><div class="wrap"><div class="section-head"><h2>Places to visit in ${escape(r.name)}</h2></div><div class="attraction-grid" data-wiki-places="${escape(r.slug)}"><p class="wiki-loading">Loading Wikipedia articles…</p></div></div></section><section class="section soft"><div class="wrap"><div class="section-head"><h2>Estimated vehicle rates</h2></div><div class="route-rate-grid">${data.vehicles.map(v=>`<article class="route-rate-card"><span>${escape(v.name)}</span><small>${escape(v.seats)} seats</small><strong>${money(v.outstation)} / day</strong><p>Indicative outstation fare · minimum ${escape(v.minKm)} km/day. Confirm driver allowance, tolls and route details with the team.</p></article>`).join('')}</div></div></section></main>`}
  function aboutPage(){return `<main id="main">
    <section class="about-media" aria-label="Groovy Cabs video"><div class="wrap">
      <div class="about-video-frame">
        <video width="1280" height="720" controls playsinline preload="metadata"
          poster="assets/groovy-cabs-about.webp" aria-label="Groovy Cabs video">
          <source src="assets/groovy-cabs-about-light.mp4" type="video/mp4">
          <a href="assets/groovy-cabs-about.mp4">Open the Groovy Cabs video</a>
        </video>
      </div>
    </div></section>
    <section class="section about-story"><div class="wrap"><header class="about-story-heading"><span class="eyebrow">ABOUT GROOVY CABS</span><h1>Groovy Cabs, Bengaluru.</h1></header><div class="about-story-grid"><article class="about-story-copy"><p class="about-story-lead">Founded in 2022 by Kumar H, Groovy Cabs is a Bengaluru-based cab service for city rides and journeys beyond the city.</p><p>Choose from airport transfers, local rides by the hour, and outstation trips. Sedan, MPV and group vehicle options make it easier to find a ride for different trip sizes.</p><p>Bookings are arranged directly with the Groovy Cabs team. Share your route and timing, discuss the vehicle and fare, and confirm the trip before travel.</p></article><aside class="about-story-facts"><h2>Groovy Cabs</h2><dl><div><dt>Founded</dt><dd>2022</dd></div><div><dt>Owner</dt><dd>Kumar H</dd></div><div><dt>Based in</dt><dd>Bengaluru, Karnataka</dd></div></dl></aside></div>
      <div class="about-story-services"><h2>Ride options</h2><ul><li>Airport transfers</li><li>Local hourly rides</li><li>Outstation journeys</li><li>Cars and group vehicles</li></ul><a class="btn btn-primary" href="/#book">Plan a ride ↗</a></div></div></section></main>`}  function contactPage(){const ownerName=cfg.ownerName||cfg.brand||'Groovy Cabs';const phoneReady=Boolean(cfg.phoneDisplay&&cfg.phoneLink);const whatsappReady=Boolean(String(cfg.whatsappNumber||'').replace(/\D/g,''));const avatar=cfg.ownerPhoto?`<img src="${escape(cfg.ownerPhoto)}" alt="${escape(ownerName)}" loading="lazy">`:escape(ownerName.trim().charAt(0)||'N');return `<main id="main"><section class="contact-section"><div class="wrap"><div class="contact-cards"><article class="contact-profile-card"><div class="owner-profile-top"><div class="owner-avatar" ${cfg.ownerPhoto?'':'aria-hidden="true"'}>${avatar}</div><div><h2>${escape(ownerName)}</h2><p class="owner-designation">Owner, Groovy Cabs</p></div></div></article><article class="contact-details-card"><span class="eyebrow">GET IN TOUCH</span><h2>Contact details</h2><div class="contact-detail-row"><span class="contact-detail-icon" aria-hidden="true">☎</span><div><small>Phone</small>${phoneReady?`<a href="tel:${escape(cfg.phoneLink)}">${escape(cfg.phoneDisplay)}</a>`:'<span>Phone number to be added</span>'}</div></div><div class="contact-detail-row"><span class="contact-detail-icon" aria-hidden="true">◉</span><div><small>WhatsApp</small>${whatsappReady?`<a href="${wa()}" referrerpolicy="no-referrer" class="whatsapp-link">Message the team ↗</a>`:'<span>WhatsApp number to be added</span>'}</div></div><div class="contact-detail-row"><span class="contact-detail-icon" aria-hidden="true">⌖</span><div><small>Location</small><span>${escape(cfg.location||'Bengaluru, Karnataka')}</span></div></div></article></div></div></section></main>`}
  function legalPage(type){
    const privacy=type==='privacy';
    const legalBody=privacy?`<p><strong>Last updated: 16 November 2026</strong></p><p>Groovy Cabs, operated by Kumar H in Bengaluru, uses the information you choose to provide to respond to cab enquiries, coordinate trips, and handle feedback.</p><h2>Information you may provide</h2><p>Booking forms can include your name, phone number, optional email address, pickup and destination, date and time, passenger count, service and trip type, trip days, estimated distance, vehicle preference, and any message you add. Feedback may include a rating, comments, and a booking reference. Please avoid including sensitive personal information in free-text requests.</p><h2>How a booking enquiry is shared</h2><p>This website has no booking account or booking database. When you continue to WhatsApp, the site opens WhatsApp with the booking details you entered in a prefilled message. Those details are included in the WhatsApp link itself, so your browser and WhatsApp may process or retain them when the link opens. The Groovy Cabs team receives the message only after you review it and tap Send. WhatsApp handles information under its own privacy terms.</p><h2>Other website storage and services</h2><p>The site stores a small marker in your browser's local storage to remember that you submitted trip feedback; it does not store your feedback text there. Your browser may retain ordinary browsing data. The hosting and content delivery provider processes technical request data such as IP address, requested page, and browser information to serve and protect the site. Google Fonts receives routine requests needed to provide the site's typefaces. Route and destination searches may be sent to Wikipedia and Wikimedia Commons to retrieve article summaries, image information, and photo credits; booking form details are not sent to those services by the site.</p><p>The site does not use advertising pixels or an analytics tracking service. It has a lightweight in-page event hook but does not transmit those events to an analytics provider.</p><h2>Use, access, and retention</h2><p>The team uses messages to answer enquiries, confirm availability and fares, arrange rides, provide customer support, and address accounting, safety, or legal matters. Messages are kept in the business's WhatsApp or other business records only as long as reasonably needed for those purposes or required to meet applicable obligations. The website does not create a separate server-side booking record or automatic booking retention schedule.</p><p>You may contact the team to ask to access or correct information you sent, or to request deletion. The team will respond where it can and may retain information needed to complete a trip, resolve a dispute, or meet legal or accounting requirements. You can also manage browser storage and WhatsApp data through those services' settings.</p><h2>Contact</h2><p>For privacy requests, contact Kumar H / Groovy Cabs at <a href="tel:${escape(cfg.phoneLink||'+918217608411')}">${escape(cfg.phoneDisplay||'+91 82176 08411')}</a> or use WhatsApp through our <a href="/contact/">contact page</a>. Business address: ${escape(cfg.location||'Bengaluru, Karnataka')}.</p>`:`<p><strong>Last updated: 16 November 2026</strong></p><p>These terms apply to enquiries and cab trips arranged with Groovy Cabs, operated by Kumar H in Bengaluru. By sending a booking request, you ask the team to check availability and provide a quote.</p><h2>Enquiry and confirmation</h2><p>Sending the form opens WhatsApp with a draft message. Review the details and tap Send to submit your enquiry. A draft or enquiry is not a confirmed reservation. The trip is confirmed only when the team confirms the vehicle, pickup, schedule, fare, and any applicable conditions.</p><h2>Trip details and fares</h2><p>Provide accurate contact, pickup, destination, date, time, passenger, and trip information. Website rates and fare calculations are indicative estimates based on the details provided and do not guarantee availability or the final price. For outstation bookings, service is round-trip and can be booked from one day. The team will confirm the route distance and applicable fare before accepting the trip. Tolls, parking, permits, extra distance, waiting, and any applicable night charges are additional where stated in the quote.</p><h2>Changes, cancellation, and conduct</h2><p>Contact the team promptly if trip details change or you need to cancel. Any cancellation fee or other trip-specific condition will be communicated with the confirmation. Passengers are responsible for providing a safe, lawful travel plan and for their belongings. The operator may decline or stop a trip where safety, lawful operation, or materially different booking details require it.</p><h2>Questions</h2><p>For booking questions, contact Kumar H / Groovy Cabs at <a href="tel:${escape(cfg.phoneLink||'+918217608411')}">${escape(cfg.phoneDisplay||'+91 82176 08411')}</a> or via WhatsApp on our <a href="/contact/">contact page</a>.</p>`;
    return `<main id="main"><section class="page-hero"><div class="wrap"><div class="breadcrumb"><a href="/">Home</a> / ${privacy?'Privacy':'Booking terms'}</div><span class="eyebrow">${cfg.brand||'Groovy Cabs'} · Bengaluru</span><h1>${privacy?'Privacy, in plain language.':'Clear terms for your journey.'}</h1></div></section><section class="section"><article class="wrap legal">${legalBody}</article></section></main>`;
  }
  const body=page==='home'?home():['airport-cabs','local-cabs','outstation-cabs'].includes(page)?servicePage(page):page==='routes'?routesPage():page==='route'&&route?routePage(route):page==='about'?aboutPage():page==='contact'?contactPage():['terms','privacy'].includes(page)?legalPage(page):home();
  root.innerHTML=(header+body+footer).replace(/\b(href|src)=(['"])\/(?!\/)/g,(_,attribute,quote)=>`${attribute}=${quote}${basePath}/`);
  root.insertAdjacentHTML('beforeend',`<dialog class="trip-feedback" id="trip-feedback" aria-labelledby="trip-feedback-title"><button class="feedback-close" type="button" aria-label="Close feedback">×</button><form id="trip-feedback-form"><span class="eyebrow">Trip complete</span><h2 id="trip-feedback-title">How was your ride?</h2><p class="muted">Your feedback helps us improve the next journey.</p><label for="feedback-rating">Your rating</label><select id="feedback-rating" required><option value="">Choose a rating</option><option value="5">★★★★★ Excellent</option><option value="4">★★★★☆ Good</option><option value="3">★★★☆☆ It was okay</option><option value="2">★★☆☆☆ Could be better</option><option value="1">★☆☆☆☆ Poor</option></select><label for="feedback-message">Anything you’d like to share?</label><textarea id="feedback-message" rows="3" placeholder="Optional feedback"></textarea><button class="btn btn-primary" type="submit">Send feedback ↗</button><p class="feedback-status" aria-live="polite"></p></form></dialog>`);

  window.dataLayer=window.dataLayer||[];
  document.addEventListener('click',event=>{const target=event.target instanceof Element?event.target:null;if(!target)return;const link=target.closest('a[href]'),booking=target.closest('[data-book-service]');let eventName=link?.dataset.conversion||'';if(!eventName&&link?.href.startsWith('tel:'))eventName='phone_call_click';if(!eventName&&/^https:\/\/wa\.me\//i.test(link?.href||''))eventName='whatsapp_click';if(booking)eventName=booking.dataset.bookService==='Outstation'?'outstation_quote_click':booking.dataset.bookService.toLowerCase()+'_booking_click';if(link?.matches('[data-route-link]'))eventName='route_cta_click';if(eventName){const payload={event:eventName,page_path:location.pathname,service:booking?.dataset.bookService||undefined};window.dataLayer.push(payload);window.dispatchEvent(new CustomEvent('groovy:conversion',{detail:payload}))}},true);
  document.querySelectorAll('.faq-q').forEach(btn=>btn.addEventListener('click',()=>{const item=btn.parentElement,open=!item.classList.contains('open');item.classList.toggle('open',open);btn.setAttribute('aria-expanded',open);btn.lastElementChild.textContent=open?'−':'+'}));
  const menuBtn=document.querySelector('.menu-toggle'),menu=document.querySelector('.nav-links');if(menuBtn&&menu){const setMenuOpen=open=>{menu.classList.toggle('open',open);menuBtn.setAttribute('aria-expanded',String(open));menuBtn.setAttribute('aria-label',open?'Close menu':'Open menu');document.body.classList.toggle('menu-open',open);if(open)menu.scrollTop=0};menuBtn.addEventListener('click',()=>setMenuOpen(menuBtn.getAttribute('aria-expanded')!=='true'));menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenuOpen(false)));document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.classList.contains('open'))setMenuOpen(false)});document.addEventListener('click',event=>{if(menu.classList.contains('open')&&!menu.contains(event.target)&&!menuBtn.contains(event.target))setMenuOpen(false)})}
  const modal=document.querySelector('#booking-modal');
  const modalClose=modal.querySelector('.modal-close');
  const state={service:'Airport',vehicle:'',bookingId:'',trigger:null,quickDraft:null};
  const field=id=>document.getElementById(id);
  const val=id=>field(id).value.trim();
  ['m-passengers','q-pax'].forEach(id=>field(id)?.replaceChildren(...Array.from({length:21},(_,index)=>new Option(String(index+1),String(index+1)))));
  const tripTypes={
    Airport:['One-way','Round-trip'],
    Local:['Local · 4 hours','Local · 8 hours','Local · Full day'],
    Outstation:['Round-trip']
  };
  const bengaluruClock=new Intl.DateTimeFormat('en-CA',{
    timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit',
    hour:'2-digit',minute:'2-digit',hourCycle:'h23'
  });
  const bookingTime=()=>{
    const parts=Object.fromEntries(bengaluruClock.formatToParts(new Date()).map(part=>[part.type,part.value]));
    return {date:[parts.year,parts.month,parts.day].join('-'),time:parts.hour+':'+parts.minute};
  };
  const syncTripFields=(prefix,service)=>{
    const outstation=service==='Outstation';
    const days=field(prefix+'-days');
    if(days){
      days.closest('[data-outstation-only]').hidden=!outstation;
      days.disabled=!outstation;
      days.required=outstation;
    }
    const distance=field(prefix+'-distance');
    if(distance){
      distance.closest('[data-outstation-only]').hidden=!outstation;
      distance.disabled=!outstation;
    }
    if(outstation)updateKmBreakdown(prefix);
    const trip=field(prefix+'-trip');
    if(trip&&tripTypes[service]){
      const previous=trip.value;
      trip.replaceChildren(...tripTypes[service].map(label=>new Option(label,label)));
      if(tripTypes[service].includes(previous))trip.value=previous;
    }
  };
  const vehiclesFor=(service,passengers)=>data.vehicles.filter(vehicle=>
    (service==='Outstation'||!vehicle.groupOnly)&&parseInt(vehicle.seats,10)>=parseInt(passengers,10));
  const syncQuickVehicles=()=>{
    const service=document.querySelector('.service-tabs .active')?.dataset.service;
    const select=field('q-vehicle');
    if(!select)return;
    const previous=select.value;
    select.replaceChildren(new Option('Any suitable vehicle',''),
      ...vehiclesFor(service,val('q-pax')).map(vehicle=>new Option(vehicle.name,vehicle.id)));
    if([...select.options].some(option=>option.value===previous))select.value=previous;
    syncTripFields('q',service);
  };
  const showStep=(step,focus=true)=>{
    const [kicker,title]={
      1:['STEP 1 OF 2 · TRIP DETAILS','Plan your trip'],
      2:['STEP 2 OF 2 · CAR & CONTACT','Finish your request'],
      4:['BOOKING SUMMARY','Review your trip']
    }[step];
    modal.querySelector('[data-booking-kicker]').textContent=kicker;
    modal.querySelector('#modal-title').textContent=title;
    modal.querySelector('.modal-progress').setAttribute('aria-valuenow',String(Math.min(step,2)));
    modal.querySelector('.modal-progress span').style.width=step===1?'50%':'100%';
    modal.querySelectorAll('.modal-step').forEach(panel=>panel.classList.toggle('active',Number(panel.dataset.step)===step));
    if(step===2){
      const select=field('m-vehicle');
      const choices=vehiclesFor(state.service,val('m-passengers'));
      select.replaceChildren(...choices.map(vehicle=>new Option(vehicle.name+' · '+vehicle.seats+' seats',vehicle.id)));
      const preferred=choices.find(vehicle=>vehicle.id===state.vehicle);
      select.value=preferred?.id||choices[0]?.id||'';
      field('booking-trip-recap').textContent=[state.service, val('m-trip'), val('m-pickup')+' → '+val('m-drop'),
        val('m-date')+' at '+val('m-time')+' IST', val('m-passengers')+' passenger(s)'].join(' · ');
      const status=field('booking-status');
      status.textContent=state.vehicle&&!preferred
        ?'Your previous vehicle does not fit this trip. Check the selected vehicle before continuing.'
        :'Review your request and tap Send in WhatsApp.';
      state.vehicle=select.value;
      const airport=state.service==='Airport';
      const showPackage=state.service!=='Outstation';
      const showHours=state.service==='Local'&&!val('m-trip').includes('Full day');
      field('package-estimate-fields').hidden=!showPackage;
      field('m-package-distance').disabled=!showPackage;
      field('m-package-distance').labels[0].textContent=airport
        ?'Estimated km per transfer (optional)':'Estimated total km (optional)';
      field('package-hours-field').hidden=!showHours;
      field('m-package-hours').disabled=!showHours;
      updateFare();
    }
    if(step===4)updateSummary();
    if(focus)modal.querySelector('.modal-step.active input, .modal-step.active select, .modal-step.active a')?.focus();
  };
  const openModal=(service='Airport',vehicle='',fromQuick=false)=>{
    state.trigger=document.activeElement;
    const quickValues=fromQuick?Object.fromEntries(
      ['pickup','drop','date','time','phone','pax','days','distance'].map(name=>[name,val('q-'+name)])
    ):null;
    const draft=fromQuick?JSON.stringify({service,vehicle,quickValues}):null;
    const resuming=draft!==null&&draft===state.quickDraft;
    if(!resuming){
      state.service=service;
      state.vehicle=vehicle;
      const stamp=bookingTime().date.replaceAll('-','');
      state.bookingId='CAB-'+stamp+'-'+Math.floor(1000+Math.random()*9000);
      field('m-service').value=service;
      if(!quickValues){
        field('m-days').value='';
        field('m-distance').value='';
      }
      syncTripFields('m',service);
      if(quickValues){
        const mapping={pickup:'pickup',drop:'drop',date:'date',time:'time',phone:'phone',pax:'passengers'};
        Object.entries(mapping).forEach(([source,target])=>{field('m-'+target).value=quickValues[source]});
        if(service==='Outstation'){
          field('m-days').value=quickValues.days;
          field('m-distance').value=quickValues.distance;
          updateKmBreakdown('m');
        }
      }
      state.quickDraft=draft;
    }
    const now=bookingTime();
    if(!resuming){field('m-package-distance').value='';field('m-package-hours').value=''}
    field('m-date').min=now.date;
    modal.classList.add('open');
    document.body.style.overflow='hidden';
    showStep(fromQuick?2:1);
  };
  const closeModal=()=>{
    modal.classList.remove('open');
    document.body.style.overflow='';
    state.trigger?.focus?.();
  };
  const validate=(id,message='')=>{
    const input=field(id);
    input.setCustomValidity(message);
    const valid=input.reportValidity();
    if(!valid){
      input.closest('details')?.setAttribute('open','');
      input.focus();
      input.reportValidity();
    }
    input.setCustomValidity('');
    return valid;
  };
  const hasText=value=>/[\p{L}\p{N}]/u.test(value);
  const placeKey=value=>value.toLocaleLowerCase('en-IN').replace(/[^\p{L}\p{N}]/gu,'');
  const validatePhone=id=>{
    const phone=val(id);
    const digits=phone.replace(/\D/g,'');
    return validate(id, /^\+?[\d() .-]+$/.test(phone)&&digits.length>=8&&digits.length<=15
      ?'' :'Enter a phone number with 8 to 15 digits, including the country code if needed.');
  };
  const validateTrip=(prefix,service)=>{
    const pickup=prefix+'-pickup',drop=prefix+'-drop',date=prefix+'-date',time=prefix+'-time';
    const now=bookingTime();
    field(date).min=now.date;
    if(!validate(pickup,hasText(val(pickup))?'':'Enter a pickup location.'))return false;
    if(!validate(drop,hasText(val(drop))?'':'Enter a destination.'))return false;
    if(service!=='Local'&&placeKey(val(pickup))===placeKey(val(drop)))
      return validate(drop,'Choose a destination different from pickup.');
    if(!validate(date)||!validate(time))return false;
    if(val(date)===now.date&&val(time)<=now.time)
      return validate(time,'Choose a future pickup time in Bengaluru (IST).');
    if(service==='Outstation'&&(!validate(prefix+'-days')||!validate(prefix+'-distance')))return false;
    const passengers=prefix==='q'?'q-pax':'m-passengers';
    return validate(passengers,vehiclesFor(service,val(passengers)).length?'':'Choose a passenger count supported by this service.');
  };
  const normalizedPlace=value=>String(value||'').toLocaleLowerCase('en-IN').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
  const knownRouteDistance=()=>{const pickup=normalizedPlace(val('m-pickup')),drop=normalizedPlace(val('m-drop')),bengaluru=['bengaluru','bangalore','blr'].some(name=>pickup.includes(name)||drop.includes(name));if(!bengaluru)return null;const fromBengaluru=['bengaluru','bangalore','blr'].some(name=>pickup.includes(name));const place=fromBengaluru?drop:pickup;const route=data.routes.find(item=>{const name=normalizedPlace(item.name);return name&&place.includes(name)});const match=route?.distance?.match(/([\d,]+)\s*km/i);if(!match)return null;const km=Number(match[1].replaceAll(',',''));return km*(field('m-trip').value==='Round-trip'?2:1)};
  const outstationKmPerDay=300;
  const tripKilometres=(prefix,kmPerDay=outstationKmPerDay,routeEstimate=null)=>{
    const days=Number(val(prefix+'-days'));
    const manualKm=Number(val(prefix+'-distance'));
    const distanceKm=manualKm>0?manualKm:routeEstimate;
    const includedKm=days*kmPerDay;
    const extraKm=distanceKm==null?null:Math.max(0,Math.ceil(distanceKm-includedKm));
    return {days,distanceKm,includedKm,extraKm};
  };
  const updateKmBreakdown=prefix=>{
    const output=field(prefix+'-km-breakdown');
    const days=field(prefix+'-days');
    const distance=field(prefix+'-distance');
    if(!days.value||!days.validity.valid||!distance.validity.valid){output.textContent='';return}
    const quote=tripKilometres(prefix);
    output.textContent=quote.includedKm+' km included. '+(quote.extraKm==null
      ?'Enter the full round-trip distance, including any local travel.'
      :quote.extraKm+' extra km estimated.');
  };
  ['q','m'].forEach(prefix=>{
    ['days','distance'].forEach(name=>field(prefix+'-'+name)?.addEventListener('input',()=>updateKmBreakdown(prefix)));
  });
  const outstationQuote=(vehicle=data.vehicles.find(item=>item.id===field('m-vehicle').value)||data.vehicles[0])=>{
    const kmPerDay=vehicle.minKm||outstationKmPerDay;
    const distance=tripKilometres('m',kmPerDay,knownRouteDistance());
    const baseFare=vehicle.outstation*distance.days;
    const rate=vehicle.outstationExtra;
    const extraRate=Number.isFinite(rate)&&rate>0?rate:null;
    const extraFare=distance.extraKm===0?0
      :distance.extraKm!=null&&extraRate!=null?distance.extraKm*extraRate:null;
    return {...distance,kmPerDay,baseFare,extraRate,extraFare};
  };
  const extraFareText=quote=>{
    if(quote.extraFare==null)return 'To be confirmed';
    if(quote.extraKm===0)return money(0);
    return money(quote.extraFare)+' ('+quote.extraKm+' km × '+money(quote.extraRate)+'/km)';
  };
  const packageQuote=vehicle=>{
    const airport=val('m-service')==='Airport';
    const trip=val('m-trip');
    const fullDay=trip.includes('Full day');
    const eightHours=trip.includes('8 hours');
    const packageKey=eightHours?'local8':'local4';
    const baseFare=airport?vehicle.airport:fullDay?vehicle.fullDay:vehicle[packageKey];
    const includedKm=airport?35:fullDay?300:eightHours?80:40;
    const includedHours=airport||fullDay?null:eightHours?8:4;
    const kmRate=airport?vehicle.airportExtra:fullDay?null:vehicle[packageKey+'Km'];
    const hourRate=includedHours==null?null:vehicle[packageKey+'Hour'];
    const distance=field('m-package-distance').validity.valid?Number(val('m-package-distance')):0;
    const hours=includedHours!=null&&field('m-package-hours').validity.valid?Number(val('m-package-hours')):0;
    const extraKm=distance?Math.max(0,distance-includedKm):null;
    const extraHours=hours?Math.max(0,hours-includedHours):null;
    const priceExtra=(quantity,rate)=>quantity===0?0:quantity!=null&&rate!=null?quantity*rate:null;
    const kmFare=priceExtra(extraKm,kmRate);
    const hourFare=priceExtra(extraHours,hourRate);
    const lines=[
      'Base fare: '+money(baseFare)+(airport?' per transfer':'')+' ('+(fullDay?'Full day / ':includedHours!=null?includedHours+' hours / ':'')+includedKm+' km included)',
      'Extra distance: '+(distance?extraKm+' km'+(kmFare!=null?' · '+money(kmFare):' · fare to be confirmed'):'based on actual distance')+(kmRate!=null?' ('+money(kmRate)+'/km)':''),
    ];
    if(distance)lines.push('Estimated distance: '+distance+' km'+(airport?' per transfer':''));
    if(includedHours!=null){
      lines.push('Extra time: '+(hours?extraHours+' hour(s) · '+money(hourFare):'based on actual time')+' ('+money(hourRate)+'/hour)');
      if(hours)lines.push('Estimated duration: '+hours+' hour(s)');
    }
    if(kmFare!=null&&(includedHours==null||hourFare!=null))
      lines.push('Estimated fare: '+money(baseFare+kmFare+(hourFare||0))+(airport?' per transfer':''));
    lines.push(airport?'Airport toll included. Parking and other applicable charges confirmed separately.'
      :'Tolls and parking extra.'+(fullDay?' Night allowance after 10 PM: '+money(vehicle.night)+' if applicable.':''));
    if(airport&&trip==='Round-trip')lines.push('Confirm the quote for both transfers with the team.');
    return {baseFare,lines};
  };
  const updateFare=()=>{
    const vehicle=data.vehicles.find(item=>item.id===val('m-vehicle'));
    if(!vehicle)return;
    const heading='<strong>'+escape(vehicle.name)+'</strong> · '+escape(vehicle.seats)+' seats<br>';
    if(val('m-service')!=='Outstation'){
      field('fare-preview').innerHTML=heading+packageQuote(vehicle).lines.map(escape).join('<br>');
      return;
    }
    const quote=outstationQuote(vehicle);
    const distance=quote.distanceKm==null?'To be confirmed':Math.round(quote.distanceKm)+' km'+(val('m-distance')?' (entered)':' (route estimate)');
    field('fare-preview').innerHTML=heading+[
      'Indicative base fare: '+money(quote.baseFare)+' ('+money(vehicle.outstation)+' × '+quote.days+' day(s))',
      'Included distance: '+quote.includedKm+' km ('+quote.kmPerDay+' km/day)',
      'Extra distance: '+(quote.extraKm==null?'To be confirmed':quote.extraKm+' km'),
      'Estimated extra-kilometre fare: '+extraFareText(quote),
      'Estimated total distance: '+distance,
      'The team confirms the final fare. Tolls, parking, permits and any night allowance may apply.'
    ].map(escape).join('<br>');
  };
  ['m-package-distance','m-package-hours'].forEach(id=>field(id).addEventListener('input',updateFare));
  const updateSummary=()=>{let v=data.vehicles.find(x=>x.id===field('m-vehicle').value),service=field('m-service').value,local=service==='Local',vehicleName=local?localVehicleNames[v.id]:v.name,q=service==='Outstation'?outstationQuote(v):null;const estimateText=q?`Indicative base fare ${money(q.baseFare)} (${money(v.outstation)} × ${q.days} day${q.days===1?'':'s'})`: `Indicative fare ${money(packageQuote(v).baseFare)}`;const distanceText=q?(q.distanceKm==null?'Route distance unavailable in the rate guide':`Approx. ${Math.round(q.distanceKm)} km`):'';const extrasText=q?`${q.extraKm==null?'Extra distance, if any, will be quoted after route confirmation.':q.extraKm?`${q.extraKm} km beyond the included ${q.includedKm} km; additional distance rate to be confirmed.`:`Within the included ${q.includedKm} km allowance.`}`:'';document.querySelector('#booking-summary').innerHTML=`<strong>Booking No: #${escape(state.bookingId)}</strong><br><strong>${escape(service)} · ${escape(field('m-trip').value)}</strong><br>${escape(val('m-pickup'))} → ${escape(val('m-drop'))}<br>${escape(val('m-date'))} at ${escape(val('m-time'))} · ${escape(field('m-passengers').value)} passenger(s)${q?`<br>${q.days} trip day${q.days===1?'':'s'} · ${escape(distanceText)} · ${escape(vehicleName)}<br><strong>${escape(estimateText)}</strong><br>Estimated extra-kilometre fare: ${escape(extraFareText(q))}`:`<br>${escape(vehicleName)} · ${escape(estimateText)}`}<br>${escape(val('m-name'))} · ${escape(val('m-phone'))}${val('m-email')?`<br>${escape(val('m-email'))}`:''}${val('m-request')?`<br>${escape(val('m-request'))}`:''}${q?`<br><span class="muted">${escape(extrasText)} Final quote subject to confirmation.</span>`:'<br><span class="muted">Final fare and availability to be confirmed.</span>'}`;let msg;if(q){const distanceLine=q.distanceKm==null?'• Estimated total distance: to be confirmed':`• Estimated total distance: ${Math.round(q.distanceKm)} km (${val('m-distance')?'customer estimate including local travel':'round-trip route estimate'})`;const excessLine=q.extraKm==null?'• Extra distance: to be confirmed':`• Extra distance: ${q.extraKm} km estimated`;msg=`🚕 *GROOVY CABS · OUTSTATION BOOKING REQUEST*
${'━'.repeat(26)}
*BOOKING #${state.bookingId}*

*TRIP DETAILS*
• Route: ${val('m-pickup')} → ${val('m-drop')}
• Trip: ${field('m-trip').value} · ${q.days} day${q.days===1?'':'s'}
• Date: ${val('m-date')} · Pickup: ${val('m-time')}
• Passengers: ${field('m-passengers').value}

*VEHICLE & FARE*
• Vehicle: ${vehicleName} · ${v.seats} seats
• Rate: ${money(v.outstation)}/day × ${q.days}
• Base fare: ${money(q.baseFare)} (indicative)
• Included distance: ${q.includedKm} km (${q.kmPerDay} km/day × ${q.days} day${q.days===1?'':'s'})
${excessLine}
${distanceLine}
• Estimated extra-kilometre fare: ${extraFareText(q)}

*TERMS*
• Driver allowance included; tolls, parking and permits extra.
• Night allowance after 10 PM: ${money(v.night||v.allowance||0)} if applicable.
• Confirm route, availability and final fare with the team.

*CUSTOMER*
• ${val('m-name')} · ${val('m-phone')}
• Email: ${val('m-email')||'Not provided'}
• Request: ${val('m-request')||'None'}

Please confirm the booking and final trip amount.`}else{msg=`🚕 *GROOVY CABS · BOOKING REQUEST*
━━━━━━━━━━━━━━━━━━
*BOOKING #${state.bookingId}*
• Name: ${val('m-name')}
• Phone: ${val('m-phone')}
• Email: ${val('m-email')||'Not provided'}
• Service: ${service} · ${field('m-trip').value}
• Route: ${val('m-pickup')} → ${val('m-drop')}
• Date & time: ${val('m-date')} · ${val('m-time')}
• Passengers: ${field('m-passengers').value}
• Vehicle: ${vehicleName}
${packageQuote(v).lines.map(line=>'• '+line).join('\n')}
• Special request: ${val('m-request')||'None'}

Please confirm availability and final fare.`}let link=document.querySelector('#confirm-whatsapp');link.referrerPolicy='no-referrer';link.href=wa(msg);link.innerHTML=`${whatsappIcon} Continue on WhatsApp ↗`;link.setAttribute('aria-label','Continue to WhatsApp and send your booking request');document.querySelectorAll('#booking-summary .config-note').forEach(note=>note.remove());if(cfg.whatsappNumber){link.onclick=null;link.removeAttribute('aria-disabled');link.removeAttribute('title');link.removeAttribute('tabindex')}if(!cfg.whatsappNumber){link.href='#whatsapp-config';link.onclick=e=>e.preventDefault();link.setAttribute('aria-disabled','true');link.setAttribute('tabindex','-1');link.title='The operator WhatsApp number has not been configured yet.';link.textContent='WhatsApp not configured';document.querySelector('#booking-summary').insertAdjacentHTML('beforeend','<br><strong class="config-note">Booking details are ready, but the operator WhatsApp number still needs to be added in site-config.js.</strong>')}};
  modalClose.addEventListener('click',closeModal);
  modal.addEventListener('click',event=>{if(event.target===modal)closeModal()});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&modal.classList.contains('open'))closeModal()});
  field('m-vehicle').addEventListener('change',event=>{state.vehicle=event.target.value;updateFare()});
  field('m-service').addEventListener('change',event=>{
    state.service=event.target.value;
    syncTripFields('m',state.service);
  });
  modal.querySelectorAll('[data-next]').forEach(button=>button.addEventListener('click',()=>{
    const step=Number(button.dataset.next);
    if(step===2&&modal.querySelector('[data-step="1"]').classList.contains('active')&&!validateTrip('m',state.service))return;
    showStep(step);
  }));
  modal.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const items=[...modal.querySelectorAll('button:not([disabled]),a[href]:not([aria-disabled="true"]),input:not([disabled]),select:not([disabled]),textarea:not([disabled])')].filter(el=>el.offsetParent!==null);if(!items.length)return;const first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});
  document.querySelectorAll('[data-book-service]').forEach(b=>b.addEventListener('click',()=>openModal(b.dataset.bookService,b.dataset.vehicle)));
  document.querySelector('[data-send-booking]').addEventListener('click',()=>{
    if(!validate('m-vehicle')||!validate('m-name',/\p{L}/u.test(val('m-name'))?'':'Enter your name.')
      ||!validatePhone('m-phone')||!validate('m-email')||!validate('m-request'))return;
    if(!['m-package-distance','m-package-hours'].every(id=>field(id).disabled||validate(id)))return;
    const now=bookingTime();
    if(val('m-date')<now.date||(val('m-date')===now.date&&val('m-time')<=now.time)){
      showStep(1,false);
      validateTrip('m',state.service);
      return;
    }
    if(!String(cfg.whatsappNumber||'').replace(/\D/g,'')){showStep(4);return}
    updateSummary();
    field('confirm-whatsapp').click();
  });
  const localRateRail=document.querySelector('[data-local-rate-carousel]');
  document.querySelectorAll('[data-local-rate-prev],[data-local-rate-next]').forEach(button=>button.addEventListener('click',()=>{if(!localRateRail)return;const card=localRateRail.querySelector('.local-rate-card');const direction=button.hasAttribute('data-local-rate-prev')?-1:1;localRateRail.scrollBy({left:direction*((card?.getBoundingClientRect().width||300)+18),behavior:'smooth'});}));
  document.querySelectorAll('[data-home-rate-prev],[data-home-rate-next]').forEach(button=>button.addEventListener('click',()=>{const rail=button.closest('.home-rate-shell')?.querySelector('[data-home-rate-carousel]');if(!rail)return;const card=rail.querySelector('.home-rate-card');const direction=button.hasAttribute('data-home-rate-prev')?-1:1;rail.scrollBy({left:direction*((card?.getBoundingClientRect().width||340)+18),behavior:'smooth'});}));
  document.querySelectorAll('[data-vehicle-carousel-prev],[data-vehicle-carousel-next]').forEach(button=>button.addEventListener('click',()=>{const rail=button.closest('.vehicle-carousel-shell')?.querySelector('[data-vehicle-carousel]');if(!rail)return;const card=rail.querySelector('.vehicle-card');const direction=button.hasAttribute('data-vehicle-carousel-prev')?-1:1;rail.scrollBy({left:direction*((card?.getBoundingClientRect().width||300)+18),behavior:'smooth'});}));
  document.querySelectorAll('a[href="#book"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const book=document.querySelector('#book');if(!book){openModal(page==='local-cabs'?'Local':page==='outstation-cabs'?'Outstation':'Airport');return}book.scrollIntoView({behavior:'smooth'});setTimeout(()=>field('q-pickup')?.focus({preventScroll:true}),350)}));
  const quick=field('quick-book');
  if(quick){
    field('q-date').min=bookingTime().date;
    field('q-pax').addEventListener('change',syncQuickVehicles);
    quick.querySelectorAll('.service-tabs button').forEach(button=>button.addEventListener('click',()=>{
      quick.querySelectorAll('.service-tabs button').forEach(tab=>{
        tab.classList.toggle('active',tab===button);
        tab.setAttribute('aria-pressed',String(tab===button));
      });
      syncQuickVehicles();
    }));
    syncQuickVehicles();
    quick.addEventListener('submit',event=>{
      event.preventDefault();
      const service=quick.querySelector('.service-tabs .active').dataset.service;
      if(!validateTrip('q',service)||!validatePhone('q-phone'))return;
      const payload={event:'booking_form_submit',page_path:location.pathname};
      window.dataLayer.push(payload);
      window.dispatchEvent(new CustomEvent('groovy:conversion',{detail:payload}));
      openModal(service,val('q-vehicle'),true);
    });
  }
  const feedback=document.querySelector('#trip-feedback'),feedbackForm=document.querySelector('#trip-feedback-form');let feedbackStorageKey='nandi-trip-feedback-complete';
  const openTripFeedback=bookingId=>{feedbackStorageKey=`nandi-trip-feedback-${String(bookingId||'completed').replace(/[^a-zA-Z0-9_-]/g,'')}`;try{if(localStorage.getItem(feedbackStorageKey))return}catch{}if(!feedback.open)feedback.showModal()};
  feedback.querySelector('.feedback-close').addEventListener('click',()=>feedback.close());
  window.addEventListener('nandi:trip-completed',event=>openTripFeedback(event.detail?.bookingId));
  if(new URLSearchParams(location.search).get('trip')==='complete')setTimeout(()=>openTripFeedback(new URLSearchParams(location.search).get('bookingId')),300);
  feedbackForm.addEventListener('submit',event=>{event.preventDefault();const phone=String(cfg.whatsappNumber||'').replace(/\D/g,'');if(!phone){feedbackForm.querySelector('.feedback-status').textContent='The team’s WhatsApp number has not been added yet.';return}const rating=field('feedback-rating').value,message=field('feedback-message').value.trim(),bookingId=new URLSearchParams(location.search).get('bookingId')||'Completed trip';const text=`⭐ Groovy Cabs trip feedback\nBooking: ${bookingId}\nRating: ${rating}/5\nFeedback: ${message||'No additional comments'}`;window.open(wa(text),'_blank','noopener,noreferrer');try{localStorage.setItem(feedbackStorageKey,'sent')}catch{}feedbackForm.innerHTML='<span class="eyebrow">Thank you</span><h2>Feedback message opened.</h2><p class="muted">Tap Send in WhatsApp to share it with our team.</p><button class="btn btn-primary" type="button" data-feedback-done>Done</button>';feedbackForm.querySelector('[data-feedback-done]').addEventListener('click',()=>feedback.close())});
})();











