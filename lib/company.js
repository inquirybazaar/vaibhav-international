
export const FOUNDED = 2004;

export const yearsInBusiness = () => new Date().getFullYear() - FOUNDED;

export const company = {
  name: "Vaibhav International",
  shortName: "Vaibhav International",
  tagline: "Delivering Quality. Driving Innovation. Building Trust.",
  founded: FOUNDED,

  phone: "+91 82873 26940",
  phoneHref: "+918287326940",
  phoneAlt: "+91 82873 26940",
  phoneAltHref: "+918287326940",

  whatsapp: "918287326940",
  whatsappText: "Hello, I would like to know more about your chemical products.",

  email: "vaibhavinternational@gmail.com",

  address: "Vaibhav International, Motilal Road, Block B, Adarsh Nagar, New Delhi, Delhi 110033, India",
  addressShort: "Adarsh Nagar, New Delhi",
mapQuery: "Vaibhav International, Motilal Road, Block B, Adarsh Nagar, New Delhi, Delhi 110033, India",

  gst: "07ABKCS9239D1Z1",

  website: "https://www.vaibhavinternational.com/",
  indiamart: "https://www.indiamart.com/vaibhav-international/profile.html",

  socials: {
    facebook: "https://www.facebook.com/sharer.php?u=https://www.vaibhavinternational.com/",
    youtube: "https://twitter.com/share?url=https://www.vaibhavinternational.com/",
    linkedin: "https://www.linkedin.com/cws/share?url=https://www.vaibhavinternational.com/",
  },
};

export const industries = [
  "Paint",
  "Ink and Coating",
  "Plastic Compound and Masterbatches",
  "Hot Melt Road Marking Paint",
  "Road Construction and Infrastructure",
  "Road Marking Machines & Equipment",
  "Adhesive and Sealants",
  "Gum Adhesive and Sealants",
  "Hot Melt Adhesive",
  "Rubber and Conveyor Belts",
  "Footwear",
  "Brake Lining",
  "Ceramic",
  "Lubricants, Agriculture & Pesticides",
  "Water Treatment Chemicals",
];

export const whatsappLink = (text = company.whatsappText) =>
  `https://wa.me/${company.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
