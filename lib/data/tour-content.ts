import type { ExclusionKey } from "./tour-labels";

/* Extra text for each tour page. The page title, meta description, heading,
   itinerary, price and inclusions are in lib/i18n/translations/<locale>/tourData.json.
   intro, bestTime and faqs are English only and are not shown on translated pages. */
export type TourContent = {
  /** City where the tour begins. */
  start: string;
  intro: string;
  bestTime: string;
  exclusions: ExclusionKey[];
  /** Slugs of the tours linked at the bottom of the page. */
  related: string[];
  faqs: { q: string; a: string }[];
};

export const TOUR_CONTENT: Record<string, TourContent> = {
  "south-goa-1-day-cultural-and-beach-tour-package": {
    start: "Goa",
    intro: "This South Goa cultural tour covers the UNESCO-listed churches of Old Goa, three temples and Panjim Market in one day. We collect you from your hotel at 8 AM and bring you back by about 5:30 PM. It suits travellers who want history first and beaches second.",
    bestTime: "November to February is the most comfortable time, with dry days and mild heat for walking between churches and temples. The tour is mostly indoors or by car, so it also works in the monsoon from June to September.",
    exclusions: [
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "south-goa-sunset-cruise",
      "north-goa-day-excursion",
      "south-goa-1-day-trip-package",
      "bijapur-heritage-tour"
    ],
    faqs: [
      {
        q: "What should I wear for the churches and temples?",
        a: "Cover your shoulders and knees. You also take off your shoes before entering the temples, so slip-on footwear is easiest."
      },
      {
        q: "Is lunch included in this South Goa tour?",
        a: "No. Breakfast is included, and you pay for lunch yourself. The guide can suggest a place on the route."
      },
      {
        q: "How is this different from your Palolem and dolphin tours?",
        a: "This tour is about heritage: Old Goa, temples and Panjim. The other South Goa day trips go south to Palolem for boat rides, dolphins and kayaking."
      },
      {
        q: "Are entrance fees extra?",
        a: "No. The entrance fees for the places in the itinerary are part of the price."
      }
    ]
  },
  "south-goa-sunset-cruise": {
    start: "Goa",
    intro: "Spend the day at Miramar Beach, Dona Paula, Old Goa and two well-known temples, then finish with a sunset cruise on the Mandovi River. The tour runs from 8 AM to 8 PM with hotel pickup. Breakfast, a guide and the cruise ticket are included.",
    bestTime: "October to March has the clearest evenings for the river cruise. During the monsoon the sunset is often hidden by cloud, and river cruises can be cancelled in bad weather.",
    exclusions: [
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "south-goa-1-day-cultural-and-beach-tour-package",
      "luxury-yacht-day-tour-goa",
      "north-goa-day-excursion",
      "dudhsagar-waterfall-excursion"
    ],
    faqs: [
      {
        q: "Is the sunset cruise ticket included?",
        a: "Yes. The Mandovi River cruise ticket is part of this tour."
      },
      {
        q: "What time does the day end?",
        a: "The cruise starts at about 6 PM. We drive you back at about 7:30 PM, and the tour ends around 8 PM."
      },
      {
        q: "Is the spice plantation part of the tour?",
        a: "The spice plantation stop is optional. Tell us when you book if you want to include it."
      },
      {
        q: "How much does this tour cost?",
        a: "The price depends on your group size and travel date. Call or message us on WhatsApp for a quote."
      }
    ]
  },
  "dudhsagar-waterfall-excursion": {
    start: "Goa",
    intro: "Our Dudhsagar Waterfall day trip takes you through Bhagwan Mahaveer Sanctuary by forest jeep, then to a working spice plantation for a guided walk and lunch. The group is small, with no more than six travellers. You leave at 7 AM and are back by about 6 PM.",
    bestTime: "October to December is the best time: the falls are still full after the rains and the jeep track is usually open. Jeep rides normally stop during the monsoon, from June to September. By April and May there is much less water.",
    exclusions: [
      "personal",
      "tips",
      "insurance",
      "drinks"
    ],
    related: [
      "netravali-wildlife-day-excursion",
      "dandeli-elephant-day-excursion",
      "south-goa-day-excursion",
      "1n-2d-shimoga-trip-package"
    ],
    faqs: [
      {
        q: "Can I swim at Dudhsagar Waterfall?",
        a: "Swimming in the pool below the falls depends on the water level and the forest department’s rules that day. Carry swimwear and a towel, and follow the guards’ instructions."
      },
      {
        q: "Is the jeep ride included?",
        a: "Yes. The forest jeep ride, sanctuary entry, toll tax and spice plantation tour are all in the price."
      },
      {
        q: "Is there a lot of walking?",
        a: "There is a short walk over uneven ground and rocks from the jeep stop to the falls. Wear shoes with good grip."
      },
      {
        q: "What if the falls are closed on my date?",
        a: "The forest department can close the track after heavy rain. If that happens, contact us and we will talk through another date or tour."
      }
    ]
  },
  "south-goa-1-day-trip-package": {
    start: "Goa",
    intro: "This South Goa day trip is for people who want to be on the water. A traditional Goan boat takes you from Palolem to see dolphins, Butterfly Beach, Monkey Island and Lovers’ Island. After that you kayak in the Cola Beach lagoon and visit Agonda and Cabo de Rama Fort.",
    bestTime: "November to March brings calm seas, which matters because half the day is by boat. Boats at Palolem usually stop running in the monsoon, from June to September.",
    exclusions: [
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "south-goa-day-excursion",
      "cabo-serai-2n-3d-luxury-getaway",
      "south-goa-1-day-cultural-and-beach-tour-package",
      "luxury-yacht-day-tour-goa"
    ],
    faqs: [
      {
        q: "Will I definitely see dolphins?",
        a: "Sightings are common in the morning but never guaranteed, because the dolphins are wild."
      },
      {
        q: "Do I need kayaking experience?",
        a: "No. The Cola Beach lagoon is calm and suits beginners. Ask for a life jacket before you start."
      },
      {
        q: "What time will I be back at my hotel?",
        a: "Pickup is at 8 AM and drop-off is at about 6:30 PM."
      },
      {
        q: "What should I bring?",
        a: "Bring swimwear, a towel, sunscreen, a hat and a waterproof cover for your phone."
      }
    ]
  },
  "south-goa-day-excursion": {
    start: "Goa",
    intro: "This longer South Goa beaches tour stays out until sunset. You start with breakfast at Palolem and a boat ride, kayak at Cola Beach, then continue to Galgibaga Turtle Beach and watch the sun go down at Talpona. The group has six travellers at most.",
    bestTime: "November to March is best for beaches and boat rides. Galgibaga is also a protected turtle nesting beach, and nesting usually takes place between November and March.",
    exclusions: [
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "south-goa-1-day-trip-package",
      "netravali-wildlife-day-excursion",
      "south-goa-1-day-cultural-and-beach-tour-package",
      "gokarna-murdeshwar-day-excursion"
    ],
    faqs: [
      {
        q: "How is this tour different from the dolphin and kayak day trip?",
        a: "Both visit Palolem, Butterfly Beach and Cola Beach. This one starts an hour later, adds Galgibaga and Talpona, and ends after sunset at about 8:30 PM."
      },
      {
        q: "Will I see turtles at Galgibaga?",
        a: "Probably not. Turtles nest at night and the nests are protected. You visit to see the quiet beach and learn about the conservation work."
      },
      {
        q: "Is lunch included?",
        a: "Breakfast is included. Lunch is at Agonda, and you pay for what you order."
      },
      {
        q: "How many people are in the group?",
        a: "No more than six, in a private air-conditioned Innova Crysta with a driver."
      }
    ]
  },
  "north-goa-day-excursion": {
    start: "Goa",
    intro: "See the best-known side of Goa in one day: Calangute, Baga, Anjuna and Vagator, plus the 17th-century Fort Aguada and two Portuguese-era churches. We pick you up at 8 AM and you are back by 5:30 PM. Breakfast and a guide are included.",
    bestTime: "November to February has dry weather and all the beach shacks are open. December is the busiest month, with slow traffic between beaches. Many shacks close from June to September.",
    exclusions: [
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "south-goa-1-day-cultural-and-beach-tour-package",
      "luxury-yacht-day-tour-goa",
      "south-goa-sunset-cruise",
      "goa-honeymoon-package"
    ],
    faqs: [
      {
        q: "Does this tour include the Anjuna flea market?",
        a: "Yes, the route stops at Anjuna. The well-known flea market runs on Wednesdays in season, so choose a Wednesday if it matters to you."
      },
      {
        q: "Can I swim during the tour?",
        a: "There is short free time at the beaches, but this is mainly a sightseeing day. Swim only where lifeguards allow it."
      },
      {
        q: "Do you pick up from hotels in South Goa?",
        a: "Tell us where your hotel is when you book, and we will confirm the pickup time."
      },
      {
        q: "Is Fort Aguada hard to walk around?",
        a: "No. The upper fort is mostly flat. There is little shade, so carry water and a hat."
      }
    ]
  },
  "luxury-yacht-day-tour-goa": {
    start: "Goa",
    intro: "This luxury yacht tour in Goa is an evening on the water: sunset, an infinity pool, a live DJ and a full dinner. Boarding is at 4 PM and the yacht returns at 10 PM. Hotel pickup and drop-off are included.",
    bestTime: "October to April has the calmest water and the best sunsets. New Year week sells out early. Sailings may not run in the monsoon because of rough weather.",
    exclusions: [
      "drinks",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "south-goa-sunset-cruise",
      "cabo-serai-2n-3d-luxury-getaway",
      "goa-honeymoon-package",
      "south-goa-1-day-trip-package"
    ],
    faqs: [
      {
        q: "What should I wear on the yacht?",
        a: "Smart casual clothes suit the evening. Bring swimwear for the pool and a light layer for after sunset."
      },
      {
        q: "What is served for dinner?",
        a: "A chef-prepared BBQ and sushi dinner with desserts, plus snacks and welcome drinks earlier. Tell us about food allergies before the day."
      },
      {
        q: "Is this good for a birthday or anniversary?",
        a: "Yes. Tell us in advance and we will ask what the yacht crew can arrange."
      },
      {
        q: "How long is the cruise?",
        a: "You are on board for six hours, from 4 PM to 10 PM."
      }
    ]
  },
  "gokarna-murdeshwar-day-excursion": {
    start: "Goa",
    intro: "Leave Goa at 6 AM and visit two temple towns on the Karnataka coast in one day. In Gokarna you see Mahabaleshwar Temple and Om Beach. In Murdeshwar you see the seaside temple and its giant Shiva statue.",
    bestTime: "October to March is best, with pleasant beaches and clear views at Murdeshwar. Maha Shivaratri, in February or March, is special in Gokarna but very crowded.",
    exclusions: [
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "south-goa-day-excursion",
      "dandeli-2-day-tour-from-goa",
      "1n-2d-shimoga-trip-package",
      "netravali-wildlife-day-excursion"
    ],
    faqs: [
      {
        q: "How long is the drive?",
        a: "It takes about three and a half hours from South Goa to Gokarna, and about an hour and a half more to Murdeshwar."
      },
      {
        q: "Is there a dress code at the temples?",
        a: "Yes. Dress modestly, with shoulders and knees covered. Some temples ask men to remove their shirts in the inner area."
      },
      {
        q: "Can non-Hindu visitors enter the temples?",
        a: "Some inner areas are open to Hindus only. Your driver will explain what you can visit at each temple."
      },
      {
        q: "How much does it cost for one person?",
        a: "The listed price is based on four people sharing. Solo travellers can ask us for the private-vehicle rate."
      }
    ]
  },
  "dandeli-elephant-day-excursion": {
    start: "Goa",
    intro: "This Dandeli day trip from Goa packs river rafting, kayaking, an elephant safari and a jeep safari into one long day. You leave at 6 AM and return at about 9 PM. Lunch, tolls and all listed activity fees are included.",
    bestTime: "October to May is best for forest safaris. Rafting depends on how much water is released into the Kali River, and it usually stops in the monsoon months.",
    exclusions: [
      "personal",
      "tips",
      "insurance",
      "drinks"
    ],
    related: [
      "dandeli-2-day-tour-from-goa",
      "netravali-wildlife-day-excursion",
      "dudhsagar-waterfall-excursion",
      "1n-2d-shimoga-trip-package"
    ],
    faqs: [
      {
        q: "Do I need to know how to swim to go rafting?",
        a: "Usually not, because everyone wears a life jacket and helmet. The operator sets the age and health limits on the day."
      },
      {
        q: "Is one day enough for Dandeli?",
        a: "It is enough for the main activities, but the day is long. If you want a slower pace and an early safari, choose our 2-day Dandeli tour."
      },
      {
        q: "Will we see wild animals?",
        a: "Deer, hornbills and monkeys are common. Bigger animals such as leopards and tigers are rarely seen."
      },
      {
        q: "What should I pack?",
        a: "A change of clothes, a towel, shoes that can get wet, and insect repellent."
      }
    ]
  },
  "netravali-wildlife-day-excursion": {
    start: "Goa",
    intro: "Netravali is the green, quiet side of Goa. This day trip includes the wildlife sanctuary, a trek to the waterfall, the Bubbling Lake and old Goan villages. An English-speaking guide, lunch and bottled water are included.",
    bestTime: "October to January is best: the waterfall still has water and the trails are dry. In the monsoon the forest is beautiful, but the paths are slippery and may be closed.",
    exclusions: [
      "personal",
      "tips",
      "insurance",
      "drinks"
    ],
    related: [
      "dudhsagar-waterfall-excursion",
      "dandeli-elephant-day-excursion",
      "south-goa-day-excursion",
      "goa-honeymoon-package"
    ],
    faqs: [
      {
        q: "How hard is the waterfall trek?",
        a: "It is a moderate forest walk with some uneven, rocky parts. People with average fitness manage it well."
      },
      {
        q: "What is the Bubbling Lake?",
        a: "It is a small temple tank at Netravali, called Budbudyanchi Tali, where bubbles rise from the bottom all the time."
      },
      {
        q: "Is the trip suitable for children?",
        a: "Yes, for children who can walk on forest paths. For very young children, ask us about a shorter route."
      },
      {
        q: "What should I wear?",
        a: "Light clothes that cover your legs, closed shoes with grip, and insect repellent."
      }
    ]
  },
  "mumbai-one-day-excursion": {
    start: "Goa",
    intro: "Fly to Mumbai in the morning, see the city with a guide, and return to Goa on an overnight train. The day covers the Gateway of India, the CST railway station, Dhobi Ghat, Dharavi and the Hanging Gardens. You also get a courtesy room to freshen up before the train.",
    bestTime: "November to February is the most comfortable time for a full day of walking in Mumbai. From June to September heavy rain can delay flights, trains and road traffic.",
    exclusions: [
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "ajanta-ellora-caves-tour-from-goa",
      "hyderabad-tour-package-from-goa",
      "south-goa-1-day-cultural-and-beach-tour-package",
      "aurangabad-day-excursions"
    ],
    faqs: [
      {
        q: "When do I get back to Goa?",
        a: "The train leaves Mumbai at about 11:05 PM and reaches Goa at about 9 AM the next day. Keep that morning free."
      },
      {
        q: "Which class is the return train?",
        a: "It is an overnight AC 3-tier sleeper. Bedding is normally provided on board."
      },
      {
        q: "Do I need my passport?",
        a: "Yes. Foreign travellers need a passport for the flight and the train. Indian travellers can use a government photo ID."
      },
      {
        q: "Is the Dharavi visit respectful?",
        a: "Your guide leads it as a walk through a working neighbourhood. Please do not photograph people without asking."
      }
    ]
  },
  "2-days-hampi-tour-package": {
    start: "Goa",
    intro: "This Hampi tour package from Goa gives you two full days at the ruins of the Vijayanagara Empire. You travel in a private vehicle, stay in a 3-star hotel in Hospete and explore with an English-speaking guide. Day 2 adds Sanapur Lake and more time at Vijaya Vittala Temple.",
    bestTime: "November to February is best, because Hampi is open and rocky with little shade. From March to May the afternoons are very hot, so plan sightseeing early and late.",
    exclusions: [
      "meals",
      "tax",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "hampi-badami-tour-package",
      "bijapur-heritage-tour",
      "dandeli-2-day-tour-from-goa",
      "1n-2d-shimoga-trip-package"
    ],
    faqs: [
      {
        q: "How long is the drive from Goa to Hampi?",
        a: "About seven hours. You leave South Goa at 6 AM and check in at Hospete at about 1 PM."
      },
      {
        q: "Should I choose this tour or Hampi with Badami?",
        a: "Choose this one to spend both days in Hampi. Choose the other if you also want the cave temples at Badami."
      },
      {
        q: "Is the coracle ride included?",
        a: "A coracle ride at Sanapur Lake is planned for Day 2. It depends on the water and the weather."
      },
      {
        q: "How much walking is there?",
        a: "Expect several hours on foot each day over stone paths. Wear comfortable shoes and carry water."
      }
    ]
  },
  "hampi-badami-tour-package": {
    start: "Goa",
    intro: "See two of Karnataka’s great heritage sites in one short trip from Goa. Day 1 is for Hampi’s temples, royal buildings and sunset from Hemakuta Hill. Day 2 is for the rock-cut cave temples, lake and fort at Badami.",
    bestTime: "October to February is the best season for both places. Badami’s red sandstone and Hampi’s boulders hold the heat, so summer afternoons are tiring.",
    exclusions: [
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "2-days-hampi-tour-package",
      "bijapur-heritage-tour",
      "ajanta-ellora-caves-tour-from-goa",
      "1n-2d-shimoga-trip-package"
    ],
    faqs: [
      {
        q: "What time do we leave Goa?",
        a: "Pickup from your hotel is at 5 AM, so that you reach Hampi by about 11 AM."
      },
      {
        q: "Are there many steps at Badami?",
        a: "Yes. You climb steps to reach the four cave temples, and more if you go up to the fort. You can stop at any level."
      },
      {
        q: "Where do we stay?",
        a: "In a 3-star hotel in Hospete, close to Hampi, on a twin or triple sharing basis."
      },
      {
        q: "When do we get back to Goa?",
        a: "On the evening of Day 2, at about 7:30 PM."
      }
    ]
  },
  "delhi-agra-1n-2d-trip-package": {
    start: "Delhi",
    intro: "This Delhi to Agra tour gives the Taj Mahal the time it deserves. You see it across the river from Mehtab Bagh at sunset, then go inside at sunrise the next morning. Agra Fort and the Baby Taj are included too.",
    bestTime: "October to March is best for Agra. December and January mornings can be foggy, which may hide the Taj Mahal at sunrise. April to June is very hot.",
    exclusions: [
      "flightsDom",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "golden-triangle-4-day-tour-from-goa",
      "golden-triangle-tour-from-goa",
      "mathura-vrindavan-tour",
      "north-india-heritage-tour-from-goa"
    ],
    faqs: [
      {
        q: "Can I take this tour on a Friday?",
        a: "The Taj Mahal is closed on Fridays. Choose dates so that Day 2 is not a Friday."
      },
      {
        q: "Does the tour start in Goa?",
        a: "No, it starts and ends in Delhi. We can book your Goa to Delhi flights separately."
      },
      {
        q: "How long is the drive between Delhi and Agra?",
        a: "Usually three to four hours each way, depending on traffic."
      },
      {
        q: "Are the monument tickets included?",
        a: "Yes. Entry to the Taj Mahal, Agra Fort and the other listed sites is included."
      }
    ]
  },
  "aurangabad-day-excursions": {
    start: "Aurangabad",
    intro: "This Aurangabad tour gives one day to the Ajanta Caves and one day to Ellora, with Bibi Ka Maqbara and Daulatabad Fort in between. It starts in Aurangabad, so it suits travellers who are already in Maharashtra or arrive on their own flight or train.",
    bestTime: "October to March is pleasant for walking around the caves. In the monsoon the hills around Ajanta turn green and small waterfalls appear, but the steps get wet.",
    exclusions: [
      "flightsDom",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "ajanta-ellora-caves-tour-from-goa",
      "mumbai-one-day-excursion",
      "bijapur-heritage-tour",
      "hyderabad-tour-package-from-goa"
    ],
    faqs: [
      {
        q: "On which days are the caves closed?",
        a: "Ajanta is closed on Mondays and Ellora is closed on Tuesdays. We plan your dates around this."
      },
      {
        q: "Can you arrange travel from Goa?",
        a: "Yes. For a trip that includes Goa flights, see our Ajanta Ellora tour from Goa."
      },
      {
        q: "Is there much walking at Ajanta?",
        a: "Yes. There are steps up from the shuttle bus stop, and the caves are spread along a cliff path."
      },
      {
        q: "What is the hotel like?",
        a: "A 3-star hotel in Aurangabad, on a twin or triple sharing basis, with breakfast on Day 2."
      }
    ]
  },
  "1n-2d-shimoga-trip-package": {
    start: "Goa",
    intro: "This Shimoga tour package from Goa crosses the Western Ghats to the black rock towers of Yana, a forest safari and Jog Falls, one of India’s highest waterfalls. You travel both days in a private Innova. Dinner, breakfast and entry fees are included.",
    bestTime: "September to December is the best time for Jog Falls, just after the monsoon when the water is strong. By March the flow is much smaller, though safaris are good.",
    exclusions: [
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "dandeli-2-day-tour-from-goa",
      "gokarna-murdeshwar-day-excursion",
      "2-days-hampi-tour-package",
      "dudhsagar-waterfall-excursion"
    ],
    faqs: [
      {
        q: "Is Jog Falls full all year?",
        a: "No. The flow depends on rain and on water released from the dam upstream. It is strongest from July to October."
      },
      {
        q: "How far do we walk at Yana?",
        a: "There is a forest path and a set of steps to the rocks. Allow about an hour in total at an easy pace."
      },
      {
        q: "Which meals are included?",
        a: "Dinner on Day 1 and breakfast on Day 2."
      },
      {
        q: "What animals can we see on the safari?",
        a: "Deer, bison and many birds are possible. Sightings depend on the day."
      }
    ]
  },
  "goa-honeymoon-package": {
    start: "Goa",
    intro: "This Goa honeymoon package swaps the crowded beaches for a forest retreat in the Chorla Ghats. You stay two nights at Wildernest Nature Resort with all meals. Guided treks, pottery and henna sessions are included.",
    bestTime: "October to February has cool nights and clear valley views. From June to September the ghats are misty, green and full of waterfalls, which many couples prefer.",
    exclusions: [
      "bar",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "cabo-serai-2n-3d-luxury-getaway",
      "luxury-yacht-day-tour-goa",
      "kerala-tour-package-from-goa",
      "andaman-nicobar-tour-package"
    ],
    faqs: [
      {
        q: "How far is Wildernest from the beaches?",
        a: "It is in the hills on the Goa border, roughly two hours by road from most beach areas."
      },
      {
        q: "Are all meals included?",
        a: "Yes: breakfast, lunch, dinner and evening tea with snacks. Drinks from the bar are charged separately."
      },
      {
        q: "Is the trekking difficult?",
        a: "No. The guided forest and sunset walks are short, and you can skip any of them."
      },
      {
        q: "Is there good mobile signal?",
        a: "Signal in the ghats can be weak. Tell your family before you go."
      }
    ]
  },
  "cabo-serai-2n-3d-luxury-getaway": {
    start: "Goa",
    intro: "Cabo Serai is a small clifftop retreat near Cabo de Rama in South Goa. This getaway includes two nights in a luxury cottage, daily breakfast and transfers from the Benaulim, Colva and Varca area. The rest of your time is free.",
    bestTime: "November to March brings dry weather and clear sunsets over the sea. April and May are hot but quiet. Check with us before planning a stay in the monsoon.",
    exclusions: [
      "meals",
      "optional",
      "personal",
      "tips"
    ],
    related: [
      "goa-honeymoon-package",
      "south-goa-1-day-trip-package",
      "luxury-yacht-day-tour-goa",
      "south-goa-day-excursion"
    ],
    faqs: [
      {
        q: "Can we walk to a beach?",
        a: "The property is on a hillside above the sea. Ask the staff about the path and the tide before you go down."
      },
      {
        q: "Which areas do you pick up from?",
        a: "Benaulim, Colva, Varca and Sernabatim. For other areas, ask us for a transfer price."
      },
      {
        q: "Is lunch or dinner included?",
        a: "No, only breakfast. You can order other meals at the property and pay there."
      },
      {
        q: "What are the check-in and check-out times?",
        a: "Check-in is at 3 PM and check-out is at 11 AM."
      }
    ]
  },
  "andaman-nicobar-tour-package": {
    start: "Goa",
    intro: "This Andaman tour package from Goa covers Port Blair, Baratang, Havelock and Neil Island in a week. Return flights from Goa, ferry tickets and snorkelling at Elephant Beach are included. You also visit the Cellular Jail and Radhanagar Beach.",
    bestTime: "November to April has calm seas and clear water for ferries and snorkelling. From May to October rain and wind can cancel ferries, so allow an extra day.",
    exclusions: [
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "lakshadweep-islands-tour-package",
      "kerala-tour-package-from-goa",
      "bali-tour-package",
      "goa-honeymoon-package"
    ],
    faqs: [
      {
        q: "Do Indian travellers need a permit for Havelock and Neil?",
        a: "No. Indian citizens can visit both islands with a photo ID. Foreign travellers should carry their passport and check the current permit rules with us."
      },
      {
        q: "Can I snorkel if I cannot swim?",
        a: "Yes. An instructor stays with you at Elephant Beach, and you wear a float."
      },
      {
        q: "Is scuba diving included?",
        a: "No. It is an optional extra at Havelock, and you pay for it separately."
      },
      {
        q: "What happens if a ferry is cancelled?",
        a: "Ferries depend on the sea. We rearrange the plan with the next available sailing and tell you about any extra cost first."
      }
    ]
  },
  "kerala-tour-package-from-goa": {
    start: "Cochin",
    intro: "This Kerala tour package from Goa takes you to Fort Kochi, the tea hills of Munnar, spice-growing Thekkady and the backwaters of Alleppey. You travel by private AC car and spend one night on a houseboat with all meals. The tour begins when you arrive in Cochin.",
    bestTime: "September to March is the best time for Kerala, with pleasant hills and calm backwaters. June to August is the monsoon: very green, cheaper and popular for Ayurveda, but wet.",
    exclusions: [
      "flightsDom",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "tamil-nadu-tour-package",
      "goa-honeymoon-package",
      "lakshadweep-islands-tour-package",
      "andaman-nicobar-tour-package"
    ],
    faqs: [
      {
        q: "Are flights from Goa to Cochin included?",
        a: "No. The price covers the tour from Cochin. We can book your Goa flights separately."
      },
      {
        q: "Is the houseboat private?",
        a: "In the Indian package it is a night on a shared houseboat. In the international package it is a private deluxe AC houseboat."
      },
      {
        q: "How cold does Munnar get?",
        a: "Winter nights can drop to around 10°C or lower. Carry a light jacket from November to February."
      },
      {
        q: "Can we add Kovalam or Varkala?",
        a: "Yes. Tell us how many extra nights you have and we will change the route and the price."
      }
    ]
  },
  "dandeli-2-day-tour-from-goa": {
    start: "Goa",
    intro: "This Dandeli tour package from Goa gives you a night in the forest and an early safari, which a day trip cannot. You also visit an elephant camp, Syntheri Rocks and a sunset point on the Kali River. Travel from Goa is by AC vehicle.",
    bestTime: "October to May is best for the jungle safari, and wildlife is easier to spot in the dry months from March to May. The reserve can close trails in the monsoon.",
    exclusions: [
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "dandeli-elephant-day-excursion",
      "1n-2d-shimoga-trip-package",
      "netravali-wildlife-day-excursion",
      "2-days-hampi-tour-package"
    ],
    faqs: [
      {
        q: "Will we see a tiger in Dandeli?",
        a: "It is very unlikely. The forest does have tigers, but deer, bison, hornbills and langurs are far more common."
      },
      {
        q: "Where do we stay?",
        a: "For one night in a 3-star jungle lodge or resort, with breakfast."
      },
      {
        q: "Is river rafting included?",
        a: "Rafting is not part of this package. Ask us to add it if the river is open on your dates."
      },
      {
        q: "How far is Dandeli from Goa?",
        a: "About three to four hours by road, depending on where you start."
      }
    ]
  },
  "amritsar-tour-package-from-goa": {
    start: "Goa",
    intro: "This Amritsar tour package from Goa includes return flights, two hotel nights and a private car. You visit the Golden Temple both by day and at night, watch the flag ceremony at Wagah Border, and see Jallianwala Bagh, the Partition Museum and Gobindgarh Fort.",
    bestTime: "October to March is best. Evenings in December and January are cold and foggy, and fog can delay flights. April brings the Baisakhi festival.",
    exclusions: [
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "north-india-heritage-tour-from-goa",
      "kashmir-tour-package-from-goa",
      "golden-triangle-4-day-tour-from-goa",
      "varanasi-tour-package"
    ],
    faqs: [
      {
        q: "What should I wear at the Golden Temple?",
        a: "Cover your head, take off your shoes and dress modestly. Scarves are available at the entrance."
      },
      {
        q: "What time is the Wagah ceremony?",
        a: "It takes place before sunset, so the time changes with the season. We leave the city early to get seats."
      },
      {
        q: "Can we eat at the Golden Temple langar?",
        a: "Yes. The free community meal is open to everyone, all day."
      },
      {
        q: "Are the flights direct?",
        a: "Most Goa to Amritsar flights have one stop. We share the options before you confirm."
      }
    ]
  },
  "golden-triangle-4-day-tour-from-goa": {
    start: "Goa",
    intro: "This Golden Triangle tour package from Goa fits Delhi, Agra and Jaipur into four days. Return flights, hotels with breakfast, a private AC car and monument tickets are included. It is the quick option if you have only a long weekend.",
    bestTime: "October to March is the best season for all three cities. From April to June the temperature often goes above 40°C, which makes a fast trip tiring.",
    exclusions: [
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "golden-triangle-tour-from-goa",
      "delhi-agra-1n-2d-trip-package",
      "rajasthan-royal-tour-from-goa",
      "mathura-vrindavan-tour"
    ],
    faqs: [
      {
        q: "Are four days enough for the Golden Triangle?",
        a: "Yes, for the main sights. If you want a slower pace, choose our 5-night Golden Triangle tour."
      },
      {
        q: "Which day do we visit the Taj Mahal?",
        a: "On Day 2. It is closed on Fridays, so we choose your start date with that in mind."
      },
      {
        q: "Is an elephant ride at Amber Fort included?",
        a: "A ride up to Amber Fort is optional, by elephant or jeep. The international package uses jeeps only."
      },
      {
        q: "How long are the drives?",
        a: "About four hours from Delhi to Agra, and five to six hours from Agra to Jaipur with a stop at Fatehpur Sikri."
      }
    ]
  },
  "golden-triangle-tour-from-goa": {
    start: "Delhi",
    intro: "This is the relaxed version of the Golden Triangle: six days for Delhi, Agra and Jaipur, with 4-star hotels and dinners included. You have a full day for Delhi, time for Fatehpur Sikri, and a full day in Jaipur. The tour starts and ends in Delhi.",
    bestTime: "November to February has cool, dry days that suit long hours of sightseeing. Carry warm clothes for early mornings in Agra and Delhi.",
    exclusions: [
      "flightsDom",
      "lunch",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "golden-triangle-4-day-tour-from-goa",
      "rajasthan-royal-tour-from-goa",
      "north-india-heritage-tour-from-goa",
      "delhi-agra-1n-2d-trip-package"
    ],
    faqs: [
      {
        q: "How is this different from the 4-day Golden Triangle tour?",
        a: "This one has two more nights, 4-star hotels and dinners. The 4-day tour is faster and includes flights from Goa."
      },
      {
        q: "Are flights from Goa included?",
        a: "No. The tour starts in Delhi, and we can book flights for you."
      },
      {
        q: "Which meals are included?",
        a: "Breakfast and dinner for five days. Lunch is up to you."
      },
      {
        q: "How much does it cost?",
        a: "The price depends on the season and the hotels. Send us your dates for a quote."
      }
    ]
  },
  "jodhpur-udaipur-tour-package": {
    start: "Jodhpur",
    intro: "This tour links Rajasthan’s Blue City with its City of Lakes. In Jodhpur you see Mehrangarh Fort and Umaid Bhawan Palace. In Udaipur you see the City Palace, the lakes and a folk show at Bagore Ki Haveli.",
    bestTime: "October to March is the best time. Udaipur is also lovely in August and September, when the rains have filled its lakes.",
    exclusions: [
      "flightsDom",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "rajasthan-royal-tour-from-goa",
      "jodhpur-tour-package-from-goa",
      "golden-triangle-4-day-tour-from-goa",
      "golden-triangle-tour-from-goa"
    ],
    faqs: [
      {
        q: "How do we travel from Jodhpur to Udaipur?",
        a: "By private AC car on Day 3. The drive takes about five hours without stops."
      },
      {
        q: "Are flights included?",
        a: "No, flights are extra. We can book Goa to Jodhpur and Udaipur to Goa for you."
      },
      {
        q: "Can we stop at Ranakpur on the way?",
        a: "The Ranakpur Jain temples are close to the route. Ask us to add the stop when you book."
      },
      {
        q: "Is this a good trip for couples?",
        a: "Yes. Lake views in Udaipur and rooftop dinners in both cities make it a popular choice for couples."
      }
    ]
  },
  "rajasthan-royal-tour-from-goa": {
    start: "Jaipur",
    intro: "This Rajasthan tour package covers Jaipur, Jodhpur and Udaipur in one week, with nights in heritage hotels. You visit Amber Fort and Mehrangarh Fort and take a boat ride on Lake Pichola. The tour starts in Jaipur and ends in Udaipur.",
    bestTime: "October to March is the best time, with warm days and cool nights. Diwali and New Year weeks are the busiest, so book heritage hotels early for those dates.",
    exclusions: [
      "flightsDom",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "jodhpur-udaipur-tour-package",
      "jodhpur-tour-package-from-goa",
      "golden-triangle-tour-from-goa",
      "north-india-heritage-tour-from-goa"
    ],
    faqs: [
      {
        q: "Is the elephant ride at Amber Fort included?",
        a: "The Indian package goes up by jeep. The international package lists an elephant ride, and you can ask for a jeep instead."
      },
      {
        q: "What is a heritage hotel?",
        a: "It is a hotel in an old palace, fort or mansion. Rooms differ in size and style, which is part of the charm."
      },
      {
        q: "Can we add Jaisalmer?",
        a: "Yes. Jaisalmer fits after Jodhpur and needs at least two more nights."
      },
      {
        q: "How long are the drives?",
        a: "Jaipur to Jodhpur takes about six hours and Jodhpur to Udaipur about five, with stops on the way."
      }
    ]
  },
  "north-india-heritage-tour-from-goa": {
    start: "Amritsar",
    intro: "This ten-day North India tour joins Amritsar, Delhi, Agra, Jaipur and Ranthambore. You see the Golden Temple and the Taj Mahal, travel by train from Amritsar to Delhi, and finish with a jeep safari in tiger country. Hotels, breakfast and an AC vehicle are included.",
    bestTime: "Mid-October to March suits the whole route. The main Ranthambore safari zones are closed from July to September. April to June is hot, but tigers are seen more often near water.",
    exclusions: [
      "flightsDom",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "golden-triangle-tour-from-goa",
      "amritsar-tour-package-from-goa",
      "rajasthan-royal-tour-from-goa",
      "varanasi-tour-package"
    ],
    faqs: [
      {
        q: "Are we sure to see a tiger in Ranthambore?",
        a: "No one can promise that. The international package includes two safaris, which improves your chances."
      },
      {
        q: "Where does the tour begin and end?",
        a: "It begins in Amritsar and ends in Delhi. Flights from Goa are extra."
      },
      {
        q: "Is the pace too fast for older travellers?",
        a: "There is a hotel change every one or two nights. We can add rest days or remove a city if you prefer."
      },
      {
        q: "Which class is the train?",
        a: "We book reserved seats from Amritsar to Delhi and confirm the class with you before payment."
      }
    ]
  },
  "mathura-vrindavan-tour": {
    start: "Goa",
    intro: "This Mathura Vrindavan tour package from Goa includes return flights to Delhi and private transfers. You visit Krishna Janmabhoomi, Dwarkadhish, Banke Bihari, ISKCON and Prem Mandir, and attend the evening aarti at Vishram Ghat.",
    bestTime: "October to March is comfortable for temple visits. Janmashtami, in August or September, and Holi, in February or March, are the most famous festivals here, with very large crowds.",
    exclusions: [
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "delhi-agra-1n-2d-trip-package",
      "varanasi-tour-package",
      "golden-triangle-4-day-tour-from-goa",
      "amritsar-tour-package-from-goa"
    ],
    faqs: [
      {
        q: "Can we carry phones into Krishna Janmabhoomi?",
        a: "No. Phones, cameras and bags are not allowed inside. Use the lockers near the gate."
      },
      {
        q: "When is Banke Bihari Temple open?",
        a: "It opens in the morning and again in the evening, and closes in the afternoon. Timings change between summer and winter."
      },
      {
        q: "Can we add the Taj Mahal?",
        a: "Yes. Agra is a little over an hour from Mathura. Ask us to add half a day, but not on a Friday."
      },
      {
        q: "Is the trip suitable for senior citizens?",
        a: "Yes. You have a private car throughout. Some lanes in Vrindavan are narrow, so an e-rickshaw may be needed for the last part."
      }
    ]
  },
  "tamil-nadu-tour-package": {
    start: "Trivandrum",
    intro: "This Tamil Nadu tour package runs from the southern tip of India to the Nilgiri hills. You visit Kanyakumari, Rameshwaram, Dhanushkodi, the Meenakshi Amman Temple in Madurai, and then Ooty and Coonoor. The tour starts in Trivandrum.",
    bestTime: "November to March is best for the coast and the temples. Ooty is pleasant from March to June. The northeast monsoon brings rain to the coast in October, November and early December.",
    exclusions: [
      "flightsDom",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "kerala-tour-package-from-goa",
      "andaman-nicobar-tour-package",
      "2-days-hampi-tour-package",
      "srilanka-tour-package"
    ],
    faqs: [
      {
        q: "Is the Nilgiri toy train included?",
        a: "It is an optional extra in the Indian package and included in the international package. Seats sell out early, so tell us soon."
      },
      {
        q: "What is the temple dress code?",
        a: "Wear clothes that cover shoulders and legs. Some temples ask men to wear a dhoti or formal trousers."
      },
      {
        q: "Is Dhanushkodi open to visitors?",
        a: "Yes, during the day. Visitors must leave before evening, and access can close in rough weather."
      },
      {
        q: "Which is the longest drive?",
        a: "Madurai to Ooty on Day 5, which takes most of the day with stops."
      }
    ]
  },
  "kashmir-tour-package-from-goa": {
    start: "Srinagar",
    intro: "This Kashmir tour package covers Srinagar, Sonamarg, Gulmarg and Pahalgam, with one night on a Dal Lake houseboat. Breakfast and dinner, private transport and a sunset shikara ride are included. The tour starts and ends at Srinagar airport.",
    bestTime: "April to June is best for gardens and mild weather, and the Tulip Garden opens for a few weeks around April. Go from December to February for snow in Gulmarg. September and October bring golden chinar trees.",
    exclusions: [
      "flightsDom",
      "lunch",
      "tax",
      "personal",
      "tips"
    ],
    related: [
      "ladakh-tour-package-from-goa",
      "amritsar-tour-package-from-goa",
      "sikkim-darjeeling-gangtok-tour-from-goa",
      "nepal-tour-package"
    ],
    faqs: [
      {
        q: "Is the Gulmarg gondola ticket included?",
        a: "It is not listed in the inclusions, so plan to pay for it. Book online early, because tickets sell out in season."
      },
      {
        q: "Will my prepaid phone work in Kashmir?",
        a: "Prepaid SIM cards from other states usually do not work there. Use a postpaid number or buy a local SIM."
      },
      {
        q: "Do I need warm clothes in summer?",
        a: "Yes. Carry a jacket even in May and June, because Gulmarg and Sonamarg are cool."
      },
      {
        q: "Are pony rides included?",
        a: "No. Ponies and local taxis inside Pahalgam and Sonamarg are paid for on the spot."
      }
    ]
  },
  "sikkim-darjeeling-gangtok-tour-from-goa": {
    start: "Bagdogra",
    intro: "This Sikkim and Darjeeling tour starts at Bagdogra and climbs to Gangtok, Tsomgo Lake, Pelling and Darjeeling. All meals, permits, hotels and an AC vehicle are included. Indian travellers can also visit the Nathula Pass on the China border.",
    bestTime: "March to May brings flowers and clear days, and October to mid-December has the best mountain views. Landslides can block roads in the monsoon, and Nathula can close because of snow in winter.",
    exclusions: [
      "flightsDom",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "meghalaya-tour-package-from-goa",
      "7n-8d-bhutan-tour-package",
      "nepal-tour-package",
      "ladakh-tour-package-from-goa"
    ],
    faqs: [
      {
        q: "Can foreign travellers visit Nathula Pass?",
        a: "No. It is open to Indian citizens only. Foreign travellers get Rumtek Monastery and the Silk Route instead."
      },
      {
        q: "On which days is Nathula open?",
        a: "It is normally closed on Mondays and Tuesdays, and permits depend on the weather."
      },
      {
        q: "Will altitude be a problem?",
        a: "Tsomgo Lake and Nathula are high, so some people get a mild headache. Go slowly, drink water, and ask your doctor first if you have a heart or lung condition."
      },
      {
        q: "What documents do I need?",
        a: "Indian travellers need a voter ID or passport and passport-size photos for permits. Foreign travellers need a passport and Indian visa."
      }
    ]
  },
  "lakshadweep-islands-tour-package": {
    start: "Goa",
    intro: "This Lakshadweep tour package from Goa includes flights to Agatti, a beach villa room, all meals and the entry permit. You visit Thinnakara and Kalpitti by boat, snorkel over coral, kayak and take a glass-bottom boat ride.",
    bestTime: "October to mid-May is the season, and December to March has the calmest lagoon. In the monsoon, boats and water sports often stop.",
    exclusions: [
      "personal",
      "tips",
      "insurance",
      "optional"
    ],
    related: [
      "andaman-nicobar-tour-package",
      "kerala-tour-package-from-goa",
      "bali-tour-package",
      "goa-honeymoon-package"
    ],
    faqs: [
      {
        q: "Do I need a permit for Lakshadweep?",
        a: "Yes, every visitor does. The permit and heritage fee are included, and we need your documents well before travel."
      },
      {
        q: "Is alcohol available on Agatti?",
        a: "No. Alcohol is not allowed on Agatti and most of the islands."
      },
      {
        q: "Can non-swimmers join the water activities?",
        a: "Yes. Kayaking and the glass-bottom boat are easy, and snorkelling is done with a life jacket and a guide."
      },
      {
        q: "How early should I book?",
        a: "At least a month ahead. Flights have few seats and the permit takes time."
      }
    ]
  },
  "ajanta-ellora-caves-tour-from-goa": {
    start: "Goa",
    intro: "Fly from Goa to Aurangabad and see two UNESCO World Heritage cave sites on a short break. The package includes return flights, a 3-star hotel, a guide, private transport and entry tickets. Bibi Ka Maqbara, often called the mini Taj Mahal, is on the route too.",
    bestTime: "October to March is the best time, with comfortable temperatures for climbing steps. The caves are open all year, and the valley is greenest in August and September.",
    exclusions: [
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "aurangabad-day-excursions",
      "mumbai-one-day-excursion",
      "hampi-badami-tour-package",
      "hyderabad-tour-package-from-goa"
    ],
    faqs: [
      {
        q: "Which weekdays should we avoid?",
        a: "Ajanta is closed on Mondays and Ellora on Tuesdays. The best start days for this tour are Wednesday to Saturday."
      },
      {
        q: "Can I take photos of the paintings?",
        a: "Yes, but without flash. The light inside the painted caves is kept low to protect them."
      },
      {
        q: "Are the flights really included?",
        a: "Yes, return flights between Goa and Aurangabad are part of the price. Most routes have one stop."
      },
      {
        q: "Which is better, Ajanta or Ellora?",
        a: "Ajanta is known for its Buddhist paintings and Ellora for huge carved temples such as Kailasa. They are very different, so it is worth seeing both."
      }
    ]
  },
  "varanasi-tour-package": {
    start: "Goa",
    intro: "This Varanasi tour package from Goa includes return flights, a 3-star hotel and a private AC car. You see the evening Ganga Aarti, take a sunrise boat ride past the ghats, visit Kashi Vishwanath and other temples, and spend time in Sarnath.",
    bestTime: "October to March is best. Dev Deepawali, in November, lights up the ghats with lamps. In the monsoon the river rises, and boat rides may be stopped.",
    exclusions: [
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "mathura-vrindavan-tour",
      "amritsar-tour-package-from-goa",
      "delhi-agra-1n-2d-trip-package",
      "nepal-tour-package"
    ],
    faqs: [
      {
        q: "What can I carry into Kashi Vishwanath Temple?",
        a: "Phones, bags and electronic items are not allowed inside. Leave them in the hotel or in a locker."
      },
      {
        q: "Can we photograph the cremation ghats?",
        a: "No. Please do not take photos there, out of respect for the families."
      },
      {
        q: "Do I need to dress in a certain way?",
        a: "Wear modest clothes for the temples. Shoes come off before you enter."
      },
      {
        q: "Is the boat ride included?",
        a: "Yes, the sunrise boat ride on the Ganges is part of the tour when the river is safe."
      }
    ]
  },
  "bijapur-heritage-tour": {
    start: "Goa",
    intro: "This Bijapur tour package from Goa pairs the domes of the Adil Shahi sultans with the much older temples of Pattadakal and Aihole. You travel by AC vehicle with a private driver, and the hotel, breakfast and entry tickets are included.",
    bestTime: "October to February is the best time. Summers in Bijapur, also called Vijayapura, are dry and very hot, with little shade at Pattadakal.",
    exclusions: [
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "hampi-badami-tour-package",
      "2-days-hampi-tour-package",
      "hyderabad-tour-package-from-goa",
      "ajanta-ellora-caves-tour-from-goa"
    ],
    faqs: [
      {
        q: "What is special about Gol Gumbaz?",
        a: "It has one of the largest domes in the world, and its whispering gallery repeats even a soft sound several times."
      },
      {
        q: "Is Pattadakal a UNESCO site?",
        a: "Yes. Its group of 7th and 8th century temples is a UNESCO World Heritage Site."
      },
      {
        q: "How long is the drive from Goa?",
        a: "Around seven to eight hours to Bijapur, so the first day starts early."
      },
      {
        q: "Can we have a slower trip?",
        a: "Yes. Ask us for the 3-day, 2-night version."
      }
    ]
  },
  "hyderabad-tour-package-from-goa": {
    start: "Goa",
    intro: "This Hyderabad tour package from Goa is a two-day city break with return flights, a 3-star hotel and a private AC car. You visit Golconda Fort, Charminar, Chowmahalla Palace and the Salar Jung Museum, with entry fees included.",
    bestTime: "October to February is the most pleasant time. During Ramadan the old city is lively at night and famous for haleem, though some places keep shorter hours in the day.",
    exclusions: [
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "bijapur-heritage-tour",
      "mumbai-one-day-excursion",
      "ajanta-ellora-caves-tour-from-goa",
      "2-days-hampi-tour-package"
    ],
    faqs: [
      {
        q: "Which day should we avoid?",
        a: "Salar Jung Museum and Chowmahalla Palace are closed on Fridays, so plan your two days around that."
      },
      {
        q: "Is Ramoji Film City included?",
        a: "No, it needs a full day of its own. We can add an extra night for it."
      },
      {
        q: "Where can we try Hyderabadi biryani?",
        a: "Your driver can take you to a well-known restaurant. Meals other than breakfast are not included."
      },
      {
        q: "Is there a lot of climbing at Golconda Fort?",
        a: "There are about 360 steps to the top. The lower part of the fort is worth seeing even if you do not climb."
      }
    ]
  },
  "jodhpur-tour-package-from-goa": {
    start: "Goa",
    intro: "Go from Goa to the Thar Desert and back in four days. This tour covers Mehrangarh Fort in Jodhpur, the living fort of Jaisalmer, the abandoned village of Kuldhara and a night at a desert camp. Return flights, a private car and entry fees are included.",
    bestTime: "October to February is the season for the desert. Nights at the camp can be close to freezing in December and January. The Jaisalmer Desert Festival is held in February.",
    exclusions: [
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "jodhpur-udaipur-tour-package",
      "rajasthan-royal-tour-from-goa",
      "golden-triangle-4-day-tour-from-goa",
      "dubai-tour-package"
    ],
    faqs: [
      {
        q: "What happens at the desert camp?",
        a: "You ride a camel at sunset, go dune bashing by jeep, watch a folk show and have dinner. You sleep in a Swiss tent at the camp and leave after breakfast."
      },
      {
        q: "How long is the drive to Jaisalmer?",
        a: "About five hours from Jodhpur, on a good road."
      },
      {
        q: "What clothes should I take?",
        a: "Light clothes for the day, warm layers for the night, a scarf against sand and closed shoes."
      },
      {
        q: "Is Udaipur part of this tour?",
        a: "No. If you want lakes instead of desert, choose our Jodhpur Udaipur tour."
      }
    ]
  },
  "ladakh-tour-package-from-goa": {
    start: "Leh",
    intro: "This Ladakh tour package starts in Leh with an easy first day, then crosses Khardung La to Nubra Valley, Turtuk and Pangong Lake. Permits, breakfast, dinner and a private car with an emergency oxygen cylinder are included.",
    bestTime: "June to September is the best time, when the high passes are open and Pangong Lake is blue. May and October are colder and quieter. In winter the lake freezes and many camps close.",
    exclusions: [
      "flightsDom",
      "lunch",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "kashmir-tour-package-from-goa",
      "sikkim-darjeeling-gangtok-tour-from-goa",
      "nepal-tour-package",
      "7n-8d-bhutan-tour-package"
    ],
    faqs: [
      {
        q: "How do I avoid altitude sickness?",
        a: "Rest on the first day, drink plenty of water, avoid alcohol and tell the driver at once if you feel unwell. Speak to your doctor before the trip."
      },
      {
        q: "Are flights to Leh included?",
        a: "No. The tour starts at Leh airport. We can book flights from Goa through Delhi."
      },
      {
        q: "Is there mobile network?",
        a: "Leh has coverage. In Nubra and Pangong it is limited, and prepaid SIMs from other states usually do not work."
      },
      {
        q: "Can children and older people join?",
        a: "Healthy travellers of most ages can. We advise against it for babies and for people with serious heart or lung problems."
      }
    ]
  },
  "meghalaya-tour-package-from-goa": {
    start: "Guwahati",
    intro: "This Meghalaya tour package goes from Guwahati to Shillong, the waterfalls of Cherrapunjee, Mawlynnong village and the clear river at Dawki. It then continues to Kaziranga for a jeep safari among one-horned rhinos. All meals and hotels are included.",
    bestTime: "November to April is best, because Kaziranga is open and the river at Dawki is clear. From June to September Meghalaya has some of the heaviest rain on earth, and the park is closed.",
    exclusions: [
      "flightsDom",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "sikkim-darjeeling-gangtok-tour-from-goa",
      "7n-8d-bhutan-tour-package",
      "nepal-tour-package",
      "kerala-tour-package-from-goa"
    ],
    faqs: [
      {
        q: "Is the double-decker root bridge included?",
        a: "The itinerary covers living root bridges near Mawlynnong. The double-decker bridge needs a full-day trek, which we can add."
      },
      {
        q: "Will we see rhinos in Kaziranga?",
        a: "Very likely. The park has the largest number of one-horned rhinos in the world."
      },
      {
        q: "Is Dawki river always clear?",
        a: "It is clearest from November to March. After rain it turns brown."
      },
      {
        q: "Is vegetarian food easy to find?",
        a: "Yes in the hotels on this route. Tell us your preference when you book."
      }
    ]
  },
  "srilanka-tour-package": {
    start: "Colombo",
    intro: "This Sri Lanka tour package mixes hill country and coast: Kandy, Nuwara Eliya, Bentota, Galle and Colombo in eight days. Hotels, daily breakfast and dinner, five Indian lunches and an AC vehicle are included. You also take a boat safari on the Madu River.",
    bestTime: "December to March is best for this route, because the south and west coasts are dry. The hills are cool all year, so carry a light jacket for Nuwara Eliya.",
    exclusions: [
      "flightsIntl",
      "visa",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "bali-tour-package",
      "tamil-nadu-tour-package",
      "3N-4D-thailand-tour-package",
      "7n-8d-bhutan-tour-package"
    ],
    faqs: [
      {
        q: "Do Indian travellers need a visa for Sri Lanka?",
        a: "You need an electronic travel authorisation before you fly. The rules and fees have changed often, so our visa team will confirm the current ones."
      },
      {
        q: "Is Sigiriya part of the tour?",
        a: "No. Sigiriya is north of Kandy. We can add it with one extra night."
      },
      {
        q: "Is Indian food available?",
        a: "Yes. The package includes five Indian lunches, and most hotels on the route serve vegetarian food."
      },
      {
        q: "Can we see the famous train?",
        a: "The Kandy to Nuwara Eliya line is very scenic. This tour goes by road, but ask us about adding train seats."
      }
    ]
  },
  "7n-8d-bhutan-tour-package": {
    start: "Bagdogra",
    intro: "This Bhutan tour package enters by road through Phuentsholing and visits Thimphu, Punakha and Paro. The highlight is the hike to Tiger’s Nest Monastery on Day 6. All meals, permits, hotels and an English-speaking guide are included.",
    bestTime: "March to May and late September to November are best, with clear skies and local festivals. Winter is sunny but cold, and the monsoon can bring landslides on the road from the border.",
    exclusions: [
      "flightsDom",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "nepal-tour-package",
      "sikkim-darjeeling-gangtok-tour-from-goa",
      "meghalaya-tour-package-from-goa",
      "srilanka-tour-package"
    ],
    faqs: [
      {
        q: "Do Indians need a visa for Bhutan?",
        a: "No visa, but you do need an entry permit. Carry a passport valid for six months or your voter ID card."
      },
      {
        q: "Is Bhutan’s daily fee included?",
        a: "Bhutan charges a Sustainable Development Fee per night. Ask us to confirm in writing how it is covered in your quote."
      },
      {
        q: "How difficult is the Tiger’s Nest hike?",
        a: "It is a steady uphill walk that takes about four to five hours in total. You can hire a pony for the first part."
      },
      {
        q: "How do we reach Bagdogra from Goa?",
        a: "By air, usually with one stop. Flights are not included, and we can book them for you."
      }
    ]
  },
  "bali-tour-package": {
    start: "Bali",
    intro: "This Bali tour package gives you four nights near Kuta with a balance of beach, island and rest. A full-day Nusa Penida tour with lunch, a 120-minute Balinese massage, the Bali Swing and a banana boat ride are included. Choose a 3, 4 or 5-star hotel.",
    bestTime: "April to October is the dry season and the best time for Nusa Penida. July and August are the busiest months. From November to March expect short, heavy showers.",
    exclusions: [
      "flightsIntl",
      "visa",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "3N-4D-thailand-tour-package",
      "singapore-malaysia-tour-package",
      "andaman-nicobar-tour-package",
      "vietnam-tour-package-from-goa"
    ],
    faqs: [
      {
        q: "Do Indian travellers need a visa for Bali?",
        a: "Yes. Most travellers use the visa on arrival, which can also be applied for online. You also pay a separate tourist levy for Bali."
      },
      {
        q: "Is the boat to Nusa Penida rough?",
        a: "The crossing takes about 45 minutes and can be bumpy. Take a tablet beforehand if you get seasick."
      },
      {
        q: "Is five days enough for Bali?",
        a: "It is enough for the south of the island and Nusa Penida. Add two nights in Ubud for temples and rice terraces."
      },
      {
        q: "Is this package good for a honeymoon?",
        a: "Yes. Couples often choose the 5-star option and add a private pool villa for one or two nights."
      }
    ]
  },
  "7n-8d-vietnam-tour-package": {
    start: "Hanoi",
    intro: "This Vietnam 7 nights / 8 days tour travels the whole country, from Hanoi to Ho Chi Minh City. It includes a night on a Ha Long Bay cruise, the Golden Bridge at Ba Na Hills, the Mekong Delta and the Cu Chi Tunnels. Two domestic flights, guides and entrance fees are in the price.",
    bestTime: "March, April, October and November suit this route best, because the weather is fairly good in both north and south. Central Vietnam can have storms in October and November. Hanoi is cool from December to February.",
    exclusions: [
      "flightsIntl",
      "visa",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "vietnam-tour-package-from-goa",
      "cambodia-tour-package",
      "7N-8D-thailand-tour-package",
      "singapore-malaysia-tour-package"
    ],
    faqs: [
      {
        q: "Do Indian travellers need a visa for Vietnam?",
        a: "Yes. You can apply for an e-visa online before the trip. Our visa team can do this for you."
      },
      {
        q: "Is the Ha Long Bay night on the cruise ship?",
        a: "Yes. You sleep one night in a deluxe cabin, with meals on board."
      },
      {
        q: "Does this tour visit Ho Chi Minh City?",
        a: "Yes, with day trips to the Mekong Delta and Cu Chi Tunnels. Our 5-night tour does not go to the south."
      },
      {
        q: "Can we get Indian or vegetarian food?",
        a: "Yes. Big cities have Indian restaurants, and we tell the cruise about your diet in advance."
      }
    ]
  },
  "vietnam-tour-package-from-goa": {
    start: "Hanoi",
    intro: "This shorter Vietnam tour covers the north and centre in six days. You explore Hanoi and Ninh Binh, take a day cruise on Ha Long Bay, then fly to Da Nang for Hoi An by night and the Golden Bridge. Four lunches and all entrance tickets are included.",
    bestTime: "February to April is the best time for this route, with little rain in both Hanoi and Da Nang. May to August is hot and good for beaches near Da Nang.",
    exclusions: [
      "flightsIntl",
      "visa",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "7n-8d-vietnam-tour-package",
      "cambodia-tour-package",
      "4N-5D-bangkok-tour-package",
      "bali-tour-package"
    ],
    faqs: [
      {
        q: "Should I choose the 5-night or the 7-night Vietnam tour?",
        a: "Choose 5 nights for Hanoi, Ha Long Bay and Da Nang. Choose 7 nights if you also want a night on the cruise, Ho Chi Minh City and the Mekong Delta."
      },
      {
        q: "Is there an overnight cruise?",
        a: "No. This tour has a day cruise on Ha Long Bay, and you return to a hotel."
      },
      {
        q: "Which airport do we fly home from?",
        a: "The tour ends in the Da Nang area. We confirm the best return flight with you before booking."
      },
      {
        q: "What kind of hotels are used?",
        a: "3-star hotels with breakfast. You can ask for a 4-star upgrade."
      }
    ]
  },
  "singapore-malaysia-tour-package": {
    start: "Singapore",
    intro: "See Singapore and Kuala Lumpur in one trip.",
    bestTime: "You can visit all year. February to April is usually the driest time in Singapore. School holidays in June and December are busy at Universal Studios and Sentosa, so book tickets early.",
    exclusions: [
      "flightsIntl",
      "visa",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "bali-tour-package",
      "4N-5D-bangkok-tour-package",
      "vietnam-tour-package-from-goa",
      "5n-6d-hongkong-tour-package"
    ],
    faqs: []
  },
  "4N-5D-bangkok-tour-package": {
    start: "Bangkok",
    intro: "This Bangkok Pattaya tour package suits families and first-time visitors to Thailand. It includes a Bangkok city tour, a Coral Island trip, Safari World with Marine Park, and the zoo at Sri Racha. Hotels, breakfast, transfers and entry tickets are in the price.",
    bestTime: "November to February is the best time, with less heat and little rain. April is very hot, and the Songkran water festival is held in the middle of the month.",
    exclusions: [
      "flightsIntl",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "3N-4D-thailand-tour-package",
      "7N-8D-thailand-tour-package",
      "singapore-malaysia-tour-package",
      "vietnam-tour-package-from-goa"
    ],
    faqs: [
      {
        q: "How is this different from the 3-night Thailand trip?",
        a: "This tour has one more night and adds Safari World and the Sri Racha zoo. The 3-night trip has a dinner cruise and the Alcazar show instead."
      },
      {
        q: "Is Safari World good for small children?",
        a: "Yes. You drive through the open zoo and then watch the shows. There is a lot to see from the vehicle."
      },
      {
        q: "What do I need to enter the temples?",
        a: "Clothes that cover your shoulders and knees. You take your shoes off inside."
      },
      {
        q: "Is lunch included?",
        a: "On the Coral Island and Safari World days, yes. Breakfast is included every day."
      }
    ]
  },
  "7N-8D-thailand-tour-package": {
    start: "Bangkok",
    intro: "This Thailand tour package joins the cities and the islands: Pattaya, Bangkok, Krabi and Phuket in eight days. You take speedboat tours to Coral Island and Phi Phi, with lunch. The flight from Bangkok to Krabi, private transfers and breakfast are included.",
    bestTime: "November to April is best for Krabi and Phuket, when the Andaman Sea is calm. From May to October rough seas can cancel the Phi Phi boat, although hotel prices are lower.",
    exclusions: [
      "flightsIntl",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "4N-5D-bangkok-tour-package",
      "3N-4D-thailand-tour-package",
      "cambodia-tour-package",
      "bali-tour-package"
    ],
    faqs: [
      {
        q: "How many nights do we spend in each place?",
        a: "Two in Pattaya, two in Bangkok, one in Krabi and two in Phuket, all in 3-star hotels."
      },
      {
        q: "Is there free time?",
        a: "Yes. Day 4 in Bangkok is free for shopping or rest."
      },
      {
        q: "Do Indian travellers need a visa for Thailand?",
        a: "The rules for Indian passports have changed several times. We check the current rule for your travel date and help with the online arrival card."
      },
      {
        q: "Can we skip Krabi and stay longer in Phuket?",
        a: "Yes. We can change the nights before you book."
      }
    ]
  },
  "3N-4D-thailand-tour-package": {
    start: "Bangkok",
    intro: "A short and lively Thailand trip: two nights in Pattaya and one in Bangkok, in 4-star hotels. It includes a speedboat to Coral Island with an Indian lunch, the Alcazar cabaret show, a Bangkok city tour and a dinner cruise on the Chao Phraya River.",
    bestTime: "December to February has the most pleasant evenings for the river cruise. September and October are the wettest months in Bangkok, with short flooding on some streets.",
    exclusions: [
      "flightsIntl",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "4N-5D-bangkok-tour-package",
      "7N-8D-thailand-tour-package",
      "bali-tour-package",
      "srilanka-tour-package"
    ],
    faqs: [
      {
        q: "Is this Thailand’s cheapest package with you?",
        a: "Yes, it is the shortest and lowest-priced of our Thailand tours."
      },
      {
        q: "Is the Alcazar show suitable for families?",
        a: "It is a stage show with music and costumes, and families do attend. Older children enjoy it more."
      },
      {
        q: "Is Indian food available?",
        a: "Yes. The Coral Island lunch is an Indian buffet, and Pattaya has many Indian restaurants."
      },
      {
        q: "What time should my flights be?",
        a: "Try to land in Bangkok by early afternoon on Day 1, because we drive to Pattaya the same day."
      }
    ]
  },
  "8n-9d-turkey-tour-package": {
    start: "Istanbul",
    intro: "This nine-day Turkey tour package goes beyond Istanbul and Cappadocia to the Mediterranean coast. You drive through Konya to Antalya, ride a cable car and visit the white terraces of Pamukkale. Two domestic flights, private transfers and entrance fees are included.",
    bestTime: "April to June and September to October are best, with mild weather in every region. July and August are hot in Antalya and Pamukkale. Cappadocia often has snow in January.",
    exclusions: [
      "visa",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "turkey-tour-package",
      "georgia-tour-package",
      "baku-tour-package",
      "dubai-tour-package"
    ],
    faqs: [
      {
        q: "Is a hot-air balloon ride included?",
        a: "No. It is an optional extra in Cappadocia and depends on the wind. Book it for your first morning there, so that you have a second chance."
      },
      {
        q: "Which Turkey tour should I choose?",
        a: "Take this one if you want Antalya and Pamukkale. If you have six days, our shorter tour covers Istanbul and Cappadocia."
      },
      {
        q: "Can Indian travellers get an e-visa for Turkey?",
        a: "Only if they meet conditions such as holding a valid US, UK, Schengen or Irish visa. Others apply for a sticker visa, which we can help with."
      },
      {
        q: "How long is the drive from Cappadocia to Antalya?",
        a: "It takes most of Day 5, with a long stop in Konya."
      }
    ]
  },
  "turkey-tour-package": {
    start: "Istanbul",
    intro: "This six-day Turkey tour focuses on two places and does them well. You spend three nights in Istanbul and two in Cappadocia, in 4-star hotels. A Bosphorus cruise, guided sightseeing, Turkish dinners and return flights between the two cities are included.",
    bestTime: "April, May, September and October have the best weather, and balloon flights in Cappadocia are more reliable. In winter Istanbul is rainy, but prices are lower.",
    exclusions: [
      "flightsIntl",
      "visa",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "8n-9d-turkey-tour-package",
      "baku-tour-package",
      "georgia-tour-package",
      "dubai-tour-package"
    ],
    faqs: [
      {
        q: "Can I add a balloon ride in Cappadocia?",
        a: "Yes, at extra cost. Flights go at sunrise and are cancelled if the wind is too strong."
      },
      {
        q: "Which sights in Istanbul are covered?",
        a: "The city tour covers the old town’s main landmarks, and Day 2 has the Bosphorus cruise and the Spice Bazaar."
      },
      {
        q: "Do we need travel insurance?",
        a: "It is not included, but we recommend it. It may also be required for your visa."
      },
      {
        q: "How do we get to Cappadocia?",
        a: "By a short domestic flight from Istanbul, which is included both ways."
      }
    ]
  },
  "dubai-tour-package": {
    start: "Dubai",
    intro: "This Dubai tour package has the big sights already paid for: Burj Khalifa’s 124th floor, a desert safari with BBQ dinner, a dhow cruise, Aquaventure and the Lost Chambers. A full day in Abu Dhabi is included. You stay in a 4-star hotel with breakfast.",
    bestTime: "November to March is the best time, with warm days for the desert and beach. From June to September it is often above 40°C, so most activities move indoors, but hotels cost less.",
    exclusions: [
      "flightsIntl",
      "visa",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "turkey-tour-package",
      "baku-tour-package",
      "georgia-tour-package",
      "jodhpur-tour-package-from-goa"
    ],
    faqs: [
      {
        q: "Can you arrange the UAE visa?",
        a: "Yes. The visa is not in the package price, and our visa team can apply for it with your passport copy and photo."
      },
      {
        q: "What should I wear at the Sheikh Zayed Mosque?",
        a: "Loose clothes that cover arms and legs. Women also cover their hair."
      },
      {
        q: "Is the desert safari safe for children?",
        a: "Dune driving is not advised for babies, pregnant women or people with back problems. They can go straight to the camp by a normal road."
      },
      {
        q: "Are there direct flights from Goa to Dubai?",
        a: "Direct flights operate in some seasons. We check the options for your dates and quote them separately."
      }
    ]
  },
  "5n-6d-hongkong-tour-package": {
    start: "Hong Kong",
    intro: "This Hong Kong Macau tour package gives you three nights in Hong Kong and two in Macau. It includes guided tours of both cities, a full-day pass to Ocean Park and ferry tickets between them. Breakfast and airport transfers are covered too.",
    bestTime: "October to December is the best time, with dry and mild weather. From June to September it is hot and humid, and typhoons sometimes stop the ferries.",
    exclusions: [
      "flightsIntl",
      "visa",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "singapore-malaysia-tour-package",
      "japan-tour-package",
      "4N-5D-bangkok-tour-package",
      "vietnam-tour-package-from-goa"
    ],
    faqs: [
      {
        q: "Is Disneyland included?",
        a: "No, this package has Ocean Park. We can swap it for Hong Kong Disneyland or add it on another day."
      },
      {
        q: "Do Indian travellers need a visa?",
        a: "Indian passport holders usually need to complete an online pre-arrival registration for Hong Kong. We check the current rules for both Hong Kong and Macau."
      },
      {
        q: "How long is the ferry to Macau?",
        a: "About one hour."
      },
      {
        q: "Is there free time?",
        a: "Yes. Day 1 in Hong Kong and Day 4 in Macau are left free."
      }
    ]
  },
  "baku-tour-package": {
    start: "Baku",
    intro: "See Baku and the mountains of Azerbaijan in a week.",
    bestTime: "April to June and September to October are best for Baku and the mountains. Go from December to March if you want snow at Shahdag. July and August are hot in the city but pleasant in Gabala.",
    exclusions: [
      "flightsIntl",
      "visa",
      "meals",
      "personal",
      "tips"
    ],
    related: [
      "georgia-tour-package",
      "kazakhstan-almaty-explorer",
      "turkey-tour-package",
      "dubai-tour-package"
    ],
    faqs: []
  },
  "cambodia-tour-package": {
    start: "Luang Prabang",
    intro: "This tour links Laos and Cambodia in nine days. You watch the morning alms giving in Luang Prabang, enjoy the river and hills of Vang Vieng, and finish with sunrise at Angkor Wat. Two regional flights, hotels, breakfast and private transfers are included.",
    bestTime: "November to February is best, with cool mornings and dry roads. March to May is very hot around Angkor. In the green season, from June to October, rain usually falls in the afternoon.",
    exclusions: [
      "flightsIntl",
      "visa",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "7n-8d-vietnam-tour-package",
      "7N-8D-thailand-tour-package",
      "vietnam-tour-package-from-goa",
      "srilanka-tour-package"
    ],
    faqs: [
      {
        q: "Do we need two visas?",
        a: "Yes, one for Laos and one for Cambodia. Both offer visas online or on arrival for many passports, including Indian ones. We check this for your dates."
      },
      {
        q: "How early do we start for Angkor Wat sunrise?",
        a: "Pickup is usually before 5 AM. The guide brings you back for breakfast later."
      },
      {
        q: "How should we behave at the alms giving?",
        a: "Stay quiet, keep your distance, dress modestly and do not use flash. Your guide will explain."
      },
      {
        q: "Where does the tour start and end?",
        a: "It starts in Luang Prabang and ends in Siem Reap, so you book flights into one city and out of the other."
      }
    ]
  },
  "georgia-tour-package": {
    start: "Tbilisi",
    intro: "This Georgia tour package covers Tbilisi, the Kakheti wine region, Borjomi, the cave city of Vardzia and the mountains of Gudauri and Kazbegi. Seven wine tastings, horseback riding and a beginner ski lesson are part of the plan. All transfers are by private car.",
    bestTime: "May to October is best for wine country and mountain roads, and the grape harvest is in September and October. For skiing in Gudauri, travel between late December and March.",
    exclusions: [
      "flightsIntl",
      "visa",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "baku-tour-package",
      "kazakhstan-almaty-explorer",
      "turkey-tour-package",
      "8n-9d-turkey-tour-package"
    ],
    faqs: [
      {
        q: "Can we ski in summer?",
        a: "No. The ski lesson needs snow, so it runs only in winter. In other months, ask us which Gudauri activity can replace it."
      },
      {
        q: "Is Gergeti Trinity Church included?",
        a: "Yes, you visit it on the Kazbegi day. The road can close after heavy snow."
      },
      {
        q: "Is the trip suitable if I do not drink wine?",
        a: "Yes. The Kakheti day also has old towns, monasteries and views, and wineries usually offer juice."
      },
      {
        q: "Do Indian travellers need a visa?",
        a: "Most apply for an e-visa. Some long-term visa or residence holders do not need one. We check your case."
      }
    ]
  },
  "japan-tour-package": {
    start: "Tokyo",
    intro: "This Japan tour package gives you three nights in Tokyo and four in Osaka. It includes the bullet train between them, a day at Mount Fuji and Hakone, a full day in Kyoto and Nara, and a walking tour of Osaka. Hotels are deluxe, with breakfast.",
    bestTime: "Late March to early April is cherry blossom season, and November has red autumn leaves. Both are busy, so book three to four months ahead. May and October are pleasant and less crowded.",
    exclusions: [
      "flightsIntl",
      "visa",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "5n-6d-hongkong-tour-package",
      "singapore-malaysia-tour-package",
      "vietnam-tour-package-from-goa",
      "bali-tour-package"
    ],
    faqs: [
      {
        q: "Will we see Mount Fuji clearly?",
        a: "It depends on the weather. Winter mornings are usually the clearest, and summer is often cloudy."
      },
      {
        q: "Do Indian travellers need a visa for Japan?",
        a: "Yes. Apply at least a month before you travel. Our visa team can prepare the documents."
      },
      {
        q: "Is vegetarian food easy to find?",
        a: "It takes some planning, because many dishes use fish stock. We share a list of Indian and vegetarian restaurants near your hotels."
      },
      {
        q: "Do you also have a Japan cruise?",
        a: "Yes. We have a separate cruise from Tokyo with a 7-night and an 11-night option."
      }
    ]
  },
  "kazakhstan-almaty-explorer": {
    start: "Almaty",
    intro: "This Kazakhstan tour package is a short break in Almaty, a city at the foot of snowy mountains. You ride the gondola to Shymbulak, take the cable car to Kok Tobe, and visit the Green Bazaar and a chocolate factory. Private transfers and breakfast are included.",
    bestTime: "June to September is best for mountain walks and lakes. December to March is the ski season at Shymbulak. April, May and October are mild and quiet.",
    exclusions: [
      "flightsIntl",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "baku-tour-package",
      "georgia-tour-package",
      "turkey-tour-package",
      "ladakh-tour-package-from-goa"
    ],
    faqs: [
      {
        q: "Do Indians need a visa for Kazakhstan?",
        a: "Indian passport holders can enter without a visa for short stays. We confirm the current limit before you book."
      },
      {
        q: "Can we see Charyn Canyon?",
        a: "It is not in this itinerary, but we can add it as a full-day trip from Almaty."
      },
      {
        q: "Is it very cold in winter?",
        a: "Yes. Temperatures often stay below zero from December to February, so take a proper winter jacket and boots."
      },
      {
        q: "Can beginners ski at Shymbulak?",
        a: "Yes. You can rent equipment and book a lesson there. These cost extra."
      }
    ]
  },
  "nepal-tour-package": {
    start: "Kathmandu",
    intro: "This Nepal tour package covers Kathmandu’s temples, a jeep safari in Chitwan National Park and the lakes and mountain views of Pokhara. An English-speaking guide, hotels and daily breakfast are included. You also watch a Tharu cultural show.",
    bestTime: "October and November have the clearest mountain views, followed by March and April. In the monsoon, from June to September, clouds hide the peaks and hill roads can be blocked.",
    exclusions: [
      "flightsIntl",
      "meals",
      "personal",
      "tips",
      "insurance"
    ],
    related: [
      "7n-8d-bhutan-tour-package",
      "sikkim-darjeeling-gangtok-tour-from-goa",
      "varanasi-tour-package",
      "ladakh-tour-package-from-goa"
    ],
    faqs: [
      {
        q: "Do Indians need a visa or passport for Nepal?",
        a: "Indian citizens do not need a visa. If you fly, carry a passport or voter ID card."
      },
      {
        q: "Can I see Mount Everest?",
        a: "Not from the places on this route. We can add an early-morning Everest flight from Kathmandu."
      },
      {
        q: "Which animals live in Chitwan?",
        a: "One-horned rhinos, deer, crocodiles and many birds. Tigers are there too, but are rarely seen."
      },
      {
        q: "Can I use Indian rupees in Nepal?",
        a: "Yes in most tourist places, but larger notes may be refused. Carry 100-rupee notes and some Nepali currency."
      }
    ]
  }
};
