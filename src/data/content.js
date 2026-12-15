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

export const projects = [
  {
    slug: 'rooftop-festoon-lights-jhamsikhel',
    title: 'Rooftop festoon lights for a café terrace',
    client: 'Café terrace',
    location: 'Jhamsikhel, Lalitpur',
    year: 2025,
    service: 'event-lighting',
    image: '/images/rooftop-festoon.webp',
    alt: 'Three strings of warm festoon bulbs over a rooftop café terrace in Jhamsikhel at dusk',
    summary: 'Three runs of weatherproof festoon bulbs on steel posts, on their own timer-controlled circuit.',
    work: [
      'Installed two steel posts and a catenary wire so the bulbs carry no strain',
      'Ran a new outdoor circuit from the main board with RCCB protection',
      'Fitted IP65 sockets and a digital timer, on at dusk and off at 11 pm',
    ],
  },
  {
    slug: 'tihar-curtain-lights-house-bhaktapur',
    title: 'Tihar curtain lights on a three-storey house',
    client: 'Private home',
    location: 'Bhaktapur',
    year: 2025,
    service: 'event-lighting',
    image: '/images/festival-facade.webp',
    alt: 'House facade covered in warm curtain lights and balcony light strings during Tihar in Bhaktapur',
    summary: 'Curtain lights from the parapet, strings along both balconies, all from one safe outdoor supply.',
    work: [
      'Set up a temporary weatherproof distribution box with RCCB',
      'Hung 40 metres of curtain lights and 60 metres of balcony strings',
      'Came back after Bhai Tika to take everything down and test the circuit',
    ],
  },
  {
    slug: 'neon-coffee-sign-thamel',
    title: 'LED neon sign for a coffee shop',
    client: 'Coffee shop',
    location: 'Thamel, Kathmandu',
    year: 2024,
    service: 'lights-fitting',
    image: '/images/neon-cafe-sign.webp',
    alt: 'Pink LED neon coffee cup sign with amber steam lines on a brick wall in a Thamel café',
    summary: 'A custom pink and amber LED neon cup sign mounted on exposed brick, on a dusk-to-close timer.',
    work: [
      'Bent and mounted LED neon flex to the owner’s sketch',
      'Hid the driver and cabling behind the wall instead of a surface conduit',
      'Added a timer so the sign comes on at dusk',
    ],
  },
  {
    slug: 'distribution-board-upgrade-kathmandu',
    title: 'Distribution board upgrade for a 1990s house',
    client: 'Private home',
    location: 'Baneshwor, Kathmandu',
    year: 2024,
    service: 'maintenance',
    image: '/images/distribution-board.webp',
    alt: 'New distribution board with three rows of MCB breakers and RCCB protection in a Kathmandu house',
    summary: 'Old fuse box replaced with a 33-way MCB board, RCCB protection and a new earth pit.',
    work: [
      'Replaced rewirable fuses with labelled MCBs for each circuit',
      'Added RCCB protection to bathroom and kitchen circuits',
      'Dug a new earth pit and tested earth resistance at under 2 ohms',
    ],
  },
  {
    slug: 'restaurant-pendant-lighting-patan',
    title: 'Pendant lighting for a restaurant dining room',
    client: 'Restaurant',
    location: 'Patan, Lalitpur',
    year: 2024,
    service: 'lights-fitting',
    image: '/images/restaurant-pendants.webp',
    alt: 'Row of warm brass pendant lights hanging over a long restaurant table in Patan',
    summary: 'Five brass pendants at staggered heights over the long table, on a single dimmer.',
    work: [
      'Positioned ceiling points to line up with the table, not the old fittings',
      'Fitted 2700K dimmable lamps and a trailing-edge dimmer',
      'Rewired the dining room lighting circuit while the ceiling was open',
    ],
  },
  {
    slug: 'cove-led-lighting-living-room-budhanilkantha',
    title: 'Cove LED lighting in a living room',
    client: 'Private home',
    location: 'Budhanilkantha, Kathmandu',
    year: 2023,
    service: 'lights-fitting',
    image: '/images/cove-led-living-room.webp',
    alt: 'Warm cove LED strip lighting along a living room ceiling with a floor lamp beside the sofa',
    summary: 'Warm cove LED strip around the false ceiling plus a switched floor socket for the lamp.',
    work: [
      'Installed 18 metres of 2700K LED strip in aluminium profile',
      'Fitted a proper constant-voltage driver with room to spare',
      'Added a switched floor socket so the lamp works from the door',
    ],
  },
]

export const steps = [
  { title: 'Call or message', text: 'Tell us what’s wrong or what you want built. A photo on WhatsApp helps.' },
  { title: 'Site visit', text: 'We look at your wiring and board, usually within two days, and explain what we find.' },
  { title: 'Written quote', text: 'A fixed price with materials listed. No surprises halfway through the job.' },
  { title: 'The work', text: 'Done by our own licensed electricians, with dust sheets down and the site cleaned after.' },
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
    q: 'Are your electricians licensed?',
    a: 'All our work is carried out or supervised by licensed electricians, and we hold an electrical contractor licence. We are happy to show it before we start.',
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
