import {
  faqGroups,
  image,
  moduleCarousel,
  seasonPlans,
  stories,
  button,
} from "../seed-helpers";
import type { AssetFn } from "./types";

// Home page, middle and lower sections. The images are already in Sanity (uploaded by the designer),
// so they are referenced by asset id and nothing needs uploading.
export const assetFiles: string[] = [];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function blocks(_asset: AssetFn): object[] {
  return [
    moduleCarousel({
      label: "04 / COMMERCE & AUTOMATION",
      heading: "Connect orders, deliveries and invoices.",
      items: [
        {
          label: "01 / WORKSHOP PLANNING",
          title: "Bookings and orders",
          description:
            "Connect customers, vehicles, appointments and the garage queue.",
          image: image(
            "image-e0509bd41f7d8aea0af0b8f61591680ebc2efa4a-1254x1254-svg",
            "Bookings and orders preview",
          ),
          meta: "DEMO01 · 09:30",
          status: "Ready for the workshop",
        },
        {
          label: "02 / SEASONAL STORAGE",
          title: "Tyre hotel",
          description:
            "Keep each wheel set, its condition and storage position together.",
          image: image(
            "image-22f06b3172b65303ee58f0db0af3fc36d525894e-1254x1254-svg",
            "Tyre hotel preview",
          ),
          meta: "STORAGE · A-03-02",
          status: "Ready for the next season",
        },
        {
          label: "03 / STOCK & PURCHASING",
          title: "Stock and suppliers",
          description:
            "Bring supplier orders, incoming deliveries and stock into view.",
          image: image(
            "image-4829d1b4712521a469c566ca36b594ba675750b7-1254x1254-svg",
            "Stock and suppliers preview",
          ),
          meta: "SUPPLIER ORDERS",
          status: "From purchase to arrival",
        },
        {
          label: "04 / DAILY OPERATIONS",
          title: "Workshop overview",
          description:
            "See bookings, the garage queue, season progress and storage capacity.",
          image: image(
            "image-4007a9a30db5e2148de4c998c34d37e217ff0d49-1254x1254-svg",
            "Workshop overview preview",
          ),
          meta: "YOUR WORKSHOP TODAY",
          status: "The next job, in view",
        },
      ],
    }),
    seasonPlans({
      label: "IN PRACTICE / SEASONAL TYRE CHANGES",
      heading: "See what changes with the season.",
      winterLabel: "Winter",
      summerLabel: "Summer",
      unit: "/ capability",
      plans: [
        {
          label: "Plan",
          title: "A clear view of the work ahead.",
          winterText: "Plan winter appointments",
          summerText: "Plan summer appointments",
          list: [
            "Customer and vehicle records",
            "Booking calendar",
            "Workshop scheduling",
            "Check-in and garage queue",
            "Daily overview",
          ],
          buttonLabel: "Explore in a demo ↗",
          buttonLink: "/request-demo",
        },
        {
          label: "Work",
          title: "Keep the job and its details together.",
          winterText: "Fit the winter wheel set",
          summerText: "Fit the summer wheel set",
          list: [
            "Connected work orders",
            "Service and product lines",
            "Worker notes",
            "Wheel-change records",
            "Invoice preparation",
          ],
          buttonLabel: "Explore in a demo ↗",
          buttonLink: "/request-demo",
          highlighted: true,
          badge: "WORKSHOP FLOW",
        },
        {
          label: "Store",
          title: "Ready for every seasonal return.",
          winterText: "Store the summer wheel set",
          summerText: "Store the winter wheel set",
          list: [
            "Summer and winter sets",
            "Four individual wheel records",
            "Tread depth and condition",
            "Storage positions",
            "Labels and certificates",
          ],
          buttonLabel: "Explore in a demo ↗",
          buttonLink: "/request-demo",
        },
        {
          label: "Connect",
          title: "Bring your workshop tools together.",
          winterText: "Prepare for winter demand",
          summerText: "Prepare for summer demand",
          list: [
            "Supplier ordering",
            "Incoming stock",
            "Supplier invoices",
            "Accounting connections",
            "Workshop equipment",
          ],
          buttonLabel: "Discuss your setup ↗",
          buttonLink: "/request-demo",
        },
      ],
      footnote:
        "Explore the capabilities and integrations that fit your workshop. We’ll help you find the right setup.",
    }),
    stories({
      label: "05 / OPEN ECOSYSTEM",
      heading: "One industry. Six ways to take part.",
      scenes: [
        {
          label: "AT THE COUNTER",
          title: "Workshops & suppliers",
          caption: "Ordering and fulfilment",
          description:
            "A workshop needs four tyres for Friday. A supplier needs the size, quantity and delivery date. One order gives both teams the same brief.",
          image: image(
            "image-ffda5afe1fe5a93d5398c3ba9249c330b63b5da7-1122x1402-png",
            "The service desk",
          ),
        },
        {
          label: "ON THE ROAD",
          title: "Consumers & enterprises",
          caption: "Vehicle and fleet decisions",
          description:
            "A driver wants to know when to change tyres. A fleet manager needs to plan the same change across hundreds of vehicles. Both decisions start with a reliable service record.",
          image: image(
            "image-f2703d61c700c5a8846514c525d242ec81cc8e56-1122x1402-png",
            "The workshop",
          ),
        },
        {
          label: "BEHIND THE TECHNOLOGY",
          title: "Developers & investors",
          caption: "Integration and investment",
          description:
            "Developers need ways to connect product, stock and order data. Investors need to understand how those connections can create value each time tyres change hands.",
          image: image(
            "image-483855b53ffcf72dd8ea7ee7b45deb74ae631fa6-1122x1402-png",
            "The tyre hotel",
          ),
        },
      ],
      vision: {
        label: "OUR VISION",
        title:
          "To become the AI and technology company behind the global tyre industry.",
        description: "From workshop software to industry intelligence.",
        icons: [
          image(
            "image-87f8c11cbd0393575089dbfabaa9c39a6ff4f333-128x128-svg",
            "Bookings",
          ),
          image(
            "image-e2d8c2753ae0749031d8333a3bc35c1ec2aa307a-128x128-svg",
            "Work orders",
          ),
          image(
            "image-74c939f238c4c5382a88b7eb7f73525f3f7a36b0-128x128-svg",
            "Wheel changes",
          ),
          image(
            "image-e47dca93f8ddcea748db2867d479e9cf679ded0d-128x128-svg",
            "Tyre hotel",
          ),
          image(
            "image-b75aaba5ae045f1c7c7841ee3e04c1f00ec65d44-128x128-svg",
            "Invoicing",
          ),
        ],
      },
      visionStats: [
        {
          label: "TYRE HOTEL",
          value: "04",
          description: "Individual wheel records in every set",
        },
        {
          label: "SUMMER & WINTER",
          value: "02",
          description: "Seasons connected to the same vehicle",
        },
      ],
    }),
    faqGroups(
      {
        label: "QUESTIONS ABOUT EONTYRE",
        heading: "Answers to the questions that come up most.",
        groups: [
          {
            title: "General",
            questions: [
              [
                "What is Eontyre?",
                "Eontyre connects the daily work of a tyre workshop, from bookings and wheel storage to orders and invoices. World of Tires is our plan to connect that work to suppliers, partners and the wider industry.",
              ],
              [
                "Who is Eontyre for?",
                "Workshops use the Eontyre web app today. Our wider ecosystem is designed around six groups: workshops, suppliers, consumers, enterprises, developers and investors.",
              ],
              [
                "What role will AI play?",
                "Our ambition goes beyond adding AI to the Eontyre web app. We want Eontyre to be the AI engine behind the tyre industry, using connected data to help partners anticipate demand and make better buying decisions.",
              ],
              [
                "Can Eontyre connect to our existing tools?",
                "The integrations directory covers accounting, suppliers, workshop equipment and more. Availability depends on your setup.",
              ],
              [
                "What can we explore in a demo?",
                "Explore a real workshop day, from booking and work order through tyre hotel and invoice preparation.",
              ],
            ],
          },
          {
            title: "Workshop workflows",
            questions: [
              [
                "How does a booking become workshop work?",
                "Link the booking to a customer and vehicle, add the requested services, and keep the workshop instructions on the work order.",
              ],
              [
                "How does the tyre hotel work?",
                "Each stored wheel set has a vehicle, season, condition record and storage position.",
              ],
              [
                "Can we see the daily workshop schedule?",
                "Use the booking calendar and garage queue to see arrivals and work planned for the day.",
              ],
              [
                "What happens after a wheel change?",
                "Update the wheel records and storage position, complete the work order and prepare the invoice.",
              ],
              [
                "Does Eontyre cover suppliers and stock?",
                "Supplier orders, incoming stock and supplier invoices are part of the workshop workflow.",
              ],
            ],
          },
          {
            title: "Getting started",
            questions: [
              [
                "How do we get started?",
                "Request a demo and tell us which workflows your team would like to explore.",
              ],
              [
                "What should we bring to the demo?",
                "Bring an example booking, the systems you use and the questions your workshop wants to answer.",
              ],
              [
                "Can we discuss our accounting connection?",
                "Yes. Tell us the accounting product and version you use so we can confirm the supported handoff.",
              ],
              [
                "What about our existing data?",
                "Bring the names of your current systems and the information you want to migrate. The team will review the scope with you.",
              ],
              [
                "How is pricing determined?",
                "The quote takes account of your locations, team, workflows and required connections.",
              ],
            ],
          },
        ],
        image: image(
          "image-963124ea5bc68fdb2a7c735779f98d2373c54b50-1448x1086-png",
          "Tyre workshop with seasonal wheels and laptop",
        ),
        contactTitle: "Where do you fit in?",
        contactBody:
          "Talk to us about running a workshop, connecting a supplier, integrating a product or investing in Eontyre.",
        contactButton: button("Let’s talk", "/request-demo"),
      },
      { anchorId: "faq" },
    ),
  ];
}
