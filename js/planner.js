/**
   Travel Satthii for India - Itinerary Generator & Cost Allocation
   Handles budget splitting, daily itinerary compilation, and budget validation.
 */

const ITINERARY_TEMPLATES = {
  bangalore: [
    {
      morning: "South Indian Breakfast at Vidyarthi Bhavan or CTR (Malleswaram) - Try masala dosa and filter coffee (₹70). Visit the majestic Cubbon Park for a peaceful walk (Free).",
      afternoon: "Walk to the Visvesvaraya Museum (₹80) or explore the historic Bangalore Palace from outside. Enjoy a lunch meal at a local Darshini standing restaurant (₹90).",
      evening: "Take the Metro to MG Road / Church Street. Stroll through Blossom Book House, grab a local snack or tea (₹50).",
      night: "Hangout at your hostel lounge (meet fellow budget travelers) or try local street food at VV Puram Food Street (₹120)."
    },
    {
      morning: "Take an early morning BMTC bus to Lalbagh Botanical Garden (₹25 entry). Enjoy a serene walk around the glass house and lake. Breakfast at MTR (Mavalli Tiffin Room) nearby (₹120).",
      afternoon: "Visit the Tipu Sultan Summer Palace (₹25 entry). Have a traditional Karnataka thali lunch at a local mess (₹90).",
      evening: "Explore the bustling street markets of Commercial Street or SP Road for cheap shopping and snacks.",
      night: "Relax at Halasuru (Ulsoor) Lake during sunset (Free). Grab dinner at a local roll shop or small café (₹100)."
    },
    {
      morning: "Take the metro to Majestic, board a bus towards Bannerghatta (₹40). Visit the safari park (₹150 for walking zoo).",
      afternoon: "Lunch at a nearby local canteen (₹80). Travel back towards Indiranagar via local metro.",
      evening: "Explore the vibrant lanes of Indiranagar. Have filter coffee at IDC Kitchen (₹20) and walk around.",
      night: "Grab dinner at Empire Restaurant - try their famous ghee rice and half kebab (₹180)."
    }
  ],
  delhi: [
    {
      morning: "Arrive in Old Delhi. Breakfast at Paranthe Wali Gali or iconic Jalebi Wala (₹80). Explore the breathtaking architecture of Jama Masjid (Free, avoid camera fee if possible).",
      afternoon: "Walk through Red Fort from outside (or spend ₹50 for entry). Take the Metro to Chandni Chowk and have a grand Mughlai or Chole Bhature lunch at a local gem (₹100).",
      evening: "Take Yellow Line Metro to Rajiv Chowk. Walk around the historic Connaught Place corridors and enjoy cheap shopping at Janpath Market.",
      night: "Visit India Gate all lit up at night (Free). Grab local street food like golgappas, momos, and ice cream (₹70) nearby."
    },
    {
      morning: "Breakfast at a local South Indian joint in Karol Bagh or Paharganj (₹60). Take Metro to Qutub Minar (₹40 ticket). Explore the towering 12th-century minaret.",
      afternoon: "Visit the nearby free archaeological park. Take Metro to Hauz Khas Village. Have a budget lunch (₹120) and walk inside the free lake ruins.",
      evening: "Visit the beautifully quiet Lodhi Gardens. Marvel at Sayyid and Lodi dynasty tombs (Free). Check out the nearby Lodhi Art District's giant street murals.",
      night: "Dinner at Andhra Pradesh Bhawan canteen near Ashoka Road - unlimited delicious thali (₹150)."
    },
    {
      morning: "Take Metro to Hazrat Nizamuddin. Visit the serene Humayun's Tomb (₹40 entry). Walk through Nizamuddin Basti and eat local Mughlai kebab breakfast (₹80).",
      afternoon: "Visit the National Crafts Museum (₹20 entry) near Pragati Maidan. Beautiful open-air rural exhibits. Lunch at their heritage café (₹150).",
      evening: "Walk around Khan Market (window shopping) or chill at the quiet Agrasen ki Baoli stepwell (Free).",
      night: "Attend the magical Sufi Qawwali session at Nizamuddin Dargah (Free/Donation). Grab delicious local Biryani for dinner (₹90)."
    }
  ],
  mumbai: [
    {
      morning: "Start at the iconic Gateway of India (Free). Grab a quick Bun Maska & Chai breakfast at Leopold Cafe or cheaper Yazdani Bakery (₹60). Walk around historic Colaba lanes.",
      afternoon: "Take a walking tour of the Gothic Victorian buildings: Chhatrapati Shivaji Maharaj Terminus (CSMT), High Court, and Flora Fountain. Lunch at Pancham Puriwala near CSMT (₹80).",
      evening: "Take a local train (non-peak!) from CSMT to Marine Drive. Sit by the tetrapods and enjoy the sea breeze during sunset (Free). Try Mumbai's famous Bhel Puri (₹40).",
      night: "Walk down to Girgaon Chowpatty beach. Have pav bhaji at street stalls (₹90) and take a local bus back to your hostel."
    },
    {
      morning: "Take the local train to Borivali. Walk or take a shared auto to Sanjay Gandhi National Park. Hire a cycle (₹80/day) and cycle to Kanheri Buddhist Caves (₹25 entry).",
      afternoon: "Enjoy a picnic lunch inside the park (₹80). Return by train to Bandra.",
      evening: "Explore Bandra West. Walk around Bandstand, see Shah Rukh Khan's mansion (Mannat) from outside, and enjoy the sunset by Bandra Fort ruins (Free).",
      night: "Shop cheap on Linking Road. Eat delicious street-side chicken rolls or veg frankies (₹90) for dinner."
    },
    {
      morning: "Take a morning walk at Dadar Flower Market - a vibrant explosion of colors (Free). Breakfast at Aswad or Prakash for authentic Maharashtrian Sabudana Wada / Pej (₹70).",
      afternoon: "Take local train to Mahalaxmi. View the massive open-air laundry 'Dhobi Ghat' from the bridge. Walk to Haji Ali Dargah situated in the middle of the sea (Free).",
      evening: "Take a bus to Chowpatty beach or Juhu Beach. Walk on the sand, watch local performers, and eat hot vada pav.",
      night: "Indulge in fresh fruit cream or budget Mughlai dinner at BadeMiya or local joint near Colaba (₹180)."
    }
  ],
  goa: [
    {
      morning: "Rent a scooter (₹300/day divided by two = ₹150) and fill fuel (₹100). Ride to Old Goa to marvel at the massive Basilica of Bom Jesus and Se Cathedral (Free entry).",
      afternoon: "Enjoy a cheap Goan fish thali lunch at a local bar & restaurant like Ritz Classic or a roadside local eatery (₹150).",
      evening: "Ride up to Chapora Fort (famous from Dil Chahta Hai). Walk the ramparts during sunset with views of Vagator Beach (Free).",
      night: "Head to Anjuna Beach. Hang out at a beachside hostel bar or local shacks. Grab cheap dinner and drinks (₹200)."
    },
    {
      morning: "Ride north to Arambol Beach. Breakfast at a local beach bakery (₹80). Walk to the Arambol Sweet Water Lake and enjoy a fresh-water bath.",
      afternoon: "Take a mud bath at the lake side, wash off in the sea. Lunch at a local beach cafe (₹150).",
      evening: "Walk around Arambol's bohemian street market. Catch the sunset drum circle on the beach (Free - magical atmosphere).",
      night: "Have dinner at a local Goan-Portuguese restaurant slightly off-beach - try Goan fish curry rice (₹150)."
    },
    {
      morning: "Ride south to Panaji. Walk through the colorful, historic Portuguese quarter of Fontainhas. Take photos of bright yellow and blue colonial houses (Free).",
      afternoon: "Have lunch at Mum's Kitchen or a cheaper local tavern (₹180). Explore the Miramar Beach walk.",
      evening: "Take a sunset cruise on the Mandovi River (budget option runs for ₹300, or skip and watch from the riverfront park for free).",
      night: "Dinner at a local street cart in Panaji serving cheap and delicious Goan street food like Chorizo Pav or Veg Cutlet (₹80)."
    }
  ],
  jaipur: [
    {
      morning: "Purchase the 2-day Composite Ticket (₹300) which covers all top monuments. Walk through the iconic Hawa Mahal (Wind Palace) early morning. Breakfast at a nearby tea stall (₹40).",
      afternoon: "Take a local bus (₹20) to Amber Fort. Marvel at the stunning mirror palaces. Have lunch at a local Rajasthani dhaba outside the fort (₹100).",
      evening: "Visit the nearby Panna Meena Kund geometric stepwell (Free). Head back to the Pink City walls and view the Jal Mahal (Water Palace) from the lake shore during sunset.",
      night: "Explore the bustling markets of Johari Bazar and Bapu Bazar. Dinner at a budget dhaba - try Dal Baati Churma (₹120)."
    },
    {
      morning: "Visit the Albert Hall Museum (covered in composite ticket). Marvel at ancient relics and an Egyptian mummy! Breakfast nearby - try Pyaaz Kachori (₹35).",
      afternoon: "Visit the Jantar Mantar observatory and the City Palace from outside. Enjoy a traditional lassi at Lassiwala on MI Road (₹50 - very filling!).",
      evening: "Take an e-rickshaw to Nahargarh Fort hills. Watch a panoramic sunset over the entire pink city (Fort entry covered in composite ticket).",
      night: "Grab dinner at a local heritage-style budget cafe or street stall (₹120) and walk through illuminated street gates."
    }
  ],
  varanasi: [
    {
      morning: "Wake up at 5:00 AM for the spectacular sunrise boat ride on the Ganges (negotiate down to ₹150 for a shared rowboat). Walk through the Dashashwamedh Ghat.",
      afternoon: "Lose yourself in the ancient maze-like alleys of Varanasi. Have a legendary breakfast of Kachori Sabzi & Jalebi at Ram Bhandar (₹50). Visit Kashi Vishwanath Temple.",
      evening: "Sit on the steps of Assi Ghat. Watch the magnificent Ganga Aarti ceremony from the ghat steps (Free, majestic chanting and oil lamps).",
      night: "Have a delicious thick Lassi topped with malai and rabri in a clay pot (Kullad) at Blue Lassi (₹80). Dinner at a local vegetarian thali joint (₹80)."
    },
    {
      morning: "Take a shared auto (₹15) to Sarnath (10km away) - where Lord Buddha gave his first sermon. Explore the ancient Dhamek Stupa and museum (₹25 entry).",
      afternoon: "Lunch at a budget Buddhist cafe in Sarnath (₹90). Head back to Varanasi via shared auto.",
      evening: "Visit the Banaras Hindu University (BHU) campus. Extremely peaceful, visit the massive New Vishwanath Temple. Try cold cold coffee at the campus kiosks (₹30).",
      night: "Explore Manikarnika Ghat from a respectful distance (the eternal cremation ghat - deep cultural insight). Dinner at a local rooftop cafe overlooking the river (₹150)."
    }
  ]
};

