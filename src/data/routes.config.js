import Home from "../screens/home/home";
import Lessons from "../screens/lessons/lessons";
import Prices from "../screens/prices/prices";
import Locations from "../screens/locations/locations";
import About from "../screens/about/about";
import Faq from "../screens/faq/faq";
import Contact from "../screens/contact/contact";

export const routesConfig = [
  {
    path: "/",
    label: "Home",
    component: Home,
    navigation: true,
    footer: true,
  },

  {
    path: "/lessons",
    label: "Lessons",
    component: Lessons,
    navigation: true,
    footer: true,
  },

  {
    path: "/prices",
    label: "Prices",
    component: Prices,
    navigation: true,
    footer: true,
  },

  {
    path: "/locations",
    label: "Locations",
    component: Locations,
    navigation: true,
    footer: true,
  },

  {
    path: "/about",
    label: "About Us",
    component: About,
    navigation: true,
    footer: true,
  },

  {
    path: "/faq",
    label: "FAQs",
    component: Faq,
    navigation: true,
    footer: true,
  },

  {
    path: "/contact",
    label: "Contact",
    component: Contact,
    navigation: false,
    footer: true,
  },
];
