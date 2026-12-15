// Services, past projects and FAQs. Swap the sample text and photos for your own.
// Real job photos (with descriptive file names) help both trust and Google Images ranking.

export const services = [
  {
    slug: 'house-wiring',
    name: 'New house wiring, single and three phase',
    short: 'Complete wiring for new houses, from the meter to every socket, on single-phase or three-phase supply.',
    detail:
      'We plan every circuit with you before the walls are chased, lay concealed conduit, use NS-marked copper cable and fit a properly rated MCB board with earthing. For bigger houses, lifts, pumps or heavy loads we set up three-phase supply and balance the load across phases. You get a labelled circuit chart at hand-over.',
  },
  {
    slug: 'maintenance',
    name: 'Electrical maintenance and repairs',
    short: 'Tripping breakers, dead sockets, flickering lights and burning smells, found and fixed, plus regular check-ups for homes and shops.',
    detail:
      'We carry testers and spare parts in the van, so most faults are traced and repaired in one visit. For shops, offices and apartment buildings we also offer scheduled maintenance: checking boards, earthing and loose connections before they cause a fault.',
  },
  {
    slug: 'cctv',
    name: 'CCTV camera installation',
    short: 'Cameras for homes, shops and offices, with recording and live viewing on your phone.',
    detail:
      'We help you choose camera positions that cover gates, entrances and tills, run neat cabling, set up the DVR or NVR recorder with backup power, and connect it to your phone so you can watch from anywhere. We also service and extend existing systems.',
  },
  {
    slug: 'water-motor',
    name: 'Automatic water motor fitting',
    short: 'Water pump installation with automatic controllers that fill the tank and switch off on their own.',
    detail:
      'We fit and wire the motor with its own protected circuit, install float switches or a sensor-based controller on the roof tank, and add dry-run protection so the pump stops when there is no water. No more running upstairs to check the tank.',
  },
  {
    slug: 'lights-fitting',
    name: 'Light fitting',
    short: 'Ceiling lights, pendants, cove LED strips, outdoor lights and LED signs fitted neatly and safely.',
    detail:
      'From replacing a single tube light to lighting a whole restaurant, we fit the fittings, drivers and dimmers properly so LEDs don’t flicker or fail early, and help you choose warm or cool light for each room.',
  },
  {
    slug: 'telephone-lines',
    name: 'Telephone and internet line setup',
    short: 'Telephone, intercom and network cabling run to every room, ready for your landline, internet and Wi-Fi.',
    detail:
      'Best done during wiring, but we can add it later too. We run telephone and LAN cable in conduit, fit the wall points and connect the incoming line, so you are not left with cables stapled along the walls.',
  },
  {
    slug: 'event-lighting',
    name: 'Tihar and event decoration lighting',
    short: 'Tihar lights, wedding and party decoration, installed on a separate protected supply and taken down after.',
    detail:
      'Decoration lights are where most temporary wiring goes wrong. We run them from a dedicated weatherproof supply with RCCB protection, add timers if you want them, and come back to remove everything once the festival or event is over.',
  },
]

