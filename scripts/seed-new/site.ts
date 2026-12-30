/**
 * The pages of the content plan ("Eontyre webpage.xlsx", December 2026): Home, Tire Software, E-commerce,
 * Data and About. Headings are the plan's copy, word for word; the body text is a draft for the team to
 * review. Sections the plan marks "verify scope", and those that need approved customer quotes or team
 * photos, are built but hidden on the site until someone switches them on in the Studio.
 */
import {
  bigCta,
  button,
  globeHero,
  image,
  latestPosts,
  liveStats,
  logoWall,
  page,
  pageHero,
  pt,
  splitFeature,
  stories,
  team,
} from '../seed-helpers'
import type {AssetFn} from './types'

export const assetFiles: string[] = []

/** Images already in Sanity. */
const img = {
  team: 'image-7033d23c378ea8930f8d577716a0df87c4f40794-1792x2400-jpg',
  wheelChange: 'image-f55346579e827bd7937276705e5b03c3d9982aa0-1800x982-jpg',
  mechanic: 'image-dab273ff9f1f3443e3202391a40d3d0728305b1b-1800x2700-jpg',
  liftWheel: 'image-0776fd6a054c8b1791f744f04b56ccc762e8351b-1800x2700-jpg',
  repair: 'image-87cfd065dc25e58cc50cbe7b77ae53107921d322-1800x2700-jpg',
  productShowcase: 'image-e53f1a9969872c50d2eb7e3bfedfd85638c1c559-1536x1024-png',
  calendar: 'image-953e31d4478ce2e7d1c42fdad2e6c4a63966cf6d-1536x1024-png',
  laptop: 'image-cba235f28afe7e7e9e658c026d6e452bf6872f67-1571x1001-png',
  webshop: 'image-57ccb91a3d3f1fcaf725720a1fa622d6e6b2c9ea-1376x768-jpg',
  tireHotel: 'image-4c42128a096254aa38146b5d85b4f22ee069c57d-1376x768-jpg',
  warehouse: 'image-1096dcd2064d42c42e330c6da0dd254c83662b1c-1800x1200-jpg',
  workshopHotel: 'image-8824dff51f691112f360e439121bc3aad16aa546-1408x768-jpg',
  counter: 'image-cebea3866fd9d4411d4a0ab24ba1e62ba167257b-1344x896-jpg',
  truck: 'image-cc385a30ad70d9fd3e9a4631333199a2f337ab5e-1344x896-jpg',
  alloys: 'image-9c8cc604e9c78ad6c1f8f8be1157e6cf8d6ee166-1800x2694-jpg',
  carDust: 'image-78e9deaefa759b5fa56b4e565d8df0adcd46867d-1076x717-jpg',
  business: 'image-1ab3e9a952b8694a8df9547c885a573d754114bb-2752x1536-jpg',
  serviceDesk: 'image-ffda5afe1fe5a93d5398c3ba9249c330b63b5da7-1122x1402-png',
  storyWorkshop: 'image-f2703d61c700c5a8846514c525d242ec81cc8e56-1122x1402-png',
  storyHotel: 'image-483855b53ffcf72dd8ea7ee7b45deb74ae631fa6-1122x1402-png',
  faqWorkshop: 'image-963124ea5bc68fdb2a7c735779f98d2373c54b50-1448x1086-png',
  // Product screens (square app previews).
  screenBookings: 'image-e0509bd41f7d8aea0af0b8f61591680ebc2efa4a-1254x1254-svg',
  screenHotel: 'image-22f06b3172b65303ee58f0db0af3fc36d525894e-1254x1254-svg',
  screenStock: 'image-4829d1b4712521a469c566ca36b594ba675750b7-1254x1254-svg',
  screenInvoicing: 'image-b4fe41d4803f542b8e7ad1a33cc8519286081b28-1254x1254-svg',
  screenOverview: 'image-4007a9a30db5e2148de4c998c34d37e217ff0d49-1254x1254-svg',
  screenConnected: 'image-6947f87b91e7a8a2233b80ec2354a071973f1046-1254x1254-svg',
}

