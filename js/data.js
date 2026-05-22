/**
   Travel Satthii for India - Offline Data Layer
   Contains detailed mock database for Indian destinations, offbeat budget gems, common scams, and multilingual phrases.
 */

const TRAVEL_DATA = {
  cities: {
    "bangalore": {
      name: "Bangalore (Bengaluru)",
      state: "Karnataka",
      avgHostelCost: 550, // per night
      avgStreetFoodMeal: 80, // per meal
      avgLocalTransport: 90, // daily BMTC bus / Metro
      tagline: "The Garden City & Tech Capital",
      tips: [
        "Use the Namma Metro for north-south / east-west travel to beat road traffic.",
        "Get a BMTC Bus Day Pass for just ₹70 to ride unlimited non-AC buses.",
        "Eat at local 'Darshinis' (standing hotels) like Vidyarthi Bhavan, CTR, or IDC Kitchen for iconic and cheap food."
      ]
    },
    "delhi": {
      name: "Delhi (NCR)",
      state: "Delhi",
      avgHostelCost: 450,
      avgStreetFoodMeal: 70,
      avgLocalTransport: 80, // Metro card
      tagline: "The Historic Heart of India",
      tips: [
        "Buy a tourist Metro Smart Card (1-day or 3-day unlimited pass) for hassle-free travel.",
        "Savor street food at Old Delhi (Chandni Chowk), but stick to crowded stalls with boiling-hot preparation.",
        "Most monuments offer huge discounts when buying tickets online via ASI portal."
      ]
    },
    "mumbai": {
      name: "Mumbai",
      state: "Maharashtra",
      avgHostelCost: 650,
      avgStreetFoodMeal: 90,
      avgLocalTransport: 70, // Local trains & Red buses
      tagline: "The City of Dreams & Arabian Sea",
      tips: [
        "Travel on local trains during non-peak hours (11 AM to 4 PM) to avoid extreme crowds.",
        "Shared black-and-yellow (Kaali-Peeli) autos in suburbs run on exact shared routes for nominal costs (₹15-30).",
        "Grab Vada Pav (₹15-20) and cutting chai (₹10) for a filling and pocket-friendly street breakfast."
      ]
    },
    "goa": {
      name: "Goa (North & South)",
      state: "Goa",
      avgHostelCost: 500,
      avgStreetFoodMeal: 120,
      avgLocalTransport: 250, // Renting a scooter is cheapest
      tagline: "Beaches, Sunsets, & Portuguese Heritage",
      tips: [
        "Avoid high taxi union fares; rent a scooter (₹250-400/day depending on season) or use Goa Kadamba buses.",
        "Stay in hostels in Anjuna or Arambol for cheap dorms and meeting travel partners.",
        "Eat at local beach shacks slightly off the main road; they cost nearly half the price."
      ]
    },
    "jaipur": {
      name: "Jaipur",
      state: "Rajasthan",
      avgHostelCost: 400,
      avgStreetFoodMeal: 60,
      avgLocalTransport: 80, // E-rickshaws & Local buses
      tagline: "The Regal Pink City",
      tips: [
        "Buy a Composite Ticket (covers Hawa Mahal, Amber Fort, Albert Hall, etc.) for ₹300, valid for 2 days.",
        "Negotiate hard with e-rickshaws; always establish the price before boarding.",
        "Indulge in cheap, royal-sized Pyaaz Kachoris (₹25-45) at Rawat Mishtan Bhandar."
      ]
    },
    "varanasi": {
      name: "Varanasi (Kashi)",
      state: "Uttar Pradesh",
      avgHostelCost: 350,
      avgStreetFoodMeal: 50,
      avgLocalTransport: 60, // Shared e-rickshaws & walking
      tagline: "The Spiritual Epicenter",
      tips: [
        "The best way to explore Varanasi's historic ghats and narrow alleys is strictly on foot.",
        "Share an e-rickshaw for ₹10-20 per seat instead of booking the entire vehicle.",
        "Try Varanasi's signature Tamatar Chaat and thick Lassi in clay cups (Kullad) for under ₹50."
      ]
    }
  },

  gems: [
    {
      id: "blr-turahalli",
      city: "bangalore",
      name: "Turahalli Forest",
      category: "Nature & Trekking",
      cost: "Free",
      howToGet: "Take Metro to Silk Institute Station, then a shared auto (3km) to the forest entrance.",
      description: "Bangalore's last surviving reserve forest. Perfect for an early morning climb up rocky hills for a beautiful sunrise view without tourist crowds.",
      safetyRating: "Medium (Avoid going alone after sunset)"
    },
    {
      id: "blr-hal-museum",
      city: "bangalore",
      name: "HAL Aerospace Museum",
      category: "History & Tech",
      cost: "₹50",
      howToGet: "BMTC Bus Route 333 from Majestic directly drops outside the museum gate.",
      description: "An incredible display of historic Indian fighter jets, helicopters, and aviation history. Massively underrated compared to commercial attractions.",
      safetyRating: "High"
    },
    {
      id: "del-sanjay-van",
      city: "delhi",
      name: "Sanjay Van Watchtowers",
      category: "Nature & Ruins",
      cost: "Free",
      howToGet: "Take Metro to Qutub Minar station, then walk or take an e-rickshaw to Lal Kot gates.",
      description: "A massive, dense forest spanning 780 acres, littered with 12th-century stone fortification ruins. Climbing the secret watchtower yields sweeping views of the Qutub Minar rising from the trees.",
      safetyRating: "Medium (Go in groups, wild monkeys present)"
    },
    {
      id: "del-kalan-masjid",
      city: "delhi",
      name: "Kalan Masjid (Nizamuddin)",
      category: "Architecture & Heritage",
      cost: "Free",
      howToGet: "Violet Line Metro to Jangpura, then walk through the vibrant Nizamuddin Basti.",
      description: "A unique, fortress-like dark stone mosque built in 1387 during the Tughlaq dynasty. A stark, dramatic break from typical Mughal designs.",
      safetyRating: "High"
    },
    {
      id: "mum-sewri-mudflats",
      city: "mumbai",
      name: "Sewri Mudflats (Flamingo Spotting)",
      category: "Wildlife & Offbeat",
      cost: "Free",
      howToGet: "Harbour Line local train to Sewri Station, then a 15-minute walk to the jetty.",
      description: "During winters (November to May), thousands of migratory pink flamingos gather on these industrial mudflats. A majestic sight of wild pink set against old docks.",
      safetyRating: "High"
    },
    {
      id: "mum-kanheri-caves",
      city: "mumbai",
      name: "Kanheri Caves (Sanjay Gandhi National Park)",
      category: "Ancient Ruins",
      cost: "₹25 (ASI entry)",
      howToGet: "Take Western Line train to Borivali, enter SGNP, and take the park's shuttle bus (₹50) to the caves.",
      description: "109 rock-cut Buddhist temples dating from the 1st century BC to 10th century AD, carved deep inside a dense forest reserve.",
      safetyRating: "High"
    },
    {
      id: "goa-arambol-lake",
      city: "goa",
      name: "Arambol Sweet Water Lake",
      category: "Nature & Relaxation",
      cost: "Free",
      howToGet: "Walk north along Arambol Beach past the rocky cliffs (approx. 15 minutes).",
      description: "A green, fresh-water lagoon nestled right between dense jungle and the salty sea. You can jump in for a freshwater swim and sit in clay mud baths.",
      safetyRating: "High"
    },
    {
      id: "goa-cabo-rama",
      city: "goa",
      name: "Cabo de Rama Cliff",
      category: "Forts & Sunsets",
      cost: "Free",
      howToGet: "Best reached on a rented scooter via South Goa coastal highway.",
      description: "An ancient fort claimed by Hindu, Muslim, and Portuguese rulers. The cliff face outside the fort wall offers the most dramatic, panoramic sunset views of the Arabian Sea.",
      safetyRating: "High"
    },
    {
      id: "jpr-panna-meena",
      city: "jaipur",
      name: "Panna Meena ka Kund stepwell",
      category: "Heritage & Photo Spot",
      cost: "Free",
      howToGet: "Take a shared auto to Amber Fort, then walk 1km north to the stepwell area.",
      description: "An incredibly symmetrical, 16th-century geometric stepwell. Far less crowded than Amer Fort and outstandingly beautiful for architectural photography.",
      safetyRating: "High"
    },
    {
      id: "vns-ramnagar-fort",
      city: "varanasi",
      name: "Ramnagar Fort (Across Ganges)",
      category: "History & Museum",
      cost: "₹50",
      howToGet: "Take a shared auto from Lanka/BHU to Ramnagar Bridge, then walk across.",
      description: "A crumbling sandstone fortress on the eastern bank of the Ganges. Houses an eccentric museum with vintage royal vintage cars, gold-plated palanquins, and ancient weaponry.",
      safetyRating: "High"
    }
  ],

  scams: [
    {
      city: "delhi",
      title: "The Fake Tourist Information Office",
      threatLevel: "High",
      commonScenario: "You ask an auto-driver to go to Connaught Place or a hotel. They tell you 'roads are blocked due to protests/VIP movement/festivals' and drive you to a nearby fake 'Govt Approved' tourist office where they aggressively pressure you to book overpriced ₹20,000 holiday packages.",
      rescueTip: "Never trust an auto-driver who claims roads are blocked or your hotel is closed. Use Google Maps, refuse to enter any office, and insist on going exactly where you requested. If they resist, get out immediately and pay nothing."
    },
    {
      city: "delhi",
      title: "The Prepaid Taxi Fake Driver Swindle",
      threatLevel: "High",
      commonScenario: "You arrive late at New Delhi Railway Station/Airport and walk to a prepaid taxi/auto. Outside, someone intercepting you pretends to look at your slip and says 'this service is cancelled tonight, take mine instead' or drives you and halfway claims 'the hotel area is sealed by police, let me take you to a Govt office'.",
      rescueTip: "Keep your prepaid voucher slip firmly in your hand. Do not give it to anyone on the street except the driver inside the official vehicle. If someone tells you the booking is cancelled, ignore them and walk straight to the official prepaid booth."
    },
    {
      city: "bangalore",
      title: "Auto Meter Refusal & 'One-and-Half' Fare",
      threatLevel: "Medium",
      commonScenario: "You hail an auto-rickshaw on the street. The driver immediately refuses to go by the meter, asking for flat rates up to 3x the actual cost, or demands 'One-and-Half' (50% extra) claiming it's raining, peak hour, or there is no return traffic.",
      rescueTip: "Use apps like Namma Yatri, Ola, or Uber Auto to check the correct regulated price. Use these apps to book, or show the app price to a street driver to negotiate. If they demand massive fares, walk to a Metro station or hail another auto."
    },
    {
      city: "goa",
      title: "Scooter Rental Pre-existing Damage Scam",
      threatLevel: "High",
      commonScenario: "You rent a scooter for ₹300/day. When returning it, the rental operator points to a hidden scratch or crack beneath the bumper and claims you crashed it, demanding ₹5,000 to ₹10,000 in damages and refusing to return your ID card.",
      rescueTip: "Before starting the scooter or leaving the rental shop, take a 360-degree high-definition video of the vehicle, highlighting every single scratch, dent, and loose plastic. Never leave your original passport as security deposit (give a photocopy instead)."
    },
    {
      city: "goa",
      title: "Police Rental Helmet/License Shakedown",
      threatLevel: "Medium",
      commonScenario: "Traffic police target tourists riding rental bikes, pulling them over to find arbitrary reasons to fine them. They demand heavy bribes on the spot, alleging minor violations or questioning registration papers.",
      rescueTip: "Always wear a helmet (both rider and pillion!). Ensure you carry a physical/digital driving license. Ask for an official 'Challan' (receipt) if fined. Genuine police must provide a printed or digital government receipt; do not pay loose cash under the table."
    },
    {
      city: "jaipur",
      title: "The Gem/Jewelry Export Scam",
      threatLevel: "High",
      commonScenario: "A friendly local or auto driver strikes up a conversation. They show you semi-precious stones and claim you can buy them cheap, take them home, and resell them to a buyer in your home country for a 300% profit as a tax loophole.",
      rescueTip: "This is a classic trap. You will be sold synthetic glass or worthless stones for thousands of rupees, and the promised international buyers do not exist. Politely refuse any investment or export proposals."
    },
    {
      city: "varanasi",
      title: "The Overpriced Temple Puja & Fake Priest",
      threatLevel: "Medium",
      commonScenario: "At the ghats, an aggressive man claiming to be a priest or guide grabs your hand, applies a vermilion mark (tilak), recites a quick prayer, and demands ₹1,000-₹5,000 for 'blessings' or 'ancestor rituals', threatening bad karma if you don't pay.",
      rescueTip: "If someone approaches you at the ghats and starts throwing flowers or thread on you, politely but firmly say 'No' and walk away. A genuine puja is always agreed upon with a fixed price in advance inside an established temple."
    }
  ],

  phrasebook: {
    emergency: [
      {
        english: "Help me!",
        pronunciation: "Bachao! / Meri madad karo!",
        hindi: "बचाओ! / मेरी मदद करो!",
        kannada: "ನನಗೆ ಸಹಾಯ ಮಾಡಿ! (Nanage sahaaya maadi!)",
        tamil: "எனக்கு உதவி செய்யுங்கள்! (Enakku udhavi seyyungal!)",
        marathi: "मला मदत करा! (Mala madat kara!)",
        bengali: "আমাকে সাহায্য করুন! (Amake sahajjo korun!)"
      },
      {
        english: "Call the police.",
        pronunciation: "Police ko bulao.",
        hindi: "पुलिस को बुलाओ।",
        kannada: "ಪೊಲೀಸ್ ಕರೆಯಿರಿ. (Police kareyiri.)",
        tamil: "போலீஸை கூப்பிடுங்கள். (Police-ai kooppidungal.)",
        marathi: "पोलिसांना बोलवा. (Polisanna bolva.)",
        bengali: "পুলিশ ডাকুন। (Police dakun.)"
      },
      {
        english: "Go away!",
        pronunciation: "Bhaago yahan se! / Chale jao!",
        hindi: "भागो यहाँ से! / चले जाओ!",
        kannada: "ಹೊರಟು ಹೋಗಿ! (Horatu hogi!)",
        tamil: "போங்க அங்கிருந்து! (Ponga angirundhu!)",
        marathi: "इथून निघून जा! (Ithun nighun ja!)",
        bengali: "এখান থেকে যান! (Ekhan theke jan!)"
      }
    ],
    transport: [
      {
        english: "Will you go by the meter?",
        pronunciation: "Meter se chaloge?",
        hindi: "मीटर से चलोगे?",
        kannada: "ಮೀಟರ್ ಹಾಕ್ತೀರಾ? (Meter haaktheera?)",
        tamil: "மீட்டர் போடுவீங்களா? (Meter poduveengala?)",
        marathi: "मीटरने चालणार का? (Meterne chalnar ka?)",
        bengali: "মিটারে যাবেন? (Mitare jaben?)"
      },
      {
        english: "How much to go to [Destination]?",
        pronunciation: "[Destination] jaane ka kitna loge?",
        hindi: "[जगह] जाने का कितना लोगे?",
        kannada: "[Destination] ಗೆ ಹೋಗಲು ಎಷ್ಟು? (..ge hogalu eshtu?)",
        tamil: "[Destination] போக எவ்வளவு ஆகும்? (..poga evvalavu aagum?)",
        marathi: "[Destination] ला जायचे किती पैसे? (..la jayche kiti paise?)",
        bengali: "[Destination] যেতে কত লাগবে? (..jete koto lagbe?)"
      },
      {
        english: "Stop here.",
        pronunciation: "Yahan roko.",
        hindi: "यहाँ रोको।",
        kannada: "ಇಲ್ಲಿ ನಿಲ್ಲಿಸಿ. (Illi nillisi.)",
        tamil: "இங்கே நிறுத்துங்கள். (Ingae niruthungal.)",
        marathi: "इथे थांबवा. (Ithe thambva.)",
        bengali: "এখানে থামুন। (Ekhane thamun.)"
      }
    ],
    bargaining: [
      {
        english: "This is too expensive.",
        pronunciation: "Yeh bahut mehanga hai.",
        hindi: "यह बहुत महँगा है।",
        kannada: "ಇದು ತುಂಬಾ ದುಬಾರಿ. (Idu thumba dubaari.)",
        tamil: "இது ரொம்ப விலை அதிகம். (Idu romba vilai adhigam.)",
        marathi: "हे खूप महाग आहे. (He khup mahag ahe.)",
        bengali: "এটা অনেক দামি। (Eta onek dami.)"
      },
      {
        english: "Give a final reasonable price.",
        pronunciation: "Sahi daam lagao.",
        hindi: "सही दाम लगाओ।",
        kannada: "ಕಡಿಮೆ ಮಾಡಿ ಕೊಡಿ. (Kadime maadi kodi.)",
        tamil: "சரியான விலை சொல்லுங்க. (Sariyana vilai sollunga.)",
        marathi: "योग्य भाव सांगा. (Yogya bhav sanga.)",
        bengali: "ঠিকঠাক দাম বলুন। (Thikthak dam bolun.)"
      },
      {
        english: "No, I don't want a guide.",
        pronunciation: "Nahi, mujhe guide nahi chahiye.",
        hindi: "नहीं, मुझे गाइड नहीं चाहिए।",
        kannada: "ಬೇಡ, ನನಗೆ ಗೈಡ್ ಬೇಡ. (Beda, nanage guide beda.)",
        tamil: "வேண்டாம், எனக்கு கைடு வேண்டாம். (Vendam, enakku guide vendam.)",
        marathi: "नाही, मला गाईड नको आहे. (Nahi, mala guide nako ahe.)",
        bengali: "না, আমার গাইডের প্রয়োজন নেই। (Na, amar guider proyojon nei.)"
      }
    ]
  }
};