// Real jobs. Each entry gets its own page at /projects/<slug>.
// `images[0]` is the cover. `location` and `year` are optional; add them when known.
export const projects = [
  {
    slug: 'j-lon-beauty-parlour-salon-lighting',
    title: 'Salon lighting for J Lon Beauty Parlour',
    client: 'J Lon Beauty Parlour',
    location: '',
    year: null,
    service: 'lights-fitting',
    summary:
      'Hidden LED backlighting behind sculpted wave and arch walls, a glowing fluted oval feature and recessed downlights across the whole salon.',
    work: [
      'Wired and installed warm LED strip behind every curved wall panel so the light washes out from the edges',
      'Fitted the backlit fluted oval feature in the waiting corner',
      'Installed recessed LED downlights across the ceiling on separate switched circuits',
      'Worked alongside the interior team, following the designer’s renders from wiring stage to finish',
    ],
    images: [
      { src: '/images/work/j-lon-beauty-parlour-salon-cove-lighting.webp', width: 1600, height: 1200, alt: 'Finished J Lon Beauty Parlour salon with warm LED backlit wave wall, glowing arches and recessed downlights', caption: 'The finished salon' },
      { src: '/images/work/j-lon-fluted-oval-wall-cove-light.webp', width: 1200, height: 1600, alt: 'Fluted oval wall feature with warm hidden LED strip glowing around its edge behind a waiting chair', caption: 'Backlit fluted oval in the waiting corner' },
      { src: '/images/work/j-lon-wave-wall-led-backlight.webp', width: 1600, height: 1200, alt: 'Sculpted wave wall with warm LED backlight, tested before the salon furniture went in', caption: 'Wave wall lit for testing' },
      { src: '/images/work/j-lon-wave-and-arch-walls-installation.webp', width: 1600, height: 1200, alt: 'Wave wall and arch panels lit during installation with materials still on the floor', caption: 'During installation' },
    ],
    design: [
      { src: '/images/work/j-lon-design-render-styling-area.webp', width: 1600, height: 1004, alt: 'Interior designer’s render of the J Lon styling area with arch lights and ring pendant', caption: 'Designer’s render: styling area' },
      { src: '/images/work/j-lon-design-render-entrance.webp', width: 1600, height: 1153, alt: 'Interior designer’s render of the J Lon entrance with LED ring wall and backlit fluted panel', caption: 'Designer’s render: entrance' },
      { src: '/images/work/j-lon-design-render-salon.webp', width: 1600, height: 1111, alt: 'Interior designer’s render of the J Lon salon with LED-framed mirrors and ring chandeliers', caption: 'Designer’s render: main salon' },
    ],
  },
  {
    slug: 'crystal-banquet-hall-lighting',
    title: 'Backlit pillars and hall lighting at Crystal Banquet',
    client: 'Crystal Banquet',
    location: 'Man Bhawan, Lalitpur',
    year: null,
    service: 'lights-fitting',
    summary:
      'LED backlighting inside every carved pillar of the banquet hall, with recessed downlights across the false ceiling and warm cove lines along its edges.',
    work: [
      'Fitted LED strip inside each wooden pillar behind diffuser panels, so the carved jali fronts glow evenly',
      'Wired all pillar lights back to the hall control point so they switch together',
      'Installed rows of recessed LED downlights across the false ceiling',
      'Worked around the carpenters and decorators while the hall was being renovated',
    ],
    images: [
      { src: '/images/work/crystal-banquet-hall-backlit-pillars.webp', width: 1600, height: 1200, alt: 'Crystal Banquet hall at Man Bhawan with glowing carved pillars, recessed downlights and gold ceiling trim', caption: 'The finished hall' },
      { src: '/images/work/crystal-banquet-pillar-lights-installation.webp', width: 1200, height: 1600, alt: 'Row of pillars with LED backlight panels switched on during installation at Crystal Banquet', caption: 'Pillar lights during installation' },
      { src: '/images/work/crystal-banquet-pillar-lights-testing.webp', width: 1200, height: 1600, alt: 'Electrician on a ladder fitting LED pillar lights in the Crystal Banquet hall', caption: 'Testing before the carved fronts went on' },
    ],
    videos: [
      { src: '/video/crystal-banquet-pillars-before-after.mp4', poster: '/video/crystal-banquet-pillars-before-after.webp', width: 540, height: 960, caption: 'Before and after' },
    ],
  },
  {
    slug: 'wedding-and-festival-lights-family-homes',
    title: 'Wedding and Tihar lights on family homes',
    client: 'Private homes',
    location: '',
    year: null,
    service: 'event-lighting',
    summary: 'Curtain lights down every face of the house, swags across the windows and canopies of fairy lights over gates and courtyards, for weddings and Tihar.',
    work: [
      'Covered three- and four-storey houses top to bottom in curtain lights, with hanging star lights over doors and windows',
      'Strung fairy-light canopies from the roof down to the gate and across the courtyard',
      'Ran everything from a separate protected supply, so the house wiring is never overloaded',
      'Came back after the celebrations to take every light down',
    ],
    images: [
      { src: '/images/work/wedding-lights-three-storey-house.webp', width: 1600, height: 1010, alt: 'Three-storey house covered in warm white curtain lights and swags with fairy-light strings across the yard', caption: 'Wedding lights on a three-storey house' },
      { src: '/images/work/wedding-house-gate-and-curtain-lights.webp', width: 1600, height: 1000, alt: 'Wedding gate with red and gold drapes in front of a house lit with curtain lights', caption: 'The same house with its wedding gate' },
      { src: '/images/work/canopy-fairy-lights-brick-house-gate.webp', width: 1600, height: 1200, alt: 'Fairy-light canopy over the gate and courtyard of a red brick house at dusk', caption: 'Fairy-light canopy over the gate' },
      { src: '/images/work/canopy-fairy-lights-brick-house-dusk.webp', width: 1280, height: 960, alt: 'Curtain lights along a brick boundary wall with a canopy of lights over the house behind', caption: 'Curtain lights along the boundary wall' },
      { src: '/images/work/curtain-lights-green-house.webp', width: 1280, height: 960, alt: 'Large green and orange house with warm curtain lights down every floor', caption: 'Curtain lights on every floor' },
      { src: '/images/work/multicolour-curtain-lights-white-house.webp', width: 1600, height: 1200, alt: 'White house with multicoloured curtain lights and hanging star lights over the door', caption: 'Multicoloured lights for Tihar' },
    ],
  },
  {
    slug: 'athelene-gym-hexagon-led-lighting',
    title: 'Hexagon LED lights and ceiling profiles for Athelene Gym',
    client: 'Athelene Gym',
    location: '',
    year: null,
    service: 'lights-fitting',
    summary:
      'Rows of hexagon LED lights hung from the steel roof trusses over the training floor, plus recessed LED profile frames and downlights in the gym’s rooms.',
    work: [
      'Hung hexagon LED fittings from the roof trusses in two staggered rows down the full length of the gym',
      'Ran the supply along the steelwork so the cabling stays out of sight from the floor',
      'Framed the false ceilings with recessed LED profile lines and fitted downlights inside each frame',
    ],
    images: [
      { src: '/images/work/athelene-gym-hexagon-led-lights.webp', width: 721, height: 1600, alt: 'Two rows of glowing hexagon LED lights hung from the steel roof trusses over the Athelene Gym training floor', caption: 'Hexagon lights over the training floor' },
      { src: '/images/work/athelene-gym-false-ceiling-led-profile.webp', width: 1280, height: 960, alt: 'False ceiling framed by a warm recessed LED profile line with rows of downlights at Athelene Gym', caption: 'LED profile frame with downlights' },
      { src: '/images/work/athelene-gym-room-ceiling-led-frame.webp', width: 1280, height: 960, alt: 'Square ceiling panel outlined with a recessed LED profile and six downlights in an Athelene Gym room', caption: 'Ceiling frame in a side room' },
      { src: '/images/work/athelene-gym-ceiling-led-profile-downlights.webp', width: 960, height: 1280, alt: 'Long ceiling panel edged with warm LED profile lines and recessed downlights at Athelene Gym', caption: 'Corridor ceiling' },
    ],
  },
  {
    slug: 'beerville-garden-restaurant-outdoor-bar-lighting',
    title: 'Outdoor bar lighting for Beerville Garden Restaurant',
    client: 'Beerville Garden Restaurant',
    location: '',
    year: null,
    service: 'lights-fitting',
    summary:
      'Black pendant lights over the bar counter, a glowing LED strip along the base of the bar, downlights in the canopy and festoon bulbs across the garden.',
    work: [
      'Hung a row of black pendant lights at staggered heights over the outdoor bar counter',
      'Fitted LED strip under the bar counter so its base glows at night',
      'Installed downlights in the glass canopy and strung festoon bulbs over the garden seating',
      'Used outdoor-rated fittings and sealed connections throughout, since the bar is open to the weather',
    ],
    images: [
      { src: '/images/work/beerville-garden-restaurant-outdoor-bar.webp', width: 1600, height: 721, alt: 'Outdoor bar at Beerville Garden Restaurant with black pendant lights, glowing LED strip under the counter and festoon bulbs above', caption: 'The bar on opening night' },
    ],
  },
  {
    slug: 'tushita-restaurant-garden-fairy-lights',
    title: 'Fairy-light entrance and garden for Tushita Restaurant',
    client: 'Tushita Restaurant',
    location: '',
    year: null,
    service: 'event-lighting',
    summary: 'Curtain lights hanging from the entrance sign and fairy lights wrapped through the trees and plants along the garden path.',
    work: [
      'Hung curtain lights from the entrance sign and gate frame',
      'Wrapped the trees and climbers along the garden path in warm fairy lights',
      'Kept all cabling and connections weatherproof and off the walkway',
    ],
    images: [
      { src: '/images/work/tushita-restaurant-entrance-fairy-lights.webp', width: 1280, height: 960, alt: 'Tushita Restaurant entrance gate with curtain lights hanging from the sign and fairy lights along the garden path', caption: 'The entrance at night' },
    ],
    videos: [
      { src: '/video/tushita-garden-fairy-lights.mp4', poster: '/video/tushita-garden-fairy-lights.webp', width: 960, height: 540, caption: 'Walking through the garden path' },
    ],
  },
  {
    slug: 'bento-lounge-valentines-heart-light',
    title: "Valentine's heart light for Bento Lounge & Bar",
    client: 'Bento Lounge & Bar',
    location: '',
    year: null,
    service: 'event-lighting',
    summary: "A large heart-and-arrow light outline hung over the rooftop lounge for Valentine's Day.",
    work: [
      'Built the heart and arrow frame and outlined it with warm fairy lights',
      'Hung it securely from the roof structure above the seating area',
      'Powered it from a protected outdoor socket so it could run all evening',
    ],
    images: [
      { src: '/images/work/bento-lounge-valentines-heart-light.webp', width: 1066, height: 1599, alt: "Glowing heart-and-arrow light outline above the rooftop seating at Bento Lounge & Bar for Valentine's Day", caption: 'Photo: Bento Lounge & Bar' },
    ],
  },
  {
    slug: 'crystal-banquet-wedding-light-tunnel',
    title: 'Wedding fairy-light tunnel at Crystal Banquet',
    client: 'Crystal Banquet',
    location: 'Man Bhawan, Lalitpur',
    year: null,
    service: 'event-lighting',
    summary: 'A walk-through tunnel of warm fairy lights over the red carpet, leading guests from the gate to the wedding reception.',
    work: [
      'Built the tunnel frame and strung warm fairy lights in rows from end to end',
      'Hung light curtains down the side drapes along the walkway',
      'Ran the lights from a separate protected outdoor supply and took everything down after the event',
    ],
    images: [
      { src: '/images/work/crystal-banquet-wedding-light-tunnel.webp', width: 1280, height: 960, alt: 'Tunnel of warm fairy lights over a red carpet leading to a wedding reception at Crystal Banquet', caption: 'The entrance tunnel at night' },
    ],
  },
  {
    slug: 'christmas-party-hall-fairy-light-ceiling',
    title: 'Fairy-light ceiling for a Christmas party hall',
    client: 'Christmas party',
    location: '',
    year: null,
    service: 'event-lighting',
    summary: 'Fairy-light strings radiating from the centre of the ceiling, with curtain lights down every wall of the function hall.',
    work: [
      'Fixed fairy-light strings from a central point out to every edge of the ceiling',
      'Hung curtain lights down the walls around the room',
      'Fitted everything without drilling into the ceiling tiles, and removed it after the party',
    ],
    images: [
      { src: '/images/work/christmas-party-hall-fairy-light-ceiling.webp', width: 1280, height: 960, alt: 'Function hall decorated for Christmas with fairy-light strings across the ceiling and curtain lights on the walls', caption: 'The hall ready for the party' },
    ],
  },
  {
    slug: 'tree-wrap-fairy-lights-events',
    title: 'Tree wrap lights for events and public spaces',
    client: 'Events and public spaces',
    location: '',
    year: null,
    service: 'event-lighting',
    summary: 'Trunks and branches wrapped tightly in warm fairy lights, turning trees into centrepieces for parties, weddings and neighbourhood celebrations.',
    work: [
      'Wrapped trunks and every main branch in tight spirals of fairy lights',
      'Added coloured uplights to light the canopy above',
      'Used outdoor-rated cable and connectors, secured so nothing hangs at head height',
    ],
    images: [
      { src: '/images/work/tree-wrap-fairy-lights-party.webp', width: 900, height: 1600, alt: 'Tree wrapped in warm fairy lights with a red-lit canopy above guests at an outdoor party', caption: 'At an outdoor party' },
      { src: '/images/work/tree-wrap-fairy-lights-street.webp', width: 1200, height: 1600, alt: 'Tree beside a street railing wrapped in warm fairy lights at night', caption: 'Beside a neighbourhood street' },
    ],
  },
  {
    slug: 'j-lon-beauty-parlour-led-ring-wall',
    title: 'LED ring wall light at J Lon Beauty Parlour',
    client: 'J Lon Beauty Parlour',
    location: '',
    year: null,
    service: 'lights-fitting',
    summary: 'Three overlapping rings of LED neon flex set into the entrance wall, behind the J Lon logo.',
    work: [
      'Marked out the three rings on the wall from the designer’s drawing',
      'Bent and fixed LED neon flex into each ring with hidden joints',
      'Ran the drivers and cabling inside the wall so nothing shows once the logo panel goes on',
    ],
    images: [
      { src: '/images/work/j-lon-led-ring-wall-light.webp', width: 1200, height: 1600, alt: 'Three overlapping LED neon rings glowing on the entrance wall of J Lon Beauty Parlour', caption: 'Rings switched on for the first time' },
      { src: '/images/work/j-lon-led-ring-wall-side-view.webp', width: 1200, height: 1600, alt: 'Side view of the triple LED ring wall light next to the stairs at J Lon', caption: 'From the stairs' },
      { src: '/images/work/j-lon-led-ring-wall-evening.webp', width: 1200, height: 1600, alt: 'LED ring wall glowing warm in the evening during installation at J Lon', caption: 'In the evening' },
    ],
  },
  {
    slug: 'j-lon-beauty-parlour-ceiling-led-profile',
    title: 'Ceiling LED profile lights at J Lon Beauty Parlour',
    client: 'J Lon Beauty Parlour',
    location: '',
    year: null,
    service: 'lights-fitting',
    summary: 'Recessed LED profile lines framing the false ceilings and running the length of the corridor, with downlights between.',
    work: [
      'Set aluminium LED profiles into the false ceiling for clean, straight lines of light',
      'Framed each ceiling panel and added recessed downlights around it',
      'Ran twin profile lines along the corridor ceiling, wired from one switch',
    ],
    images: [
      { src: '/images/work/j-lon-false-ceiling-led-profile.webp', width: 1600, height: 1200, alt: 'False ceiling framed with recessed LED profile lines and round downlights at J Lon', caption: 'Profile lines framing the false ceiling' },
      { src: '/images/work/j-lon-ceiling-led-profile-moulding.webp', width: 1600, height: 1200, alt: 'Rectangular LED profile line around a ceiling panel with decorative moulding and downlights', caption: 'With decorative moulding' },
      { src: '/images/work/j-lon-corridor-led-profile-ceiling.webp', width: 1200, height: 1600, alt: 'Corridor ceiling with two long recessed LED profile lines at J Lon Beauty Parlour', caption: 'Corridor before the walls were finished' },
    ],
  },
]