const demo = () => button('Request a demo', '/request-demo')
const hidden = {hidden: true}

/** A customer stories section waiting for approved quotes; hidden until they are added. */
function storiesPlaceholder(heading: string) {
  const placeholder = 'Approved customer quote goes here.'
  return stories(
    {
      label: 'CUSTOMER STORIES',
      heading,
      scenes: [
        {label: 'CUSTOMER', title: 'Workshop name', caption: 'Location', description: placeholder, image: image(img.storyWorkshop, 'Tyre workshop')},
        {label: 'CUSTOMER', title: 'Workshop name', caption: 'Location', description: placeholder, image: image(img.storyHotel, 'Tyre hotel')},
      ],
      vision: {label: 'OUR CUSTOMERS', title: 'Add an approved summary of what customers gain.', description: 'Replace before publishing.'},
      visionStats: [],
    },
    hidden,
  )
}

function home() {
  const doc = page('home', 'Home', 'Eontyre connects tire workshops, webshops, suppliers and data in one business system. Built for the tire industry since 2005.', [
    globeHero({
      eyebrow: 'CONNECT WITH EONTYRE',
      heading: 'WORLD OF TIRES. Powered by Eontyre.',
      body: 'The business system, webshop and data platform for the tire industry.',
      buttons: [demo(), button('Explore the software', '/tire-software', 'outline')],
    }),
    liveStats(
      {
        eyebrow: 'EONTYRE IN NUMBERS',
        heading: 'The tire industry in numbers.',
        items: [
          ['0', 'Tires sold'],
          ['0', 'API requests'],
          ['0', 'Wheel sets stored'],
        ],
        note: 'Numbers to be confirmed: add the figures and the period they cover before showing this section.',
      },
      hidden,
    ),
    splitFeature({
      eyebrow: 'ABOUT EONTYRE',
      heading: 'Making the tire business easier.',
      body: pt(
        'Eontyre is a business system for tire workshops, dealers and wholesalers. Sales, bookings, tire storage and stock are handled in one place, in the browser.',
        'We have built software for the tire business since 2005, together with the workshops that use it every day.',
      ),
      image: image(img.team, 'Mechanic changing a wheel in a tire workshop'),
      buttons: [button('About us', '/about', 'outline')],
    }),
    splitFeature({
      eyebrow: 'TIRE SOFTWARE',
      heading: 'Everything your tire workshop needs, connected.',
      body: pt('Orders, the booking calendar, the tire hotel, stock and the till work together, so information is entered once and follows the job from booking to invoice.'),
      points: [['Sales and orders'], ['Calendar and booking'], ['Tire hotel'], ['Point of sale']],
      image: image(img.wheelChange, 'Wheel change in a workshop'),
      screen: image(img.screenBookings, 'Eontyre bookings and work orders'),
      imagePosition: 'left',
      buttons: [button('Tire Software', '/tire-software')],
    }),
    splitFeature({
      eyebrow: 'E-COMMERCE',
      heading: 'Bring your tire business online.',
      body: pt('Sell tires online with a webshop that runs on the same data as your workshop. Customers see what fits, what it costs and when it can be fitted.'),
      image: image(img.webshop, 'Tire webshop on a laptop'),
      buttons: [button('E-commerce', '/e-commerce')],
    }),
    logoWall(
      {
        eyebrow: 'INTEGRATIONS',
        heading: 'Connect the tools you already use.',
        body: 'Suppliers, accounting, payments and workshop equipment connect to Eontyre, so data flows without double entry.',
        button: button('See all integrations', '/integrations'),
      },
      hidden,
    ),
    splitFeature({
      eyebrow: 'DATA',
      heading: 'Find the right tire and wheel with better data.',
      body: pt('Look up a vehicle by registration number and see the dimensions and approved fitments for it, so the right tire and wheel are chosen the first time.'),
      image: image(img.alloys, 'Stacked alloy wheels'),
      imagePosition: 'left',
      buttons: [button('Data', '/data')],
    }),
    storiesPlaceholder('Built with the people who use it.'),
    latestPosts({eyebrow: 'NEWS', heading: 'What’s new at Eontyre?', readLabel: 'Read more', allLink: button('All news', '/news')}),
    bigCta({
      eyebrow: 'TALK TO US',
      heading: 'Let’s talk about your tire business.',
      button: ['Request a demo', '/request-demo'],
      secondButton: ['Contact us', '/about#contact'],
    }),
  ])
  return {...doc, seo: {...doc.seo, title: 'Eontyre — Business software for tire workshops'}}
}

