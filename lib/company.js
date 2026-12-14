
// Company facts: https://www.vaibhavintl.com/profile.html
export const company = {
  name: "Vaibhav International",
  shortName: "Vaibhav International",
  tagline: "Delivering Quality. Driving Innovation. Building Trust.",
  natureOfBusiness: "Manufacturer",
  legalStatus: "Proprietorship",
  ceo: "Simpal Sharma",
  owner: "Pyare Lal Sharma",
  employees: "Up to 10",
  turnover: "25 – 100 Cr",
  gstSince: "2022",
  gstDate: "15 January 2022",
  udyam: "UDYAM-DL-06-0095992",
  exportMarkets: "UK, South Africa, USA and more",

  phone: "+91 82873 26940",
  phoneHref: "+918287326940",
  phoneAlt: "+91 82873 26940",
  phoneAltHref: "+918287326940",

  whatsapp: "918287326940",
  whatsappText: "Hello, I would like to know more about your chemical products.",

  email: "vaibhavinternational@gmail.com",

  address: "F-1/81, Second Floor, Sector-11, Rohini, New Delhi- 110085, Delhi, India",
  addressShort: "Rohini, New Delhi",
mapQuery: "F-1/81, Second Floor, Sector-11, Rohini,, New Delhi- 110085, Delhi, India",

  gst: "07FNMPS6713L3Z6",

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
