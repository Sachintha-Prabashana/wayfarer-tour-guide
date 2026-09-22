import teaImg from '@/assets/images/ceylon_tea_highlands.jpg'
import sigiriyaImg from '@/assets/images/sigiriya_hero_bg.jpg'
import sigiriyaSquareImg from '@/assets/images/sigiriya.jpg'
import yalaImg from '@/assets/images/yala_leopards_safari.jpg'
import yalaAltImg from '@/assets/images/yala.jpg'
import nineArchImg from '@/assets/images/nine_arch.jpg'
import nineArchBridgeImg from '@/assets/images/ella_nine_arch_bridge.jpg'
import kandyImg from '@/assets/images/kandy_temple_lake.jpg'
import galleImg from '@/assets/images/galle_fort_ramparts.jpg'
import mirissaImg from '@/assets/images/mirissa.jpg'
import vanImg from '@/assets/images/van.jpg'

export interface ItineraryDay {
  day: number
  title: string
  subtitle?: string
  description: string
  driveInfo?: string
  meals?: string[]
  accommodation?: string
  activities?: string[]
  image?: string
}

export interface TourHotel {
  name: string
  location: string
  stars: number
  category: string
  image?: string
}

export interface TourFAQ {
  question: string
  answer: string
}

export interface TourReview {
  id: string
  author: string
  country: string
  date: string
  rating: number
  title: string
  comment: string
  avatar?: string
}

export interface TourPackage {
  id: string
  aliasIds?: string[]
  title: string
  subtitle: string
  category: 'cultural' | 'adventure' | 'beach' | 'wildlife' | 'luxury'
  categoryLabel?: string
  badge?: string
  durationDays: number
  priceUSD: number
  rating: number
  reviewsCount: number
  featured: boolean
  image: string
  galleryImages: string[]
  overview: string
  highlights: string[]
  included: string[]
  excluded: string[]
  routeWaypoints: string[]
  quickMetrics: {
    pace: string
    groupType: string
    accommodations: string
    bestSeason: string
    totalDistance: string
    language: string
  }
  itinerary: ItineraryDay[]
  hotels: TourHotel[]
  faqs: TourFAQ[]
  reviews: TourReview[]
}