function tireSoftware() {
  return page('tire-software', 'Tire Software', 'The business system for tire workshops: orders, booking, tire hotel, stock, quotes and point of sale in one connected system.', [
    pageHero({
      eyebrow: 'TIRE SOFTWARE',
      heading: 'Your workshop. One connected system.',
      body: pt('Eontyre simplifies the handling and administration of tires and wheels. Manage sales, bookings, storage and stock from any browser, on the workshop floor or in the office.'),
      buttons: [demo()],
    }),
    splitFeature({
      eyebrow: 'SALES & ORDERS',
      heading: 'From first enquiry to completed order.',
      body: pt('Find the right product in your own stock, at your suppliers or with other Eontyre partners, and the order goes straight to the supplier. The order follows the job to the workshop and on to the invoice.'),
      points: [['Search your own and supplier stock'], ['Order directly from suppliers'], ['One order from booking to invoice']],
      image: image(img.productShowcase, 'Eontyre order overview'),
      screen: image(img.screenInvoicing, 'Sales and invoicing in Eontyre'),
    }),
    splitFeature({
      eyebrow: 'CALENDAR & BOOKING',
      heading: 'Keep your workshop running smoothly.',
      body: pt('See the work for today, tomorrow or any period, with the related orders and stored tires. Bookings land in the calendar, so the team knows what is coming.'),
      image: image(img.calendar, 'Eontyre booking calendar on a screen'),
      screen: image(img.screenBookings, 'Bookings in Eontyre'),
      imagePosition: 'left',
    }),
    splitFeature({
      eyebrow: 'TIRE HOTEL',
      heading: 'Every wheel set, in the right place.',
      body: pt('Check sets in with the tread depth of each tire, print labels and assign a storage position. Before the customer arrives, the set is picked and ready.'),
      points: [['Tread depth for every tire'], ['Labels and storage positions'], ['Picked before the booking'], ['Offer new tires when the tread is low']],
      image: image(img.tireHotel, 'Tire hotel racks'),
      screen: image(img.screenHotel, 'The tire hotel in Eontyre'),
    }),
    splitFeature(
      {
        eyebrow: 'SMART INVENTORY',
        heading: 'Stay in control of your inventory.',
        body: pt('Keep track of stock and storage, from racks and containers to stacks on the floor, and make sure stored tires reach the right place at the right time.'),
        image: image(img.warehouse, 'Tire warehouse'),
        screen: image(img.screenStock, 'Stock in Eontyre'),
        imagePosition: 'left',
      },
      hidden,
    ),
    splitFeature({
      eyebrow: 'QUOTES',
      heading: 'Make it easier for customers to say yes.',
      body: pt('Put together a clear quote for tires, wheels and fitting, send it to the customer and turn it into an order when they accept.'),
      image: image(img.mechanic, 'Mechanic holding a tire'),
      imagePosition: 'left',
    }),
    splitFeature({
      eyebrow: 'POINT OF SALE',
      heading: 'A simpler checkout at the workshop.',
      body: pt('Take payment at the counter with the order already in the system, so the job is closed and the sale is recorded in one step.'),
      image: image(img.counter, 'Customer paying at a workshop counter'),
    }),
    splitFeature({
      eyebrow: 'AGRICULTURE & COMMERCIAL TIRES',
      heading: 'Built for more than passenger cars.',
      body: pt('Handle tires for trucks, tractors and machinery in the same system, with the same orders, storage and service history as for cars.'),
      image: image(img.truck, 'Truck on a road at night'),
      imagePosition: 'left',
    }),
    storiesPlaceholder('Made for the way workshops work.'),
    bigCta({heading: 'See Eontyre in your workshop.', button: ['Request a demo', '/request-demo']}),
  ])
}