class BudgetTripPlanner {
  /**
   * Plans a trip based on budget, duration, and city.
   * @param {string} cityKey 
   * @param {number} totalBudget 
   * @param {number} days 
   * @param {string} style 
   */
  static plan(cityKey, totalBudget, days, style = "solo") {
    const city = TRAVEL_DATA.cities[cityKey];
    if (!city) {
      return { error: "Destination not supported yet!" };
    }

    // Calibrate minimum realistic cost per day
    const minStay = city.avgHostelCost;
    const minFood = city.avgStreetFoodMeal * 3;
    const minTrans = city.avgLocalTransport;
    const minActivities = 50; // average entry fees / misc
    const absoluteMinDailyCost = minStay + minFood + minTrans + minActivities;
    const totalMinRequired = absoluteMinDailyCost * days;

    let warnings = [];
    let survivalHacks = [];
    let isExtremeBudget = false;

    // Check if budget is mathematically feasible
    if (totalBudget < totalMinRequired) {
      isExtremeBudget = true;
      const deficit = totalMinRequired - totalBudget;
      warnings.push(`⚠️ WARNING: Your budget is highly challenging! A comfortable budget trip for ${days} days in ${city.name} requires at least ₹${Math.round(totalMinRequired)}. You are short by ₹${Math.round(deficit)}.`);
      
      // Add extreme pocket-saving hacks
      survivalHacks = [
        "Stay at religious ashrams, Gurudwaras (Dharamshalas), or look for couchsurfing options (reduces stay cost to ₹0-₹200).",
        "Eat free community meals (Langar) at Gurudwaras or temples like ISKCON (reduces food cost to ₹0).",
        "Walk everywhere or travel exclusively via public ordinary buses (avoid autos completely).",
        "Stick strictly to free locations (lakes, gardens, public ghats, temple entries) and skip paid monuments."
      ];
    }

    // Allocate budget proportionally
    let stayCostPerDay, foodCostPerDay, transCostPerDay, miscCostPerDay;

    if (isExtremeBudget) {
      // Survival distribution (extreme budget compression)
      stayCostPerDay = Math.min(city.avgHostelCost * 0.7, totalBudget * 0.4 / days);
      foodCostPerDay = Math.min(city.avgStreetFoodMeal * 2.2, totalBudget * 0.35 / days);
      transCostPerDay = Math.min(city.avgLocalTransport * 0.8, totalBudget * 0.15 / days);
      miscCostPerDay = totalBudget * 0.1 / days;
    } else {
      // Normal budget distribution
      const surplusFactor = totalBudget / totalMinRequired;
      stayCostPerDay = city.avgHostelCost * Math.min(1.5, surplusFactor);
      foodCostPerDay = (city.avgStreetFoodMeal * 3) * Math.min(1.3, surplusFactor);
      transCostPerDay = city.avgLocalTransport * Math.min(1.2, surplusFactor);
      
      const totalAllocatedSoFar = (stayCostPerDay + foodCostPerDay + transCostPerDay) * days;
      const leftOver = totalBudget - totalAllocatedSoFar;
      miscCostPerDay = leftOver > 0 ? (leftOver / days) : 40;
    }

    // Cap and clean values
    const allocatedStay = Math.round(stayCostPerDay * days);
    const allocatedFood = Math.round(foodCostPerDay * days);
    const allocatedTrans = Math.round(transCostPerDay * days);
    const allocatedMisc = Math.round(miscCostPerDay * days);
    const totalAllocated = allocatedStay + allocatedFood + allocatedTrans + allocatedMisc;
    const balance = totalBudget - totalAllocated;

    // Generate day by day itinerary
    const itinerary = [];
    const templates = ITINERARY_TEMPLATES[cityKey] || ITINERARY_TEMPLATES["bangalore"]; // fallback

    for (let d = 1; d <= days; d++) {
      // Loop through templates sequentially (reuse if days exceed templates)
      const templateIdx = (d - 1) % templates.length;
      const baseDay = templates[templateIdx];

      itinerary.push({
        dayNum: d,
        morning: baseDay.morning,
        afternoon: baseDay.afternoon,
        evening: baseDay.evening,
        night: baseDay.night
      });
    }

    return {
      cityName: city.name,
      state: city.state,
      tagline: city.tagline,
      totalBudget,
      durationDays: days,
      travelStyle: style,
      isExtremeBudget,
      warnings,
      survivalHacks,
      budgetBreakdown: {
        stay: allocatedStay,
        food: allocatedFood,
        transport: allocatedTrans,
        activities: allocatedMisc,
        total: totalAllocated,
        balance: Math.max(0, balance)
      },
      itinerary,
      cityTips: city.tips
    };
  }
}