export const TOURS_DATA: TourPackage[] = [
  {
    id: 'cultural-triangle-sigiriya-kandy',
    aliasIds: ['tour-1'],
    title: 'The Ceylon Tea Mist & Cultural Highlands',
    subtitle: 'Explore Ancient UNESCO Kingdoms, Royal Temples, Mist-Kissed Tea Estates & Iconic Railways',
    category: 'cultural',
    categoryLabel: 'Highlands & Colonial Heritage',
    badge: 'Signature',
    durationDays: 7,
    priceUSD: 640,
    rating: 4.95,
    reviewsCount: 128,
    featured: true,
    image: teaImg,
    galleryImages: [teaImg, sigiriyaImg, kandyImg, nineArchBridgeImg, vanImg],
    overview: `Embark on an unforgettable 7-day luxury journey through the heart of Sri Lanka. From climbing the majestic 5th-century Sigiriya Lion Rock Fortress at dawn to soaking in the spiritual ambiance of Kandy's Temple of the Sacred Tooth Relic, this curated itinerary blends heritage, nature, and comfort. Traverse lush tea plantations in Nuwara Eliya, experience the iconic blue train voyage across Nine Arch Bridge in Ella, and unwind in handpicked luxury boutique hotels with a private dedicated chauffeur guide.`,
    highlights: [
      'Private luxury climate-controlled vehicle & dedicated English chauffeur-guide',
      'Sunrise climb up the UNESCO World Heritage Sigiriya Lion Rock Fortress',
      'Sacred evening blessing ceremony at Kandy Temple of the Tooth Relic',
      'Iconic observation-class scenic train journey through Ceylon Tea Country',
      'High tea at historic colonial tea plantation bungalow & factory tour',
      'Guided walk along Ella Nine Arch Bridge & Little Adam\'s Peak summit trek',
    ],
    included: [
      'Private Luxury Executive Van / SUV with dedicated licensed Tourist Driver Guide',
      'All fuel, expressway tolls, driver accommodation, and food allowances',
      '6 Nights stay in curated 4-Star & 5-Star Boutique Hotels',
      'Daily gourmet breakfast & 4 luxury dinners',
      'Reserved First-Class / Observation train tickets from Kandy to Ella',
      'Sigiriya Rock & Kandy Temple entrance tickets & permits',
      'Complimentary chilled bottled water, Wi-Fi on board, and tropical fruit basket',
      '24/7 dedicated concierge assistance & travel insurance backing',
    ],
    excluded: [
      'International flights to/from Colombo BIA Airport',
      'Sri Lanka Tourist Visa (ETA fee)',
      'Personal expenses, tips for chauffeur & room stewards',
      'Optional hot air balloon ride or zip-lining in Ella',
    ],
    routeWaypoints: ['Colombo BIA Airport', 'Sigiriya & Dambulla', 'Royal Kandy', 'Nuwara Eliya', 'Ella Highlands', 'Galle Fort', 'Colombo BIA'],
    quickMetrics: {
      pace: 'Leisurely & Immersive',
      groupType: '100% Private Chauffeured',
      accommodations: '4★ & 5★ Boutique Estates',
      bestSeason: 'Year-Round (Best Nov – May)',
      totalDistance: '~780 km in luxury comfort',
      language: 'English / Multilingual Guide',
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Colombo & Scenic Transfer to Sigiriya',
        subtitle: 'Golden Cave Temples & Tropical Welcome',
        description: 'Warmly greeted by your private chauffeur guide at Colombo Bandaranaike International Airport (CMB). Enjoy a comfortable transfer through lush countryside towards Dambulla. En route, explore the ancient 1st-century BCE Dambulla Golden Cave Temple housing majestic Buddha statues and ceiling murals.',
        driveInfo: '148 km · ~3.5 hrs drive in private luxury AC vehicle',
        meals: ['Dinner'],
        accommodation: 'Heritance Kandalama / Amaya Lake Dambulla',
        image: sigiriyaImg,
        activities: ['Airport luxury pick-up', 'Dambulla Cave Temple visit', 'Welcome dinner at lakefront resort'],
      },
      {
        day: 2,
        title: 'Sigiriya Lion Rock Fortress & Village Culinary Safari',
        subtitle: '5th-Century Royal Fortress & Traditional Ceylon Feast',
        description: 'Ascend the iconic UNESCO-listed Sigiriya Lion Rock Fortress in the cool morning air to marvel at ancient frescoes and panoramic jungle views. Afternoon experience an authentic rural village tour with a traditional catamaran ride and home-cooked Sri Lankan curry feast.',
        driveInfo: '35 km · Local sightseeing drive',
        meals: ['Breakfast', 'Lunch', 'Dinner'],
        accommodation: 'Heritance Kandalama / Hotel Sigiriya',
        image: sigiriyaSquareImg,
        activities: ['Sigiriya Lion Rock climb', 'Mirror Wall & Frescoes viewing', 'Traditional village lunch'],
      },
      {
        day: 3,
        title: 'Spice Gardens & Sacred Kingdom of Kandy',
        subtitle: 'Royal Botanical Gardens & Temple of the Tooth Relic',
        description: 'Journey south to Kandy via the Matale Spice Gardens. Visit the lush Royal Botanical Gardens in Peradeniya. In the evening, witness a traditional Kandyan cultural dance performance followed by a private guided visit to the Temple of the Sacred Tooth Relic during evening rituals.',
        driveInfo: '90 km · ~2.5 hrs scenic drive',
        meals: ['Breakfast', 'Dinner'],
        accommodation: 'The Golden Crown Hotel / Earl’s Regency Kandy',
        image: kandyImg,
        activities: ['Spice & Herbal Garden walk', 'Royal Botanical Gardens tour', 'Temple of Tooth evening ceremony'],
      },
      {
        day: 4,
        title: 'Misty Highlands of Nuwara Eliya',
        subtitle: 'Ramboda Falls, Tea Factory & Colonial High Tea',
        description: 'Winding scenic climb into Ceylon’s mist-kissed tea country. Pause at Ramboda Waterfall before touring a historic tea estate and factory to learn the craft of Ceylon Tea. Check into your heritage tea bungalow and enjoy traditional High Tea on the manicured lawns.',
        driveInfo: '78 km · ~2.5 hrs mountain drive',
        meals: ['Breakfast', 'Dinner'],
        accommodation: 'Heritance Tea Factory / The Grand Hotel Nuwara Eliya',
        image: teaImg,
        activities: ['Ramboda Falls photo stop', 'Tea Plucking & Factory experience', 'Grand Hotel English High Tea'],
      },
      {
        day: 5,
        title: 'Iconic Blue Train Voyage to Ella',
        subtitle: 'World’s Most Beautiful Rail Journey & Nine Arch Bridge',
        description: 'Board the legendary observation train from Nanu Oya to Ella, winding past cascading waterfalls, pine forests, and cloud-draped valleys. Afternoon visit the majestic Nine Arch Bridge to capture the train crossing over the viaduct, followed by sunset at Little Adam’s Peak.',
        driveInfo: '65 km (Train + Chauffeur meeting at station)',
        meals: ['Breakfast'],
        accommodation: '98 Acres Resort & Spa / Mountain Heaven Ella',
        image: nineArchBridgeImg,
        activities: ['Observation-class scenic train ride', 'Nine Arch Bridge walking tour', 'Sunset hike up Little Adam’s Peak'],
      },
      {
        day: 6,
        title: 'Descend to Ravana Waterfalls & Coastal Galle Fort',
        subtitle: 'Southern Coast Highway & Historic Dutch Ramparts',
        description: 'Marvel at Ravana Waterfalls before descending from the highlands to the southern palm-fringed coast. Arrive at UNESCO World Heritage Galle Fort. Walk through cobble-paved colonial alleys, artisan boutiques, and watch the sunset from the Dutch Ramparts.',
        driveInfo: '210 km · ~4.0 hrs highway drive',
        meals: ['Breakfast', 'Dinner'],
        accommodation: 'Le Grand Galle / Fort Bazaar Boutique Hotel',
        image: galleImg,
        activities: ['Ravana Falls photo stop', 'Galle Fort ramparts sunset walking tour', 'Seafood dinner in historic fort'],
      },
      {
        day: 7,
        title: 'Colombo City Highlights & Airport Departure',
        subtitle: 'Independence Square, Souvenirs & Chauffeur Farewell',
        description: 'Enjoy a leisurely breakfast overlooking the ocean. Drive along the Southern Expressway to Colombo for a brief city landmark drive (Independence Square, Gangaramaya Temple, Laksala tea & craft shopping) before a smooth drop-off at CMB Airport for your flight home.',
        driveInfo: '155 km · ~2.5 hrs expressway transfer',
        meals: ['Breakfast'],
        accommodation: 'Departure',
        image: vanImg,
        activities: ['Colombo city landmark drive', 'Artisan souvenir shopping', 'Airport departure transfer'],
      },
    ],
    hotels: [
      { name: 'Heritance Kandalama', location: 'Dambulla', stars: 5, category: 'Eco-Luxury Forest Resort', image: sigiriyaImg },
      { name: 'Heritance Tea Factory', location: 'Nuwara Eliya', stars: 5, category: 'Historic Colonial Heritage Hotel', image: teaImg },
      { name: '98 Acres Resort & Spa', location: 'Ella', stars: 5, category: 'Mountain Boutique Villa', image: nineArchBridgeImg },
      { name: 'Le Grand Galle', location: 'Galle Fort', stars: 5, category: 'Oceanfront Luxury Fort Hotel', image: galleImg },
    ],
    faqs: [
      {
        question: 'Is the vehicle private for just our travel group?',
        answer: 'Yes! All Wayfarer tours are 100% private. You will have a dedicated luxury air-conditioned vehicle (Toyota KDH van or Prado SUV depending on group size) with your personal licensed Tourist Chauffeur-Guide throughout the entire journey.',
      },
      {
        question: 'Can we customize the itinerary or hotel choices?',
        answer: 'Absolutely. Every itinerary is fully tailorable. You can swap hotels, add extra days in Ella or the beach, or adjust daily start times to suit your preference.',
      },
      {
        question: 'What is the dress code for religious sites like Kandy Temple?',
        answer: 'When visiting temples in Sri Lanka (Kandy Temple of Tooth, Dambulla Caves), shoulders and knees must be covered, and shoes/hats removed at entrance. Chilled shoe bags and guidance are provided by your chauffeur.',
      },
      {
        question: 'Are train tickets guaranteed?',
        answer: 'We pre-reserve First-Class Observation seats as soon as your booking is confirmed. In cases of railway schedule changes, your private vehicle is always on standby to ensure seamless transfer.',
      },
    ],
    reviews: [
      {
        id: 'rev-1',
        author: 'Eleanor & Marcus Vance',
        country: 'United Kingdom',
        date: 'August 2026',
        rating: 5,
        title: 'An absolute masterpiece of a tour!',
        comment: 'Our chauffeur Nalin was incredible. The train journey from Nanu Oya to Ella was breathtaking, and staying at Heritance Tea Factory was an experience we will cherish forever.',
      },
      {
        id: 'rev-2',
        author: 'Dr. Julian Weber',
        country: 'Germany',
        date: 'July 2026',
        rating: 5,
        title: ' Flawless execution & luxury comfort',
        comment: 'From the private KDH van with high-speed Wi-Fi and chilled drinks to the seamless hotel check-ins, Wayfarer delivered a 5-star experience every single day.',
      },
    ],
  },

  {
    id: 'ella-hill-country-scenic',
    aliasIds: ['tour-2'],
    title: 'The Royal Cultural Triangle Odyssey',
    subtitle: 'Climb Lion Rock at Dusk, Receive Blessings in Cave Temples & Cycle Ancient Ruins',
    category: 'cultural',
    categoryLabel: 'Ancient Civilizations',
    badge: 'Popular',
    durationDays: 5,
    priceUSD: 480,
    rating: 4.88,
    reviewsCount: 94,
    featured: true,
    image: sigiriyaImg,
    galleryImages: [sigiriyaImg, sigiriyaSquareImg, kandyImg, nineArchImg, vanImg],
    overview: `Delve deep into 2,500 years of royal Sri Lankan heritage. This 5-day cultural odyssey explores the sacred Golden Triangle: climb Sigiriya Lion Rock, cycle through the royal ruins of Polonnaruwa ancient kingdom, marvel at Dambulla cave murals, and experience traditional Kandyan rituals. Accompanied by your private expert chauffeur-guide.`,
    highlights: [
      'Sunset climb of Sigiriya Rock Fortress with panoramic jungle views',
      'Guided bicycle tour through royal ruins of Polonnaruwa ancient kingdom',
      'Explore 1st-century BCE Dambulla Golden Cave Temple',
      'Kandyan cultural dance performance & Tooth Temple ceremony',
      'Private luxury vehicle with dedicated chauffeur throughout',
    ],
    included: [
      'Private luxury air-conditioned vehicle & dedicated driver-guide',
      '4 Nights in top-rated 4-Star boutique hotels',
      'Daily breakfast & dinner included',
      'All site entry permits & bicycles in Polonnaruwa',
      'Expressway tolls, fuel, and bottled water',
    ],
    excluded: [
      'International flights & Sri Lanka Visa fees',
      'Personal expenses & chauffeur gratuity',
      'Lunches & unlisted alcoholic beverages',
    ],
    routeWaypoints: ['Colombo BIA', 'Dambulla', 'Sigiriya', 'Polonnaruwa', 'Kandy', 'Colombo BIA'],
    quickMetrics: {
      pace: 'Active & Cultural',
      groupType: 'Private Chauffeured',
      accommodations: '4★ Heritage Resorts',
      bestSeason: 'Year-Round',
      totalDistance: '~580 km',
      language: 'English Guide',
    },
    itinerary: [
      {
        day: 1,
        title: 'Airport Arrival & Transfer to Dambulla',
        description: 'Meet your chauffeur guide at CMB Airport. Drive to Dambulla and check into your nature resort. Evening visit to Dambulla Cave Temple.',
        driveInfo: '148 km · ~3.5 hrs',
        meals: ['Dinner'],
        accommodation: 'Amaya Lake Dambulla',
        image: sigiriyaImg,
      },
      {
        day: 2,
        title: 'Sigiriya Rock & Polonnaruwa Cycling',
        description: 'Morning climb up Sigiriya Lion Rock. Afternoon cycle through ancient palaces, stupas, and royal baths of Polonnaruwa.',
        driveInfo: '60 km round trip',
        meals: ['Breakfast', 'Dinner'],
        accommodation: 'Amaya Lake Dambulla',
        image: sigiriyaSquareImg,
      },
      {
        day: 3,
        title: 'Spice Gardens & Kandy Royal City',
        description: 'Drive to Kandy stopping at Matale spice gardens. Check in to Kandy hillside resort and visit the Sacred Temple of Tooth.',
        driveInfo: '90 km · ~2.5 hrs',
        meals: ['Breakfast', 'Dinner'],
        accommodation: 'Earl’s Regency Kandy',
        image: kandyImg,
      },
      {
        day: 4,
        title: 'Peradeniya Botanical Gardens & Tea Estate',
        description: 'Explore royal orchid collections at Peradeniya Gardens. Afternoon visit Giragama tea factory for tea tasting.',
        driveInfo: '30 km local tour',
        meals: ['Breakfast', 'Dinner'],
        accommodation: 'Earl’s Regency Kandy',
        image: teaImg,
      },
      {
        day: 5,
        title: 'Pinnawala Elephant Sanctuary & Airport Drop',
        description: 'Morning visit to Pinnawala Elephant Sanctuary during river bath time before transfer to CMB Airport.',
        driveInfo: '115 km · ~3.0 hrs',
        meals: ['Breakfast'],
        accommodation: 'Departure',
        image: vanImg,
      },
    ],
    hotels: [
      { name: 'Amaya Lake Dambulla', location: 'Dambulla', stars: 4, category: 'Lakeside Sanctuary', image: sigiriyaImg },
      { name: 'Earl’s Regency', location: 'Kandy', stars: 5, category: 'Hillside Royal Resort', image: kandyImg },
    ],
    faqs: [
      { question: 'Are bikes provided in Polonnaruwa?', answer: 'Yes, comfortable city bicycles with helmets are provided. Tuk-tuks or private van transport inside the site is available for those who prefer not to cycle.' },
    ],
    reviews: [
      { id: 'rev-3', author: 'Sophia Chen', country: 'Singapore', date: 'June 2026', rating: 5, title: 'Unforgettable cultural immersion', comment: 'Polonnaruwa on bicycles was the highlight of our trip! Highly recommend Wayfarer.' },
    ],
  },

  {
    id: 'southern-beach-whale-watching',
    aliasIds: ['tour-3'],
    title: 'Wild Yala Leopards & South Coast Breezes',
    subtitle: 'Open-Top 4x4 Leopard Safaris, Blue Whale Watching Yachting & Dutch Fort Ramparts',
    category: 'wildlife',
    categoryLabel: 'Wilderness & Ocean Sanctuary',
    badge: 'Wildlife & Coast',
    durationDays: 8,
    priceUSD: 790,
    rating: 4.92,
    reviewsCount: 110,
    featured: true,
    image: yalaImg,
    galleryImages: [yalaImg, yalaAltImg, mirissaImg, galleImg, vanImg],
    overview: `Experience the pinnacle of wild Sri Lanka and turquoise ocean luxury. Over 8 exhilarating days, track elusive Sri Lankan leopards and sloth bears in Yala National Park with veteran naturalists, set sail on a private catamaran off Mirissa to view Blue Whales, and unwind inside the 17th-century ramparts of Galle Fort.`,
    highlights: [
      'Two dedicated private 4x4 open-top safaris in Yala National Park',
      'VIP Catamaran Blue Whale & Dolphin watching cruise off Mirissa coast',
      'Stilt fishermen photo encounter along Koggala coastline',
      'Guided historical walking tour of UNESCO World Heritage Galle Dutch Fort',
      'Stay in luxury beach resorts and wildlife eco-lodges',
    ],
    included: [
      'Private air-conditioned vehicle with dedicated driver-guide',
      '7 Nights in 4-Star & 5-Star luxury beachfront & safari lodges',
      'All Yala National Park permits, 4x4 jeep hire & tracker fees',
      'Mirissa Blue Whale watching vessel tickets & breakfast on board',
      'Daily breakfast & 5 dinners',
    ],
    excluded: [
      'International airfare & ETA visa',
      'Tips for jeep naturalist trackers & driver',
    ],
    routeWaypoints: ['Colombo BIA', 'Udawalawe', 'Yala Safari', 'Mirissa Beach', 'Galle Fort', 'Bentota', 'Colombo BIA'],
    quickMetrics: {
      pace: 'Leisurely & Thrilling',
      groupType: 'Private Chauffeured',
      accommodations: '5★ Ocean & Safari Lodges',
      bestSeason: 'Nov – April',
      totalDistance: '~920 km',
      language: 'English Guide & Tracker',
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Scenic Transfer to Udawalawe Elephant Country',
        description: 'Pick up at CMB Airport. Scenic drive to Udawalawe. Evening visit Elephant Transit Home feeding session.',
        driveInfo: '175 km · ~4.0 hrs',
        meals: ['Dinner'],
        accommodation: 'Kalu’s Hideaway Udawalawe',
        image: yalaAltImg,
      },
      {
        day: 2,
        title: 'Udawalawe Morning Safari & Yala Lodge Arrival',
        description: 'Dawn 4x4 safari in Udawalawe National Park. Drive east to Yala and check into luxury jungle lodge.',
        driveInfo: '85 km · ~2.0 hrs',
        meals: ['Breakfast', 'Dinner'],
        accommodation: 'Cinnamon Wild Yala / Jetwing Yala',
        image: yalaImg,
      },
      {
        day: 3,
        title: 'Full Day Yala Leopard & Sloth Bear Safari',
        description: 'Dawn and afternoon game drives in Block 1 of Yala National Park, world famous for high leopard density.',
        driveInfo: 'Park safaris',
        meals: ['Breakfast', 'Lunch', 'Dinner'],
        accommodation: 'Cinnamon Wild Yala',
        image: yalaImg,
      },
      {
        day: 4,
        title: 'South Coast Arrival & Mirissa Beach',
        description: 'Drive along the palm-fringed southern coast to Mirissa. Sunset cocktails at Coconut Tree Hill.',
        driveInfo: '120 km · ~2.5 hrs',
        meals: ['Breakfast'],
        accommodation: 'Mandara Resort Mirissa / Weligama Bay Marriott',
        image: mirissaImg,
      },
      {
        day: 5,
        title: 'Blue Whale Watching Expedition',
        description: 'Early morning catamaran yacht voyage to spot Blue Whales, Sperm Whales, and spinner dolphins.',
        driveInfo: 'Catamaran cruise',
        meals: ['Breakfast'],
        accommodation: 'Mandara Resort Mirissa',
        image: mirissaImg,
      },
      {
        day: 6,
        title: 'Stilt Fishermen & Galle Dutch Fort',
        description: 'Witness traditional stilt fishermen in Koggala. Afternoon walking tour inside 16th-century Dutch Galle Fort.',
        driveInfo: '35 km coastal drive',
        meals: ['Breakfast', 'Dinner'],
        accommodation: 'Le Grand Galle',
        image: galleImg,
      },
      {
        day: 7,
        title: 'Bentota Golden Beaches & River Safari',
        description: 'Transfer to Bentota. Enjoy a mangrove boat safari along Madu River and visit Kosgoda Turtle Hatchery.',
        driveInfo: '60 km · ~1.2 hrs',
        meals: ['Breakfast', 'Dinner'],
        accommodation: 'Taj Bentota Resort & Spa',
        image: mirissaImg,
      },
      {
        day: 8,
        title: 'Southern Expressway Airport Transfer',
        description: 'Leisurely morning on the beach before Southern Expressway drive to CMB Airport for departure.',
        driveInfo: '110 km · ~1.5 hrs',
        meals: ['Breakfast'],
        accommodation: 'Departure',
        image: vanImg,
      },
    ],
    hotels: [
      { name: 'Cinnamon Wild Yala', location: 'Yala National Park', stars: 5, category: 'Wilderness Lodge', image: yalaImg },
      { name: 'Weligama Bay Marriott', location: 'Weligama / Mirissa', stars: 5, category: 'Luxury Oceanfront Resort', image: mirissaImg },
      { name: 'Le Grand Galle', location: 'Galle Fort', stars: 5, category: 'Fortress View Boutique Hotel', image: galleImg },
    ],
    faqs: [
      { question: 'Is whale watching seasonal?', answer: 'Yes, peak Blue Whale season off Mirissa runs from November through April when ocean waters are calm and clear.' },
    ],
    reviews: [
      { id: 'rev-4', author: 'Liam & Sarah Jenkins', country: 'Australia', date: 'May 2026', rating: 5, title: 'We saw three leopards!', comment: 'Our 4x4 safari guide in Yala was unbelievable. We spotted a mother leopard and two cubs! The vehicle transfer between stops was so smooth.' },
    ],
  },

  {
    id: 'yala-wildlife-safari-expedition',
    aliasIds: ['tour-4'],
    title: '4-Day Wildlife & Leopard Safari Express',
    subtitle: 'Thrill of the Jungle, Elephant Herds & Leopard Spotting in Yala & Udawalawe',
    category: 'wildlife',
    categoryLabel: 'Wilderness Safari',
    badge: 'Express',
    durationDays: 4,
    priceUSD: 540,
    rating: 4.91,
    reviewsCount: 86,
    featured: false,
    image: yalaAltImg,
    galleryImages: [yalaAltImg, yalaImg, vanImg],
    overview: `Designed for nature enthusiasts with limited time. Fast-track your adventure to Sri Lanka’s premier wildlife sanctuaries. Experience 4x4 safaris in Udawalawe and Yala, encountering wild Asian elephants, leopards, crocodiles, and exotic birdlife with expert trackers.`,
    highlights: [
      'Two dedicated 4x4 game drives in Yala National Park',
      'Elephant Transit Home feeding in Udawalawe',
      'All park entrance permits and private safari jeeps included',
      'Private luxury road transfer to and from Colombo',
    ],
    included: [
      'Private vehicle & chauffeur for all inter-city transport',
      '3 Nights stay in safari lodges with daily breakfast & dinner',
      '2 Dedicated 4x4 safari jeeps with park rangers',
      'Park entry tickets and all taxes',
    ],
    excluded: ['International airfare', 'Gratuities'],
    routeWaypoints: ['Colombo BIA', 'Udawalawe', 'Yala Safari', 'Colombo BIA'],
    quickMetrics: {
      pace: 'Fast & Thrilling',
      groupType: 'Private Chauffeured',
      accommodations: '4★ Safari Lodges',
      bestSeason: 'Year-Round',
      totalDistance: '~620 km',
      language: 'English Guide & Tracker',
    },
    itinerary: [
      { day: 1, title: 'Transfer to Udawalawe', description: 'Drive south towards Udawalawe Elephant Sanctuary. Evening feeding session.', driveInfo: '175 km · ~4 hrs', meals: ['Dinner'], accommodation: 'Kalu’s Hideaway', image: yalaAltImg },
      { day: 2, title: 'Udawalawe Safari & Yala Arrival', description: 'Morning safari witnessing wild elephant herds. Afternoon transfer to Yala lodge.', driveInfo: '85 km · ~2 hrs', meals: ['Breakfast', 'Dinner'], accommodation: 'Jetwing Yala', image: yalaImg },
      { day: 3, title: 'Full Day Yala Leopard Safari', description: 'Dawn and dusk game drives focusing on leopards and sloth bears.', driveInfo: 'Park safaris', meals: ['Breakfast', 'Lunch', 'Dinner'], accommodation: 'Jetwing Yala', image: yalaImg },
      { day: 4, title: 'Southern Expressway Return', description: 'Smooth private transfer back to Colombo BIA Airport.', driveInfo: '260 km · ~3.5 hrs', meals: ['Breakfast'], accommodation: 'Departure', image: vanImg },
    ],
    hotels: [
      { name: 'Jetwing Yala', location: 'Yala', stars: 5, category: 'Jungle & Coast Lodge', image: yalaImg },
    ],
    faqs: [
      { question: 'What is the best time for leopard spotting in Yala?', answer: 'Early morning (6:00 AM) and late afternoon (3:30 PM) offer the highest chances when leopards move to hunt or rest on rocks.' },
    ],
    reviews: [
      { id: 'rev-5', author: 'David K.', country: 'United Kingdom', date: 'April 2026', rating: 5, title: 'Short, sweet, and incredible!', comment: 'Wayfarer handled everything smoothly. Saw wild elephants up close!' },
    ],
  },
]

export const getTourById = (id: string): TourPackage | undefined => {
  if (!id) return undefined
  const cleanedId = id.trim().toLowerCase()
  return TOURS_DATA.find(
    (t) => t.id.toLowerCase() === cleanedId || (t.aliasIds && t.aliasIds.some((alias) => alias.toLowerCase() === cleanedId))
  )
}

