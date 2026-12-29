export const SITE = {
  name: "egApp",
  url: "https://fastaplus.eg-app.online",
  slogan: "we can help you to get your A+",
};

export const CONTACT = {
  email: "support@eg-app.online",
  phone: "+201288534459",
};

/**
 * Cal.com event for the booking calendar: the part after "cal.com/", e.g. "egapp/meeting".
 * While this is empty the page shows the contact form instead.
 */
export const BOOKING_LINK: string = "ahmed-khaled/30min";

export type ServiceIcon =
  | "design"
  | "hardware"
  | "coding"
  | "web"
  | "mobile"
  | "support";

export const TECH = [
  { src: "/tech/flutter.png", name: "Flutter" },
  { src: "/tech/sql.jpg", name: "SQL" },
  { src: "/tech/mongodb.png", name: "MongoDB" },
  { src: "/tech/supabase.png", name: "Supabase" },
  { src: "/tech/firebase.png", name: "Firebase" },
  { src: "/tech/git.png", name: "Git" },
  { src: "/tech/javascript.webp", name: "JavaScript" },
  { src: "/tech/dart.svg", name: "Dart" },
  { src: "/tech/python.svg", name: "Python" },
  { src: "/tech/c.png", name: "C" },
  { src: "/tech/cpp.png", name: "C++" },
  { src: "/tech/espressif.svg", name: "Espressif" },
  { src: "/tech/raspberry-pi.jpg", name: "Raspberry Pi" },
  { src: "/tech/tensorflow.png", name: "TensorFlow" },
  { src: "/tech/figma.webp", name: "Figma" },
];