function eCommerce() {
  return page('e-commerce', 'E-commerce', 'Sell tires online with a webshop that runs on the same data as your workshop, or connect your own shop to Eontyre.', [
    pageHero({
      eyebrow: 'E-COMMERCE',
      heading: 'Sell tires online, your way.',
      body: pt('Choose a ready webshop for business customers, a webshop built around your tire business, or connect the shop you already have to Eontyre.'),
      buttons: [demo()],
    }),
    splitFeature({
      eyebrow: 'B2B WEBSHOP',
      heading: 'A straightforward webshop for business customers.',
      body: pt('Let business customers see your range, prices and stock and place orders themselves, with the orders landing directly in Eontyre.'),
      image: image(img.webshop, 'Tire webshop'),
    }),
    splitFeature(
      {
        eyebrow: 'ADVANCED WEBSHOP',
        heading: 'A webshop built around your tire business.',
        body: pt('Customers search by registration number, see what fits and what it costs, then book the fitting and pay online. Your name, colours and prices throughout.'),
        points: [['Registration number search'], ['Own and supplier stock'], ['Fitting booking and online payment']],
        image: image(img.laptop, 'Eontyre on a laptop'),
        imagePosition: 'left',
      },
      hidden,
    ),
    splitFeature(
      {
        eyebrow: 'EASYFIT',
        heading: 'A few questions. The right tires.',
        body: pt('Guide customers to the right choice with a few simple questions and show two or three recommendations that suit how they drive.'),
        image: image(img.carDust, 'Car driving on a dusty road'),
      },
      hidden,
    ),
    splitFeature(
      {
        eyebrow: 'CUSTOMER PORTAL',
        heading: 'Give customers a clearer view of their tires.',
        body: pt('Show customers their stored sets, their service history and when it is time to replace their tires.'),
        image: image(img.workshopHotel, 'Stored wheel sets'),
        imagePosition: 'left',
      },
      hidden,
    ),
    splitFeature({
      eyebrow: 'CONNECTED E-COMMERCE',
      heading: 'Your webshop. Connected to Eontyre.',
      body: pt('Already have a webshop? Connect it to Eontyre through the API to use the same products, prices and stock, and send orders straight to the workshop.'),
      image: image(img.business, 'Eontyre in a tire business'),
      screen: image(img.screenConnected, 'Connected tools in Eontyre'),
      buttons: [button('Data and API', '/data', 'outline')],
    }),
    splitFeature(
      {
        eyebrow: 'CUSTOMER EXAMPLES',
        heading: 'See Eontyre in action.',
        body: pt('Add screenshots of approved live webshops here.'),
        imagePosition: 'left',
      },
      hidden,
    ),
    bigCta({heading: 'See the webshop with your own stock.', button: ['Request a demo', '/request-demo']}),
  ])
}

