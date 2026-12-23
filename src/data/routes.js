import Home from "../screens/home/home";
import Lessons from "../screens/lessons/lessons";
import Prices from "../screens/prices/prices";
import Locations from "../screens/locations/locations";
import About from "../screens/about/about";
import Faq from "../screens/faq/faq";
import Contact from "../screens/contact/contact";

export const routes = {
  companyName: "Signals Driving School",
  companyDomain: "https://www.signalsdrivingschool.co.uk",
  companyImage: "/images/social-preview.webp",

  pages: [
    {
      path: "/",
      label: "Home",
      component: Home,
      navigation: true,
      footer: true,
      title: "Driving Lessons in Sunderland",
      description:
        "Learn to drive with confidence in Sunderland and surrounding areas with Signals Driving School. Manual, automatic and intensive driving lessons.",
      header: null,
    },

    {
      path: "/lessons",
      label: "Lessons",
      component: Lessons,
      navigation: true,
      footer: true,
      title: "Manual & Automatic Driving Lessons in Sunderland",
      description:
        "Explore manual, automatic and intensive driving lessons in Sunderland. Learn at your own pace with friendly, supportive driving instructors.",
    },

    {
      path: "/prices",
      label: "Prices",
      component: Prices,
      navigation: true,
      footer: true,
      title: "Driving Lesson Prices in Sunderland",
      description:
        "Explore driving lesson prices, block bookings, intensive courses and Blue Light discounts with Signals Driving School in Sunderland.",
    },

    {
      path: "/locations",
      label: "Locations",
      component: Locations,
      navigation: true,
      footer: true,
      title: "Driving Lessons in Sunderland & Surrounding Areas",
      description:
        "Driving lessons across Sunderland, Washington, Gateshead, South Shields, Peterlee, Shotton, Seaham and Houghton-le-Spring.",
    },

    {
      path: "/about",
      label: "About Us",
      component: About,
      navigation: true,
      footer: true,
      title: "About Our Driving School in Sunderland",
      description:
        "Meet Signals Driving School, a family-run, veteran-owned driving school providing friendly and professional driving tuition across Sunderland.",
    },

    {
      path: "/faq",
      label: "FAQs",
      component: Faq,
      navigation: true,
      footer: true,
      title: "Driving Lesson FAQs",
      description:
        "Find answers to frequently asked questions about driving lessons, provisional licences, payments, cancellations and practical driving tests.",
    },

    {
      path: "/contact",
      label: "Contact",
      component: Contact,
      navigation: false,
      footer: true,
      title: "Contact Us & Book Driving Lessons in Sunderland",
      description:
        "Contact Signals Driving School to enquire about manual and automatic driving lessons, intensive courses, prices and instructor availability.",
    },
  ],
};