export const steps = [
  { title: 'Call or message', text: 'Tell us what’s wrong or what you want built. A photo on WhatsApp helps.' },
  { title: 'Site visit', text: 'We look at your wiring and board, usually within two days, and explain what we find.' },
  { title: 'Written quote', text: 'A fixed price with materials listed. No surprises halfway through the job.' },
  { title: 'The work', text: 'Done by Monu and his own team, with dust sheets down and the site cleaned after.' },
  { title: 'Test and hand-over', text: 'Every circuit is tested. You get a circuit chart and a one-year workmanship guarantee.' },
]

export const faqs = [
  {
    q: 'How much does an electrician visit cost in Kathmandu?',
    a: 'The site visit and quote for any job are free within Kathmandu Valley. For small repairs we charge a fixed call-out fee plus parts, and we tell you the price before we start.',
  },
  {
    q: 'Do you do emergency electrical repairs at night?',
    a: 'Yes. For burning smells, sparking sockets or a total power loss that isn’t a load-shedding cut, call us any time and we’ll come out.',
  },
  {
    q: 'Can you put up Tihar and wedding lights and take them down after?',
    a: 'Yes. We install decoration lights on a separate protected supply so they can’t overload your house wiring, and we come back to remove them once the event is over.',
  },
  {
    q: 'Who will actually do the work?',
    a: 'Monu Kumar Patel, our head electrician, plans and checks every job himself, and works on site with his own small team. You deal with the same person from the first call to the hand-over.',
  },
  {
    q: 'Do you wire new houses with three-phase supply?',
    a: 'Yes. We wire new houses for single-phase or three-phase supply, including the board, earthing and load balancing, and we can coordinate the meter connection.',
  },
  {
    q: 'Can you install CCTV and set it up on my phone?',
    a: 'Yes. We install the cameras and recorder, and set up the app so you can watch live and play back recordings from your phone.',
  },
  {
    q: 'Do you guarantee your work?',
    a: 'Every job comes with a one-year workmanship guarantee. If something we installed fails because of how it was fitted, we fix it free.',
  },
]