function data() {
  return page('data', 'Data', 'Vehicle, tire and wheel data, connected stock and API access for workshops, chains and partners.', [
    pageHero({
      eyebrow: 'DATA',
      heading: 'Better data for the tire industry.',
      body: pt('Eontyre connects vehicle, tire and stock data for workshops and larger companies, so the right decisions can be made faster.'),
      buttons: [demo()],
    }),
    splitFeature({
      eyebrow: 'VEHICLE, TIRE & WHEEL DATA',
      heading: 'Find the right fit.',
      body: pt('Look up a vehicle by registration number and see the dimensions and approved fitments, front and rear, before you choose tires and wheels.'),
      image: image(img.alloys, 'Alloy wheels'),
    }),
    splitFeature(
      {
        eyebrow: 'INTELLIGENT INVENTORY',
        heading: 'A clearer view of available stock.',
        body: pt('See your own stock alongside supplier and partner stock, with availability and delivery times in one view.'),
        image: image(img.warehouse, 'Tire warehouse'),
        imagePosition: 'left',
      },
      hidden,
    ),
    splitFeature({
      eyebrow: 'DATA FOR CHAINS',
      heading: 'Connect your locations through data.',
      body: pt('Share stock, price lists and reports across every location, move stored sets between sites and see the whole group in one view.'),
      image: image(img.productShowcase, 'Eontyre overview'),
      screen: image(img.screenOverview, 'Workshop overview in Eontyre'),
    }),
    splitFeature(
      {
        eyebrow: 'API & MCP',
        heading: 'Build with Eontyre data.',
        body: pt('Products, prices, stock, bookings, tire storage and customers are available over a REST API with webhooks. Build your own apps, connect your ERP or let partners sell from your stock.'),
        buttons: [button('API documentation', 'https://api.eontyre.com/v4/doc', 'outline')],
        imagePosition: 'left',
      },
      hidden,
    ),
    splitFeature(
      {
        eyebrow: 'CUSTOM DATA SOLUTIONS',
        heading: 'Let’s connect your business.',
        body: pt('Need data in your own systems? We build tailor-made data solutions and integrations for larger companies.'),
        image: image(img.business, 'Eontyre in a tire business'),
      },
      hidden,
    ),
    bigCta({heading: 'Talk to us about your data.', button: ['Request a demo', '/request-demo']}),
  ])
}

function about() {
  return page('about', 'About', 'Eontyre has built software for the tire business since 2005. Meet the company behind the system.', [
    pageHero({
      heading: 'About Eontyre',
      body: pt('Eontyre has built software for the tire business since 2005. Workshops, car dealers and tire wholesalers use it to run sales, tire storage, booking and stock.'),
    }),
    splitFeature({
      eyebrow: 'OUR STORY',
      heading: 'Built on years of tire industry experience.',
      body: pt(
        'What started as a system for a few workshops is now used across Sweden and Norway, from single workshops to the major tire chains.',
        'Alongside the system we build tailor-made services such as websites, online stores, databases and integrations.',
      ),
      points: [['2005', 'Eontyre is founded in Malmö, Sweden.'], ['Today', 'A business system for tire workshops in Sweden and Norway.']],
      image: image(img.serviceDesk, 'The service desk at a tire workshop'),
    }),
    splitFeature({
      eyebrow: 'OUR VISION',
      heading: 'Connecting the world of tires.',
      body: pt('World of Tires is our direction: connecting workshops, suppliers, webshops and data, so the whole tire business can work together more easily.'),
      image: image(img.business, 'Eontyre in a tire business'),
      imagePosition: 'left',
    }),
    splitFeature({
      eyebrow: 'OUR PHILOSOPHY',
      heading: 'Close to our customers. Focused on what matters.',
      body: pt('We listen to the people who use Eontyre every day and build what makes their work easier. New customers always get a start-up meeting, and phone support is part of every subscription.'),
      image: image(img.faqWorkshop, 'Tires and a laptop in a workshop'),
    }),
    team({heading: 'Meet the people behind Eontyre.', body: 'Add names, roles and photos before showing this section.'}, hidden),
    splitFeature(
      {
        eyebrow: 'CONTACT',
        heading: 'Let’s talk.',
        body: pt('Sales: 072-229 62 99', 'Technical support: 020-12 10 34, support@eontyre.com', 'Norway: +47 67 22 88 99', 'Hyllie Boulevard 34, 215 32 Malmö, Sweden'),
        buttons: [demo()],
        imagePosition: 'left',
      },
      {anchorId: 'contact'},
    ),
  ])
}

export function build(asset: AssetFn): object[] {
  void asset
  return [home(), tireSoftware(), eCommerce(), data(), about()]
}
