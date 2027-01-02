import {Pill,Stethoscope,Building2,GraduationCap,Utensils,ShoppingBag,Truck,Boxes,CakeSlice,Plane,Sofa} from "lucide-react";

export const industries = [
  {
    slug:"b2b", name:"B2B wholesale", icon:Boxes,
    title:"Wholesale catalogues, trade accounts and bulk orders",
    searchTitle:"B2B Wholesale Website & Ordering Portal Development",
    searchDescription:"Explore BulkGrid, a wholesale catalogue with quick ordering, quote requests and trade accounts. Plan a portal for your distributors and retailers.",
    lead:"Let regular buyers find products by SKU, enter quantities and send a quote request without exchanging spreadsheets.",
    starter:"Product groups, featured stock, wholesale terms and a trade enquiry form.",
    steps:[["Find stock","Search the catalogue and compare pack sizes."],["Request a quote","Collect the quantities and delivery details in one enquiry."],["Confirm the order","Let buyers review agreed prices before they reorder."]],
    question:"Can different buyers see different prices?",
    answer:"A custom portal can apply your price lists after a buyer signs in. The preview uses sample accounts and prices."
  },
  {
    slug:"sweets", name:"Sweet shops", icon:CakeSlice,
    title:"Mithai menus, festive gifts and outlet enquiries",
    searchTitle:"Sweet Shop Website Design for Mithai & Gifting",
    searchDescription:"Explore Kesar Mahal, a sweet shop website with a mithai catalogue, restaurant menu, festive gifting and store locations. Try different colour combinations.",
    lead:"Help customers compare sweets, find a nearby outlet or plan gift boxes for a wedding or festival.",
    starter:"A photo menu, gift collections, opening hours, outlet directions and a bulk enquiry form.",
    steps:[["Choose sweets","Browse mithai and namkeen by category."],["Build a gift order","Specify quantities, packaging and the event date."],["Plan collection","Confirm the outlet and pickup window with the customer."]],
    question:"Can I take corporate gifting enquiries?",
    answer:"Yes. Collect the quantity, budget and delivery date first, then send a personalised quotation."
  },
  {
    slug:"travel", name:"Travel agencies", icon:Plane,
    title:"Destination guides, itineraries and trip enquiries",
    searchTitle:"Travel Agency Website Design & Tour Packages",
    searchDescription:"Preview Nomira, a travel agency website for destinations, itineraries, deals and trip enquiries. Explore the layouts on desktop and mobile.",
    lead:"Give travellers a way to compare destinations, save trips and discuss a departure date with your team.",
    starter:"Featured destinations, tour highlights, package inclusions and an enquiry form.",
    steps:[["Discover a trip","Compare destinations and travel experiences."],["Choose dates","Gather travel dates and group size."],["Confirm availability","Send an itinerary and quote after checking suppliers."]],
    question:"Are live flight and hotel prices included?",
    answer:"The preview uses sample trips. Live availability and prices need a separate integration with your booking provider."
  },
  {
    slug:"furniture", name:"Furniture stores", icon:Sofa,
    title:"Furniture collections, room galleries and product enquiries",
    searchTitle:"Furniture Website Design & Online Store Development",
    searchDescription:"Try a furniture store preview with curated collections, a room gallery, sale items and a shopping basket. Compare colours and plan your showroom website.",
    lead:"Let shoppers explore a room, shortlist pieces and check finishes or delivery options with your showroom.",
    starter:"Collection pages, a showroom gallery, featured furniture and a product enquiry form.",
    steps:[["Browse a collection","Compare pieces by style and room."],["Save favourites","Shortlist products and discuss dimensions or finishes."],["Arrange delivery","Confirm stock, delivery and installation before checkout."]],
    question:"Can customers request custom sizes?",
    answer:"Yes. A product enquiry can include size and finish preferences. Automated pricing for custom dimensions is a separate feature."
  },
  {
    slug:"pharmacy", name:"Pharmacy", icon:Pill,
    title:"Online pharmacy and wellness storefront",
    searchTitle:"Pharmacy Website Design & Product Catalogues",
    searchDescription:"Preview a pharmacy website with searchable products, store colours and a sample basket. Compare catalogue features and request a quote for your shop.",
    lead:"Show customers what’s on your shelves. Let them browse everyday essentials, save favourites and prepare a basket for pickup.",
    starter:"A searchable catalogue, product categories, favourites and a demo basket in your store colours.",
    steps:[
      ["Browse products","Search the catalogue or pick a category to narrow the selection."],
      ["Build a basket","Save favourites and adjust quantities before reviewing the total."],
      ["Arrange pickup","Connect your inventory and order system to confirm pickup or local delivery."]
    ],
    question:"Can customers order medicines through this demo?",
    answer:"No. This is a sample storefront. Real orders, prescription review, payments and delivery require a separate setup."
  },
  {
    slug:"healthcare", name:"Hospitals & clinics", icon:Stethoscope,
    title:"ClearMed hospital website and appointment booking",
    searchTitle:"Hospital & Clinic Website Development",
    searchDescription:"Explore hospital and clinic websites with doctor profiles, visiting hours and directions. Try the appointment demo and compare custom booking options.",
    lead:"Patients call to ask about timings while your reception team is checking people in. Give visitors a way to find the right doctor and request a visit online.",
    starter:"Doctor profiles, clinic hours, directions and a callback form for general enquiries.",
    steps:[
      ["Find a doctor","Filter by speciality, location and available consultation times."],
      ["Request a visit","Offer open slots, flag conflicts and let reception confirm changes."],
      ["Manage the day","Show staff a daily list of confirmed visits, cancellations and openings."]
    ],
    question:"Can we start without collecting medical records?",
    answer:"Yes. Keep the enquiry form limited to contact details and scheduling preferences. Clinical records would require a separate privacy and security review."
  },
  {
    slug:"real-estate", name:"Real estate", icon:Building2,
    title:"Property listings and lead management",
    searchTitle:"Real Estate Website Design & Property Listings",
    searchDescription:"Preview a real estate website with property galleries, a map and site visit enquiries. See what a starter site includes and price a custom listings portal.",
    lead:"A buyer asks about a listing that sold last week. Give agents one place to update availability and follow up on each property enquiry.",
    starter:"Featured properties, neighbourhood guides, a project gallery and a site visit enquiry form.",
    steps:[
      ["Browse listings","Filter homes by price, locality, floor area and possession date."],
      ["Book a viewing","Attach the property and preferred visit time to the buyer’s request."],
      ["Assign an agent","Route leads by location and track the next call or viewing on a shared board."]
    ],
    question:"Can we import listings from a spreadsheet?",
    answer:"We can map your columns to property fields and flag duplicate IDs or missing prices. A sample export helps us estimate the migration."
  },
  {
    slug:"education", name:"Education", icon:GraduationCap,
    title:"Course websites and student portals",
    searchTitle:"School & Coaching Institute Website Design",
    searchDescription:"Compare education website designs for schools and coaching centres. Show courses, fees and faculty, collect enquiries and try a student portal demo.",
    lead:"When lessons, homework and schedules live in different chat groups, students miss updates. Give each batch a single place to check what comes next.",
    starter:"Course descriptions, faculty profiles, batch timings, fees and a demo class enquiry form.",
    steps:[
      ["Explore courses","Compare syllabuses, class schedules and available batches."],
      ["Join a batch","Let staff confirm enrolment and give students access to the right lessons."],
      ["Follow progress","Collect assignments and show feedback alongside upcoming deadlines."]
    ],
    question:"Can teachers publish their own material?",
    answer:"A teacher dashboard can let instructors upload notes and schedule lessons for their own batches. Video storage and streaming are scoped separately."
  },
  {
    slug:"restaurants", name:"Restaurants", icon:Utensils,
    title:"Digital menus and direct ordering",
    searchTitle:"Restaurant Website Design & Digital Menus",
    searchDescription:"Preview restaurant websites with mobile menus, timings, maps and table enquiries. Compare a starter site with custom online ordering.",
    lead:"Phone orders are easy to mishear during a busy shift. Let guests choose dishes and extras while your kitchen sees one clear order queue.",
    starter:"A mobile menu, opening hours, directions, photos and a table reservation enquiry form.",
    steps:[
      ["Scan the menu","Open a table QR code and browse current dishes, prices and availability."],
      ["Customise an order","Choose portions and extras, then review the total before placing the order."],
      ["Coordinate the kitchen","Group orders by table and mark each ticket as accepted, preparing or ready."]
    ],
    question:"Can we launch with just a QR menu?",
    answer:"Yes. We can point a printable QR code at a menu page first. Staff editing, kitchen tickets and payment collection can follow in later phases."
  },
  {
    slug:"e-commerce", name:"E-commerce", icon:ShoppingBag,
    title:"Online stores and order management",
    searchTitle:"E-commerce Website Development in India",
    searchDescription:"Explore online store designs for your products. Compare a starter catalogue with a custom store that handles checkout, stock and order management.",
    lead:"Taking orders over chat means checking sizes, stock and payments by hand. Connect the storefront to the work your team does after checkout.",
    starter:"A featured collection, product highlights, delivery information and a product enquiry form.",
    steps:[
      ["Choose a variant","Show stock by colour and size before shoppers add items to their cart."],
      ["Confirm payment","Verify the payment with your gateway before sending an order for fulfilment."],
      ["Ship and track","Generate packing lists and give buyers a link to follow dispatch and delivery."]
    ],
    question:"Does the starter website include checkout?",
    answer:"The starter scope is an enquiry catalogue. A working cart, inventory, payments and shipping integrations need a separate store estimate."
  },
  {
    slug:"logistics", name:"Logistics", icon:Truck,
    title:"Shipment tracking and dispatch tools",
    searchTitle:"Logistics Website Design & Shipment Tracking",
    searchDescription:"Show transport routes, vehicle options and freight quote forms on your website. Explore custom shipment tracking and dispatch tools for logistics teams.",
    lead:"Every status call takes a dispatcher away from planning the next pickup. Let customers follow a shipment while drivers update milestones from the road.",
    starter:"Service areas, vehicle options, contact details and a freight quote request form.",
    steps:[
      ["Request a pickup","Capture origin, destination, load details and preferred pickup window."],
      ["Plan dispatch","Assign a driver and vehicle, then flag delayed or unassigned loads."],
      ["Confirm delivery","Record proof of delivery and show shipment milestones on a customer tracking page."]
    ],
    question:"Do we need GPS hardware to get started?",
    answer:"Drivers can record pickup and delivery events manually. Continuous location tracking requires an approved device or fleet provider integration."
  }
];

export function industryFor(slug:string){
  return industries.find(item=>item.slug===slug);
}
