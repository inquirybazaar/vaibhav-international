export const SHOW_PRICES = true;

export const categories = [
  {
    id: "titanium-dioxide",
    label: "Titanium Dioxide",
    icon: "atom",
    tagline: "Rutile & multipurpose TiO2 grades",
    blurb: "Rutile and multipurpose titanium dioxide (TiO2) pigments from leading producers – used in paints, coatings, plastics, inks, masterbatch and road-marking applications.",
    uses: ["Paints & coatings", "Plastic compounds & masterbatches", "Inks", "Paper & road marking"],
    features: ["High opacity and excellent colour", "Grades for plastics, coatings and inks", "Chloride and sulfate process options", "Grade selection help matched to your application"],
  },
//     {
//     id: "anatase-titanium",
//     label: "Anatase Titanium Powder",
//     icon: "atom",
//     tagline: "Anatase grade TiO2 pigments",
//     blurb: "Anatase titanium dioxide grades offering high whiteness and blue undertone for interior coatings, paper, plastics, inks and footwear applications.",
//     uses: ["Interior coatings", "Paper", "Plastic film & masterbatch", "Inks & footwear"],
//     features: ["High whiteness and blue undertone", "Excellent performance in interior applications", "Technical and industrial grades available", "Suited to paint, plastic and ink systems"],
//   },
//     {
//   id: "titanium-dioxide-rutile",
//   label: "Titanium Dioxide Rutile",
//   icon: "atom",
//   tagline: "High-performance rutile TiO2 grades",
//   blurb: "Rutile titanium dioxide pigments offering superior opacity, durability and weather resistance – ideal for exterior paints, coatings, plastics, masterbatch and high-performance applications.",
//   uses: ["Exterior paints & coatings", "Plastic compounds & masterbatches", "Inks & road marking", "Industrial & specialty coatings"],
//   features: ["Excellent opacity and tinting strength", "Superior weatherability and durability", "Chloride & sulfate process grades", "Optimized for exterior and high-performance systems"],
// },
//   {
//     id: "pigment-powder",
//     label: "Pigment Powder",
//     icon: "layers",
//     tagline: "Organic & inorganic pigment powders",
//     blurb: "Organic and inorganic pigment powders including white pigments, organic colours and specialised titanium dioxide grades for plastics, coatings and industrial use.",
//     uses: ["Plastics & masterbatch", "Paints & coatings", "Inks", "Industrial colouration"],
//     features: ["Organic and inorganic options", "High tint strength and dispersibility", "Grades for plastics and coatings", "Consistent colour and processability"],
//   },
//   {
//     id: "carbon-black",
//     label: "Carbon Black Powder",
//     icon: "circles",
//     tagline: "Furnace & specialty carbon blacks",
//     blurb: "Carbon black grades for rubber, plastics, paints, inks and conductive applications – including Phillips, Cabot and Orion ranges.",
//     uses: ["Rubber compounding", "Plastics & masterbatch", "Paints & coatings", "Inks & conductive uses"],
//     features: ["Furnace and specialty grades", "Good dispersion and covering power", "Options for rubber, plastics and inks", "Low structure to high structure blacks"],
//   },
//   {
//     id: "chemical-powder",
//     label: "Chemical Powder",
//     icon: "flask",
//     tagline: "Specialty chemical & TiO2 powders",
//     blurb: "Specialty chemical powders and additional rutile titanium dioxide grades for coatings, plastics and industrial processing.",
//     uses: ["Coatings & paints", "Plastics", "Road marking", "Industrial processing"],
//     features: ["Rutile TiO2 and specialty grades", "High optical properties", "Good durability and dispersion", "Suitable for interior and exterior use"],
//   },
//   {
//     id: "solvent-dyes",
//     label: "Solvent Dyes",
//     icon: "flask",
//     tagline: "Solvent-soluble dye powders",
//     blurb: "Solvent dye powders for colouring organic solvents, hydrocarbon fuels, waxes, lubricants, plastics and related systems.",
//     uses: ["Organic solvents", "Hydrocarbon fuels & waxes", "Lubricants", "Plastics colouration"],
//     features: ["High purity solvent-soluble dyes", "Strong colour strength", "Suitable for fuels, waxes and plastics", "Range of red, orange, yellow and blue shades"],
//   },
//   {
//     id: "oxide-powder",
//     label: "Oxide Powder",
//     icon: "flask",
//     tagline: "Iron, zinc & chrome oxides",
//     blurb: "Red iron oxide, zinc oxide, chrome oxide and other metal oxide powders for pigments, catalysts, rubber and industrial formulations.",
//     uses: ["Pigments & colourants", "Rubber & plastics", "Catalysts", "Industrial formulations"],
//     features: ["Red, pink, green and zinc oxides", "High purity technical grades", "Used as pigments and catalysts", "Consistent particle size and colour"],
//   },
//   {
//     id: "cationic-dyes",
//     label: "Cationic Dyes",
//     icon: "flask",
//     tagline: "Cationic dye powders for textiles",
//     blurb: "Cationic dye powders for the textile industry – orange, blue, pink and red shades with strong colour yield.",
//     uses: ["Textile dyeing", "Acrylic fibres", "Specialty colouration"],
//     features: ["Bright shades for textiles", "Chemical grade powders", "Orange, blue, pink and red options", "Suitable for industrial dyeing processes"],
//   },

];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]));


const P = (slug, name, category, price = null, unit = null, image = null, images = null) => ({
  slug, name, category, price, unit, image, images,
});

const data = [
  P("tr92-venator-titanium-dioxide", "TR92 Venator Titanium Dioxide", "titanium-dioxide", 265, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  P("dupont-titanium-dioxide-r104", "Dupont Titanium Dioxide R104", "titanium-dioxide", 365, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  P("dupont-r902-titanium-dioxide", "Dupont R902 Titanium Dioxide", "titanium-dioxide", 360, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("r822-dawn-powder", "R822 Dawn Powder", "titanium-dioxide-rutile", 245, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("kmml-rc-822-titanium-dioxide", "Kmml Rc 822 Titanium Dioxide", "titanium-dioxide-rutile", 242, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("rutile-grade-titanium-dioxide", "Rutile Grade Titanium Dioxide", "titanium-dioxide-rutile", 225, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  P("tronox-tiona-826-titanium-dioxide", "TRONOX TiONA 826 Titanium Dioxide", "titanium-dioxide", 320, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("venator-tr-28-titanium-dioxide", "Venator TR-28 Titanium Dioxide", "titanium-dioxide", 265, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("kronos-2300-titanium-dioxide", "Kronos 2300 Titanium Dioxide", "titanium-dioxide", 290, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("tyr-588-titanium-dioxide", "TYR 588 Titanium Dioxide", "titanium-dioxide", 255, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("blr895-titanium-dioxide", "BLR895 Titanium Dioxide", "titanium-dioxide", 245, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("kmml-pg-800-titanium-dioxide-powder", "Kmml PG 800 Titanium Dioxide Powder", "titanium-dioxide", 250, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("r760-boom-rutile-titanium-dioxide-powder", "R760 BOOM Rutile Titanium Dioxide Powder", "titanium-dioxide", 225, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("silver-star-r-805-titanium-dioxide", "Silver Star R-805 Titanium Dioxide", "titanium-dioxide", 210, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("titanium-dioxide-blr-688-for-plastic", "Titanium Dioxide BLR-688 For Plastic", "titanium-dioxide", 220, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("boom-r-97-titanium-dioxide-rutile", "Boom R-97 Titanium Dioxide Rutile", "titanium-dioxide-rutile", 235, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("blr-698-titanium-dioxide-for-coatings", "BLR 698 Titanium Dioxide For Coatings", "titanium-dioxide", 230, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("r2195-shandong-dawn-powder", "R2195 Shandong Dawn Powder", "titanium-dioxide", 220, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("anatase-titanium-dioxide-powder", "Anatase Titanium Dioxide Powder", "titanium-dioxide", 375, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("kronos-2360-titanium-dioxide", "Kronos 2360 Titanium Dioxide", "titanium-dioxide", 280, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("titanium-dioxide-pf-200", "Titanium Dioxide PF 200", "titanium-dioxide", 250, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("tio2-rfc-5-titanium-dioxide", "TIO2 RFC-5 Titanium Dioxide", "titanium-dioxide", 265, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("kronos-2220-titanium-dioxide", "Kronos 2220 Titanium Dioxide", "titanium-dioxide", 290, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("kronos-1000-titanium-dioxide", "Kronos 1000 Titanium Dioxide", "titanium-dioxide", 260, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("cr-718-titanium-dioxide", "CR-718 Titanium Dioxide", "titanium-dioxide", 250, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("tr33-tikon-titanium-dioxide", "TR33 Tikon Titanium Dioxide", "titanium-dioxide", 235, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("dr-2588-inter-titanium-dioxide", "DR 2588 Inter Titanium Dioxide", "titanium-dioxide", 250, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("organic-pigment-powder", "Organic Pigment Powder", "pigment-powder", 550, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("blr-886-titanium-dioxide", "BLR 886 Titanium Dioxide", "pigment-powder", 240, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("blr996-titanium-dioxide", "BLR996 Titanium Dioxide", "pigment-powder", 215, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("tyr568-titanium-dioxide", "TYR568 Titanium Dioxide", "pigment-powder", 240, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("boom-a-105-titanium-dioxide", "Boom A-105 Titanium Dioxide", "pigment-powder", 252, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("boom-r-96-titanium-dioxide", "Boom R-96 Titanium Dioxide", "pigment-powder", 235, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("r93-boom-rutile-titanium-dioxide-powder", "R93 BOOM Rutile Titanium Dioxide Powder", "pigment-powder", 220, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("r818-bluestar-titanium-dioxide-rutile", "R818 Bluestar Titanium Dioxide Rutile", "pigment-powder", 215, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("sudarshan-1222-lemon-chrome-pigment", "Sudarshan 1222 Lemon Chrome Pigment", "pigment-powder", 230, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("red-pigment-powder", "Red Pigment Powder", "pigment-powder", 560, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("pearl-pigment-powder", "Pearl Pigment Powder", "pigment-powder", 660, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("prussian-blue-pigment", "Prussian Blue Pigment", "pigment-powder", 550, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("fluorescent-pigments-powder", "Fluorescent Pigments Powder", "pigment-powder", 367, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("middle-chrome-pigment", "Middle Chrome Pigment", "pigment-powder", 525, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("orange-pigment-powder", "Orange Pigment Powder", "pigment-powder", 570, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("sudarshan-203-orange-pigment", "Sudarshan 203 Orange Pigment", "pigment-powder", 620, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("sudarshan-565-red-pigment", "Sudarshan 565 Red Pigment", "pigment-powder", 520, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("sudarshan-sudafast-green-2730k-pigment-powder", "Sudarshan Sudafast Green 2730K Pigment Powder", "pigment-powder", 650, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("yellow-pigment-powder", "Yellow Pigment Powder", "pigment-powder", 856, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("lake-red-pigment", "Lake Red Pigment", "pigment-powder", 495, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("sudarshan-156-yellow-pigment", "Sudarshan 156 Yellow Pigment", "pigment-powder", 720, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("sudarshan-165-yellow-pigment", "Sudarshan 165 Yellow Pigment", "pigment-powder", 650, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("sudafast-blue-2633k-pigment-powder", "Sudafast Blue 2633K Pigment Powder", "pigment-powder", 565, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("philps-pp-1201-carbon-black", "PHILPS PP 1201 Carbon Black", "carbon-black", 148, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("cabot-250r-regal-carbon-black", "Cabot 250R Regal Carbon Black", "carbon-black", 200, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("cabot-carbon-black-monarch-800", "Cabot Carbon Black Monarch 800", "carbon-black", 250, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("cabot-monarch-1300-carbon-black", "Cabot Monarch 1300 Carbon Black", "carbon-black", 1200, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("carbon-black-cabot-regal-99r", "Carbon Black Cabot Regal 99R", "carbon-black", 350, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("printex-35-orion-carbon-black", "Printex 35 Orion Carbon Black", "carbon-black", 395, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("carbon-black-n220-phillips", "Carbon Black N220 Phillips", "carbon-black", 115, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("carbon-black-n550", "Carbon Black N550", "carbon-black", 100, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("phillips-carbon-black-n660", "Phillips Carbon Black N660", "carbon-black", 97, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("rutile-titanium-dioxide-powder", "Rutile Titanium Dioxide Powder", "chemical-powder", 220, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("tronox-cr828-rutile-titanium-dioxide-powder", "Tronox CR828 Rutile Titanium Dioxide Powder", "chemical-powder", 275, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("jinhai-r6618-rutile-titanium-dioxide", "Jinhai R6618 Rutile Titanium Dioxide", "chemical-powder", 205, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("r215-tioxhua-titanium-dioxide-rutile", "R215 Tioxhua Titanium Dioxide Rutile", "chemical-powder", 275, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("tr42-venator-titanium-dioxide", "TR42 Venator Titanium Dioxide", "chemical-powder", 260, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("titanium-dioxide-r6628-jinhai", "Titanium Dioxide R6628 Jinhai", "chemical-powder", 290, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("25kg-green-pigment-powder", "25Kg Green Pigment Powder", "chemical-powder", 575, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("alpha-blue-pigment-powder", "Alpha Blue Pigment Powder", "chemical-powder", 510, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("pda-1000-titanium-dioxide-anatase-grade", "PDA 1000 Titanium Dioxide Anatase Grade", "anatase-titanium", 182, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("r818-blue-star-titanium-dioxide", "R818 Blue Star Titanium Dioxide", "anatase-titanium", 220, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("opati-titanium-dioxide-anatase-grade", "Opati Titanium Dioxide Anatase Grade", "anatase-titanium", 178, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("cotiox-ka-100-white-titanium-dioxide-anatase", "Cotiox KA 100 White Titanium Dioxide Anatase", "anatase-titanium", 185, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("r878-blue-star-titanium-dioxide", "R878 Blue Star Titanium Dioxide", "anatase-titanium", 220, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("ajantox-shank-titanium-dioxide-anatase", "Ajantox SHANK Titanium Dioxide Anatase", "anatase-titanium", 180, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("b101-titanium-dioxide-anatase", "B101 Titanium Dioxide Anatase", "anatase-titanium", 182, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("red-iron-oxide-powder", "Red Iron Oxide Powder", "oxide-powder", 105, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("zinc-oxide-powder", "Zinc Oxide Powder", "oxide-powder", 180, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("pink-oxide-powder", "Pink Oxide Powder", "oxide-powder", 165, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("green-chrome-oxide-powder", "Green Chrome Oxide Powder", "oxide-powder", 525, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("navy-blue-solvent-dye-powder", "Navy Blue Solvent Dye Powder", "solvent-dyes", 2210, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("yellow-r-solvent-dye-powder", "Yellow R Solvent Dye Powder", "solvent-dyes", 1248, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("direct-orange-gls-solvent-dye-powder", "Direct Orange GLS Solvent Dye Powder", "solvent-dyes", 1648, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("fire-red-g-solvent-dye-powder", "Fire Red G Solvent Dye Powder", "solvent-dyes", 2258, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("direct-red-b-solvent-dye-powder", "Direct Red B Solvent Dye Powder", "solvent-dyes", 2100, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("orange-cationic-dye-powder", "Orange Cationic Dye Powder", "cationic-dyes", 2258, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("blue-cationic-dye-powder", "Blue Cationic Dye Powder", "cationic-dyes", 1757, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("pink-cationic-dye-powder", "Pink Cationic Dye Powder", "cationic-dyes", 2258, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("chti-r213-titanium-dioxide-rutile", "CHTI R213 Titanium Dioxide Rutile", "pigment-paste", 210, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("ultramarine-blue-pigments", "Ultramarine Blue Pigments", "pigment-paste", 340, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("sudharshan-2744-d-beta-blue-pigment", "Sudharshan 2744 D Beta Blue Pigment", "pigment-paste", 700, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("water-based-pigment-paste", "Water Based Pigment Paste", "pigment-paste", 450, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("mepco-aluminium-powder-7520", "Mepco Aluminium Powder 7520", "aluminum-powder", 540, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("mepco-aluminium-powder-7520-25kg", "Mepco Aluminium Powder 7520 25kg", "aluminum-powder", 630, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("aluminium-metal-powder", "Aluminium Metal Powder", "aluminum-powder", 540, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("mepco-aluminium-powder-7535-paste", "Mepco Aluminium Powder 7535 Paste", "aluminium-paste", 440, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("aluminium-paste-7512", "Aluminium Paste 7512", "aluminium-paste", 340, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("mepco-aluminium-paste-7535", "Mepco Aluminium Paste 7535", "aluminium-paste", 465, "Kg", "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("mepco-gold-powder-c3", "Mepco Gold Powder C3", "nano-powder", 1340, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("gold-powder-a3-mepco", "Gold Powder A3 Mepco", "nano-powder", 1220, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("mepco-gold-powder-o4", "Mepco Gold Powder O4", "nano-powder", null, null, "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("navy-blue-dye-ink-powder", "Navy Blue Dye Ink Powder", "dye-ink", 2258, "Kg", "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("red-dye-ink-powder", "Red Dye Ink Powder", "dye-ink", 2258, "Kg", "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("yellow-optical-brightener-powder", "Yellow Optical Brightener Powder", "optical-brightener", null, null, "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("green-optical-brightener-powder", "Green Optical Brightener Powder", "optical-brightener", null, null, "/guruji_images/tr92-venator-titanium-dioxide_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("b-301-lithopone-powder", "B 301 Lithopone Powder", "pearl-powder", null, null, "/guruji_images/dupont-titanium-dioxide-r104_vi_.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
  // P("white-pearl-powder", "White Pearl Powder", "pearl-powder", null, null, "/guruji_images/dupont-titanium-dioxide-r902_vi.png", ["/guruji_images/tr92-venator-titanium-dioxide_vi_.png","/guruji_images/dupont-titanium-dioxide-r104_vi_.png","/guruji_images/dupont-titanium-dioxide-r902_vi.png"]),
];




const IM_CONTENT = {
  "2360 titanium dixoide kronos": {
    description: "",
    specs: [{ "parameter": "CAS No", "value": "19855562" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Packaging Type", "value": "25 kg" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Color", "value": "White" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Paint", "Coatings"],
  },
  "25 kg anatase titanium dioxide": {
    description: "",
    specs: [{ "parameter": "CAS No", "value": "19855562" }, { "parameter": "Grade Standard", "value": "Analytical Grade" }, { "parameter": "Chemical Formula", "value": "TiO2" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Packaging Type", "value": "Barrel" }, { "parameter": "Usage/Application", "value": "Laboratory" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Laboratory"],
  },
  "25 kg rutile anatase titanium dioxide": {
    description: "",
    specs: [{ "parameter": "Grade Standard", "value": "Technical Grade" }, { "parameter": "Form", "value": "Granules" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }, { "parameter": "Color", "value": "White" }],
    applications: ["Paint", "Coatings"],
  },
  "25kg green pigment powder": {
    description: "",
    specs: [{ "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Color", "value": "Green" }, { "parameter": "Packaging Type", "value": "Bag" }, { "parameter": "Is It Eco Friendly", "value": "Yes" }, { "parameter": "Is it customized", "value": "Yes" }, { "parameter": "Country of Origin", "value": "Made in India" }, { "parameter": "Form", "value": "Granules" }],
    applications: [],
  },
  "50 kg white pigment powder": {
    description: "",
    specs: [{ "parameter": "Type", "value": "Organic" }, { "parameter": "Usage/Application", "value": "Industrial" }, { "parameter": "Packaging Type", "value": "Bag" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Product Type", "value": "White Pigment Powder" }, { "parameter": "Packaging Size", "value": "50 kg" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Industrial"],
  },
  "886 billions lomon powder": {
    description: "",
    specs: [{ "parameter": "Form", "value": "Powder" }, { "parameter": "Usage/Application", "value": "Laboratory" }, { "parameter": "Packaging Type", "value": "Bag" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Is It Eco Friendly", "value": "Yes" }, { "parameter": "Is it Customized", "value": "Yes" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Laboratory"],
  },
  "alpha blue pigment powder": {
    description: "Blue pigments are natural or synthetic materials, usually made from minerals and insoluble with water, used to make the blue colors in painting and other arts",
    specs: [{ "parameter": "Color", "value": "Blue" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Packaging Type", "value": "Packet" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Usage/Application", "value": "Laboratory" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Laboratory"],
  },
  "anatase titanium dioxide": {
    description: "",
    specs: [{ "parameter": "CAS No", "value": "19855562" }, { "parameter": "Grade Standard", "value": "Analytical Grade" }, { "parameter": "Chemical Formula", "value": "TiO2" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Packaging Type", "value": "Barrel" }, { "parameter": "Usage/Application", "value": "Laboratory" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Laboratory"],
  },
  "anatase titanium dioxide powder": {
    description: "",
    specs: [{ "parameter": "Grade Standard", "value": "Technical Grade" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Usage/Application", "value": "Laboratory" }, { "parameter": "Packaging Type", "value": "Barrell" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Is It Eco Friendly", "value": "No" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Laboratory"],
  },
  "blr 698 titanium dioxide for coatings": {
    description: "BLR-698 Pigment is a rutile Titanium Dioxide Pigment produced by sulphate process . It is recommended for a range of coatings applications .",
    specs: [{ "parameter": "Application", "value": "Masterbatch, Paint & Coating, Cosmetics, Plastics, Rubber, Ink" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Packaging Type", "value": "25kg paper bag" }, { "parameter": "Color", "value": "White" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }, { "parameter": "Country of Origin", "value": "Made in India" }, { "parameter": "Grade", "value": "Anatase" }, { "parameter": "Polymorph form", "value": "Rutile" }],
    applications: ["Masterbatch", "Paint", "Coating", "Cosmetics", "Plastics", "Rubber", "Ink", "Coatings"],
  },
  "blr 698 titanium dioxide for coatings 25 kg": {
    description: "BLR-698 Pigment is a rutile Titanium Dioxide Pigment produced by sulphate process . It is recommended for a range of coatings applications .",
    specs: [{ "parameter": "Application", "value": "Masterbatch, Paint & Coating, Cosmetics, Plastics, Rubber, Ink" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Packaging Type", "value": "25kg paper bag" }, { "parameter": "Color", "value": "White" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }, { "parameter": "Country of Origin", "value": "Made in India" }, { "parameter": "Grade", "value": "Anatase" }, { "parameter": "Polymorph form", "value": "Rutile" }],
    applications: ["Masterbatch", "Paint", "Coating", "Cosmetics", "Plastics", "Rubber", "Ink", "Coatings"],
  },
  "blr 886 titanium dioxide": {
    description: "BLR-886 pigment is a rutile titanium dioxide pigment for plastics, produced by the chloride process. It is designed to deliver bright, white color with excellent processability and lacing resistance. Recommended applications: Polyolefin masterbatch High temperature extrusion coatings & cast films Engineering plastics",
    specs: [{ "parameter": "Grade", "value": "Rutile" }, { "parameter": "Application", "value": "Paper" }, { "parameter": "Usage/Application", "value": "Plastics" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Packaging Type", "value": "25kg" }, { "parameter": "Color", "value": "White" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Paper", "Plastics"],
  },
  "blr108 titanium dioxide powder": {
    description: "",
    specs: [{ "parameter": "Usage/Application", "value": "paint&coating" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Product Type", "value": "tio2" }, { "parameter": "Packaging Type", "value": "pp bag" }, { "parameter": "Packaging Size", "value": "25 kg" }],
    applications: ["paint", "coating"],
  },
  "blr895 titanium dioxide": {
    description: "BLR-895 pigment is a coatings grade titanium dioxide pigment manufactured by the chloride process. it is recommended for a range of coatings application",
    specs: [{ "parameter": "Grade", "value": "Rutile" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Packaging Type", "value": "25kg paper bag" }, { "parameter": "Color", "value": "Blue" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }, { "parameter": "Country of Origin", "value": "Made in India" }, { "parameter": "Application", "value": "Masterbatch" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }],
    applications: ["Masterbatch", "Paint", "Coatings"],
  },
  "blr996 titanium dioxide": {
    description: "BILLIONS™ R-996 pigment is a zirconia and alumina treated rutile titanium dioxide pigment produced by the sulfate process. It is a highly durable, versatile pigment suitable for a wide range of applications. Careful control of the TiO2 particle size during the manufacturing process of BILLIONS™ R-996 pigment results in good brightness, high opacity and easy dispersibility.",
    specs: [{ "parameter": "Grade", "value": "Rutile" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Packaging Type", "value": "25kg paper bags" }, { "parameter": "Color", "value": "White" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }, { "parameter": "Country of Origin", "value": "Made in India" }, { "parameter": "Application", "value": "Masterbatch" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }],
    applications: ["Masterbatch", "Paint", "Coatings"],
  },
  "boom a 105 titanium dioxide": {
    description: "",
    specs: [{ "parameter": "Grade", "value": "Rutile" }, { "parameter": "Application", "value": "Paint & Coating, Plastics, Masterbatch" }, { "parameter": "Usage/Application", "value": "Plastics" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "Color", "value": "White" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }],
    applications: ["Paint", "Coating", "Plastics", "Masterbatch"],
  },
  "boom r 96 titanium dioxide": {
    description: "CAS No 19855562 Usage/Application Plastics Polymorph form Rutile Molecular Formula TiO2 Form Powder Color White Chloride process titanium dioxide rutile for plastic",
    specs: [{ "parameter": "CAS No", "value": "19855562" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Packaging Type", "value": "pp bag 25kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "Color", "value": "White" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Paint", "Coatings"],
  },
  "boom r 97 titanium dioxide rutile": {
    description: "BOOM R-97 titanium dioxide can show excellent tint reducing performance in the field of plastic.",
    specs: [{ "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Usage/Application", "value": "plastic/pvc" }, { "parameter": "Packaging Type", "value": "paper bag 25kg" }, { "parameter": "Appearance", "value": "WHITE" }, { "parameter": "Is It Eco Friendly", "value": "Yes" }],
    applications: ["plastic", "pvc"],
  },
  "cabot 250r carbor regal carbon black": {
    description: "Carbon Black​. Carbon blacks have electrically conductive properties. In electrostatic coatings,",
    specs: [{ "parameter": "Usage/Application", "value": "Paint" }, { "parameter": "Packaging Size", "value": "10 Kg" }, { "parameter": "Packaging Type", "value": "PAPER BAG" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Color", "value": "BLACK" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Paint"],
  },
  "cabot carbon black monarch 800": {
    description: "Carbon Black​. Carbon blacks have electrically conductive properties. In electrostatic coatings,",
    specs: [{ "parameter": "Usage/Application", "value": "Paint" }, { "parameter": "Packaging Size", "value": "10 Kg" }, { "parameter": "Packaging Type", "value": "PP BAG" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Color", "value": "BLACK" }, { "parameter": "Brand", "value": "CABOT" }],
    applications: ["Paint"],
  },
  "cabot monarch 1300 carbon black": {
    description: "",
    specs: [{ "parameter": "Usage/Application", "value": "Paint" }, { "parameter": "Packaging Size", "value": "10 Kg" }, { "parameter": "Packaging Type", "value": "PP BAG" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Color", "value": "BLACK" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Paint"],
  },
  "carbon black cabot regal 99r": {
    description: "Carbon Black​. Carbon blacks have electrically conductive properties. In electrostatic coatings,",
    specs: [{ "parameter": "Usage/Application", "value": "Paint" }, { "parameter": "Packaging Size", "value": "10 Kg" }, { "parameter": "Packaging Type", "value": "paper bag" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Color", "value": "black" }, { "parameter": "Brand", "value": "CABOT" }],
    applications: ["Paint"],
  },
  "carbon black n 220 phillips": {
    description: "Orient Black N220 is a hard particle furnace Carbon Black for a range of applications in - Elastomer industry - Plastic Industry",
    specs: [{ "parameter": "Usage/Application", "value": "Plastic" }, { "parameter": "Packaging Size", "value": "25 Kg" }, { "parameter": "Packaging Type", "value": "pp bag 25kg" }, { "parameter": "Form", "value": "Granules" }, { "parameter": "Color", "value": "black" }, { "parameter": "TYPE", "value": "CARBON BLACK POWDER" }],
    applications: ["Plastic"],
  },
  "carbon black n550": {
    description: "Carbon Black N550 Philips Carbon Black​. Carbon blacks have electrically conductive properties. In electrostatic coatings,",
    specs: [{ "parameter": "Usage/Application", "value": "Rubber" }, { "parameter": "Packaging Size", "value": "25 Kg" }, { "parameter": "Packaging Type", "value": "PP BAG" }, { "parameter": "Form", "value": "Granules" }, { "parameter": "Color", "value": "BLACK" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Rubber"],
  },
  "carbon black powder": {
    description: "Carbon Black​. Carbon blacks have electrically conductive properties. In electrostatic coatings,",
    specs: [{ "parameter": "Packaging Size", "value": "25 Kg" }, { "parameter": "Packaging Type", "value": "BAG" }, { "parameter": "Form", "value": "Granules" }, { "parameter": "Color", "value": "BLACK" }, { "parameter": "Country of Origin", "value": "Made in India" }, { "parameter": "Usage/Application", "value": "PLASTIC,PAINT AND RUBBER" }],
    applications: ["PLASTIC", "PAINT AND RUBBER"],
  },
  "cr 718 titanium dioxide": {
    description: "",
    specs: [{ "parameter": "Grade", "value": "Rutile" }, { "parameter": "Application", "value": "Paint & Coating, Ink, Masterbatch, Plastics, Cosmetics" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Packaging Type", "value": "25kg" }, { "parameter": "Color", "value": "White" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Paint", "Coating", "Ink", "Masterbatch", "Plastics", "Cosmetics", "Coatings"],
  },
  "dawn r 2195 titanium dioxide": {
    description: "We have attained wide reputation in the market by supplying Shandong Dawn Titanium Dioxide R 2195 Chemical. This mid range solvent is procured from the renowned brand Shandong Dawn, which is widely popular to formulate superior quality products for surface treatment. Here we have with us premium quality titanium dioxide that is widely used in interior and exterior wall latex paint, and industrial coatings",
    specs: [{ "parameter": "Grade", "value": "Rutile" }, { "parameter": "Application", "value": "Masterbatch, Cosmetics, Paint & Coating, Plastics" }, { "parameter": "Usage/Application", "value": "Plastics" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "CAS Number", "value": "1317-80-2" }, { "parameter": "Packaging Type", "value": "25Kg Paper bag" }, { "parameter": "Color", "value": "White" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Masterbatch", "Cosmetics", "Paint", "Coating", "Plastics"],
  },
  "doupont r 902 titanium dioxide": {
    description: "C.I.Number Ti-pure R-902+ Usage/Application paint.ink. CAS Number 1317-80-2 Form Powder Packaging Size 25 kg R-902+ is a titanium dioxide (TiO₂) pigment designed to work well in a variety of applications by balancing pigment performance with improved productivity for manufacturers.",
    specs: [{ "parameter": "C.I.Number", "value": "Ti-pure R-902+" }, { "parameter": "Usage/Application", "value": "paint.ink." }, { "parameter": "CAS Number", "value": "1317-80-2" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }],
    applications: ["paint.ink."],
  },
  "doupont r104 titanium dioxide": {
    description: "",
    specs: [{ "parameter": "Grade", "value": "Rutile" }, { "parameter": "Application", "value": "Plastics" }, { "parameter": "Usage/Application", "value": "Plastics" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "CAS No", "value": "19855562" }],
    applications: ["Plastics"],
  },
  "doupont r105 titanium dioxide": {
    description: "Application Plastics Usage/Application Plastics Form Powder Color White Packaging Size 25 kg CAS No 19855562 Grade Anatase Polymorph form Rutile R-105 titanium dioxide is a chloride-processed rutile TiO2 pigment designed for outdoor plastic applications such as PVC window profile applications and other exterior PVC products due to its combination of brightness, neutral undertone, and moderate tint strength.",
    specs: [{ "parameter": "Application", "value": "Plastics" }, { "parameter": "Usage/Application", "value": "Plastics" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Color", "value": "White" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "CAS No", "value": "19855562" }, { "parameter": "Grade", "value": "Anatase" }, { "parameter": "Polymorph form", "value": "Rutile" }],
    applications: ["Plastics"],
  },
  "dr 2588 inter titanium dioxide": {
    description: "",
    specs: [{ "parameter": "Grade", "value": "Rutile" }, { "parameter": "Application", "value": "Paint & Coating, Cosmetics, Rubber" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Packaging Type", "value": "25kg" }, { "parameter": "Color", "value": "White" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Paint", "Coating", "Cosmetics", "Rubber", "Coatings"],
  },
  "dupont r902 titanium dioxide": {
    description: "",
    specs: [{ "parameter": "Form", "value": "Powder" }, { "parameter": "Color", "value": "White" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Country of Origin", "value": "Made in India" }, { "parameter": "Grade", "value": "Anatase" }, { "parameter": "Polymorph form", "value": "Akaogite" }, { "parameter": "Application", "value": "Plastics" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }],
    applications: ["Plastics", "Paint", "Coatings"],
  },
  "dupont titanium dioxide r104": {
    description: "",
    specs: [{ "parameter": "Grade", "value": "Industrial Grade" }, { "parameter": "Application", "value": "Paint & Coating" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Polymorph form", "value": "Anatase" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Color", "value": "White" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Paint", "Coating"],
  },
  "fluorescent pigments powder": {
    description: "",
    specs: [{ "parameter": "Packaging Size", "value": "10 kg" }, { "parameter": "Packaging Type", "value": "Packet" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Is It Eco Friendly", "value": "Yes" }, { "parameter": "Is it Customized", "value": "Yes" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: [],
  },
  "green pigment powder": {
    description: "",
    specs: [{ "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Color", "value": "Green" }, { "parameter": "Packaging Type", "value": "Bag" }, { "parameter": "Is It Eco Friendly", "value": "Yes" }, { "parameter": "Is it customized", "value": "Yes" }, { "parameter": "Country of Origin", "value": "Made in India" }, { "parameter": "Form", "value": "Granules" }],
    applications: [],
  },
  "jinhai r6618 rutile titanium dioxide": {
    description: "Jinhai R 6618 Titanium Dioxide for coating, paint, cosmetics, roadmarking paint industries/ R6618(T) is a rutile titanium dioxide pigment produced by zirconium, aluminum inorganic and organic surface treated, designed to give average particle size distribution, good whiteness, high gloss, good dispersion, good hiding power and high weather resistance.",
    specs: [{ "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "CAS Number", "value": "13463-67-7" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Production", "value": "Tio2" }, { "parameter": "Application", "value": "Coating and Road Marking" }, { "parameter": "Brand", "value": "Shandong Jinhai" }, { "parameter": "State of Matter", "value": "Powder" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Coating and Road Marking"],
  },
  "kmml pg 800 titanium dioxide powder": {
    description: "KEMOX RC 800 PG + is a tailor made plastic grade rutile TiO2 pigment for heavily TiO2 loaded plastic masterbatches with increased filterability. It is a low oil absorption, medium durable multiphase alumina treated pigment produced by chloride process.",
    specs: [{ "parameter": "Grade", "value": "Anatase" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Polymorph form", "value": "Anatase" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "CAS No", "value": "19855562" }, { "parameter": "Application", "value": "Plastics" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }],
    applications: ["Plastics", "Paint", "Coatings"],
  },
  "kmml rc 808 titanium dioxide": {
    description: "",
    specs: [{ "parameter": "Grade", "value": "Rutile" }, { "parameter": "Application", "value": "Plastics, Masterbatch, Rubber, Cosmetics, Paint & Coating, Ink" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Packaging Type", "value": "HDPE bag" }, { "parameter": "Color", "value": "White" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Plastics", "Masterbatch", "Rubber", "Cosmetics", "Paint", "Coating", "Ink", "Coatings"],
  },
  "kmml rc 822 titanium dioxide": {
    description: "RC 822 is a silica alumina and organic treated titanium dioxide pigment produced by the chloride process. It has the highest degree of gloss and tint retention properties in exterior film applications. It is characterized by an optical balance of high initial gloss, ease of dispersion, opacifying power and exterior weathering properties.",
    specs: [{ "parameter": "Grade", "value": "Rutile" }, { "parameter": "Application", "value": "Paint & Coating" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }],
    applications: ["Paint", "Coating", "Coatings"],
  },
  "kronos 1000 titanium dioxide": {
    description: "",
    specs: [{ "parameter": "Grade", "value": "Rutile" }, { "parameter": "Application", "value": "Plastics, Ink, Paper, Masterbatch, Rubber, Cosmetics, Paint & Coating" }, { "parameter": "Usage/Application", "value": "Plastics" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Packaging Type", "value": "pp bags 25kg" }, { "parameter": "Color", "value": "White" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Plastics", "Ink", "Paper", "Masterbatch", "Rubber", "Cosmetics", "Paint", "Coating"],
  },
  "kronos 2220 titanium dioxide": {
    description: "",
    specs: [{ "parameter": "Grade", "value": "Rutile" }, { "parameter": "Application", "value": "Paint & Coating" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Packaging Type", "value": "25kg" }, { "parameter": "Color", "value": "White" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Paint", "Coating", "Coatings"],
  },
  "kronos 2300 titanium dioxide": {
    description: "",
    specs: [{ "parameter": "Application", "value": "Paint & Coating, Masterbatch, Plastics, Ink" }, { "parameter": "Usage/Application", "value": "Masterbatches" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Packaging Type", "value": "25kg" }, { "parameter": "Color", "value": "White" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Paint", "Coating", "Masterbatch", "Plastics", "Ink", "Masterbatches"],
  },
  "kronos 2360 titanium dioxide 25 kgs": {
    description: "",
    specs: [{ "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Packaging Type", "value": "LDPE" }, { "parameter": "Grade", "value": "TITANIUM DIOXIDE" }, { "parameter": "Appearance", "value": "WHITE" }],
    applications: [],
  },
  "kronos 2360 titanium dioxide 25 kgs bag 25 kg": {
    description: "",
    specs: [{ "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Packaging Type", "value": "LDPE" }, { "parameter": "Grade", "value": "TITANIUM DIOXIDE" }, { "parameter": "Appearance", "value": "WHITE" }],
    applications: [],
  },
  "kronos 2450 titanium dioxide": {
    description: "",
    specs: [{ "parameter": "Grade", "value": "Rutile" }, { "parameter": "Application", "value": "Cosmetics, Ink, Paint & Coating, Paper, Rubber, Masterbatch, Plastics" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Packaging Type", "value": "25kg" }, { "parameter": "Color", "value": "White" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Cosmetics", "Ink", "Paint", "Coating", "Paper", "Rubber", "Masterbatch", "Plastics"],
  },
  "lake red pigment": {
    description: "",
    specs: [{ "parameter": "Color", "value": "Red" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Packaging Type", "value": "Bag" }, { "parameter": "Form", "value": "Granules" }, { "parameter": "Usage/Application", "value": "Laboratory" }, { "parameter": "Is It Eco Friendly", "value": "Yes" }, { "parameter": "Is it Customized", "value": "Yes" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Laboratory"],
  },
  "middle chrome pigment": {
    description: "",
    specs: [{ "parameter": "Packaging Size", "value": "10 kg" }, { "parameter": "Usage/Application", "value": "Laboratory" }, { "parameter": "Purity", "value": "99%" }, { "parameter": "Form", "value": "Granules" }, { "parameter": "Shelf Life", "value": "Yes" }, { "parameter": "Is It Eco Friendly", "value": "Yes" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Laboratory"],
  },
  "n r 950 titanium dioxide": {
    description: "",
    specs: [{ "parameter": "CAS No", "value": "19855562" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "Color", "value": "White" }],
    applications: ["Paint", "Coatings"],
  },
  "orange pigment powder": {
    description: "",
    specs: [{ "parameter": "Packaging Size", "value": "10 kg" }, { "parameter": "Color", "value": "Orange" }, { "parameter": "Packaging Type", "value": "Bag" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Is It Eco Friendly", "value": "Yes" }, { "parameter": "Is it customized", "value": "Yes" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: [],
  },
  "organic pigment powder": {
    description: "",
    specs: [{ "parameter": "Type", "value": "Organic" }, { "parameter": "Color", "value": "Red" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Form", "value": "Granules" }, { "parameter": "Is It Eco Friendly", "value": "Yes" }, { "parameter": "Is it customized", "value": "Yes" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: [],
  },
  "pearl pigment powder": {
    description: "",
    specs: [{ "parameter": "Purity", "value": "99.90%" }, { "parameter": "Packaging Type", "value": "Packet" }, { "parameter": "Packaging Size", "value": "10 kg" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Is It Eco Friendly", "value": "Yes" }, { "parameter": "Is it customized", "value": "Yes" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: [],
  },
  "phillips carbon black n660": {
    description: "",
    specs: [{ "parameter": "Usage/Application", "value": "Rubber" }, { "parameter": "Form", "value": "Granules" }, { "parameter": "Packaging Size", "value": "25 Kg" }, { "parameter": "Color", "value": "black" }, { "parameter": "Packaging Type", "value": "paper bag" }, { "parameter": "Classification", "value": "CARBON BLACK" }],
    applications: ["Rubber"],
  },
  "philps pp 1201 carbon black": {
    description: "PP 1201 is a cost efficient black for coloration and covering power in a variety of mature applications , such as thinner multilayer films , engineering plastics , pipes & drip laterals where particle size of < 25nm is mandatory.It has got very low filterability index (Delta P) Which is required for fiber application . PP 1201 is a pelleted black and filled masterbatch that has good absorption , good Color , strength and good covering power. This product is commonly used where good weathering resistance and opacity is required . The Dispersibility of PP 1201 Depends on the equipment used and the Formulation.",
    specs: [{ "parameter": "Usage/Application", "value": "Paint" }, { "parameter": "Packaging Size", "value": "25 Kg" }, { "parameter": "Packaging Type", "value": "paper bag" }, { "parameter": "Form", "value": "Granules" }, { "parameter": "Color", "value": "Z black" }, { "parameter": "Ash Content", "value": "1.5%" }],
    applications: ["Paint"],
  },
  "printex 35 orion carbon black": {
    description: "PRINTEX® 35 (Powder) is a low structure, low color furnace carbon black used in offset links. It is highly suitable for heatset inks. A high concentration of this product can be used to obtain high gloss but without an adverse increase in the viscosity of the ink. Amorphous carbon. Used for sheetfed/letterpress, heatset, coldset, publication gravure inks, flexo and gravure inks.",
    specs: [{ "parameter": "Usage/Application", "value": "Paint" }, { "parameter": "Packaging Size", "value": "10 Kg" }, { "parameter": "Packaging Type", "value": "pp bag" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Color", "value": "Z black" }, { "parameter": "Classification", "value": "CARBON BLACK" }],
    applications: ["Paint"],
  },
  "prussian blue pigment": {
    description: "",
    specs: [{ "parameter": "Color", "value": "Blue" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Packaging Type", "value": "Packet" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Usage/Application", "value": "Laboratory" }, { "parameter": "Is It Eco Friendly", "value": "Yes" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Laboratory"],
  },
  "q9 pidilite pigment powder": {
    description: "",
    specs: [{ "parameter": "Color", "value": "pink" }, { "parameter": "Packaging Size", "value": "10 kg" }, { "parameter": "Usage/Application", "value": "Paint" }, { "parameter": "Packaging Type", "value": "Box" }, { "parameter": "Form", "value": "Granules" }, { "parameter": "Is It Eco Friendly", "value": "No" }, { "parameter": "Is it customized", "value": "No" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Paint"],
  },
  "r215 tioxhua titanium dioxide rutile": {
    description: "- Tioxhua R-215 is a rutile titanium dioxide pigment that has been created by the sulfate process. This product appears as a white powder with high hiding power, high dispersibility, and high weather resistance.",
    specs: [{ "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Usage/Application", "value": "coating" }, { "parameter": "CAS Number", "value": "1346367-7" }, { "parameter": "Packaging Type", "value": "paper bags" }],
    applications: ["coating"],
  },
  "r2195 shandong dawn powder": {
    description: "",
    specs: [{ "parameter": "Form", "value": "Powder" }, { "parameter": "Usage/Application", "value": "Cosmetics" }, { "parameter": "Packaging Type", "value": "Bag" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Is it Customized", "value": "No" }, { "parameter": "Country of Origin", "value": "Made in India" }, { "parameter": "Color", "value": "White" }],
    applications: ["Cosmetics"],
  },
  "r248 titanium dioxide powder": {
    description: "",
    specs: [{ "parameter": "CAS No", "value": "19855562" }, { "parameter": "Usage/Application", "value": "Plastics" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "CAS Number", "value": "1985556-2" }, { "parameter": "Packaging Type", "value": "paper bag" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Color", "value": "White" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Plastics"],
  },
  "r6658 titanium dioxide rutile": {
    description: "R6658 is a rutile titanium dioxide pigment , This is produced by aluminum inorganic and organic surface treated, designed to give average particle size distribution, blue undertone, good dispersion, low volatility, low oil absorption, excellent anti-yellowing and process rheological properties .",
    specs: [{ "parameter": "Form", "value": "Powder" }, { "parameter": "Product Type", "value": "Tio2" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Usage/Application", "value": "Plastics" }, { "parameter": "Packaging Type", "value": "Paper Bag" }, { "parameter": "Shade", "value": "White" }],
    applications: ["Plastics"],
  },
  "r730 boom rutile titanium dioxide": {
    description: "",
    specs: [{ "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Application", "value": "paint&coating" }, { "parameter": "Brand", "value": "BOOM" }, { "parameter": "State of Matter", "value": "china" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["paint", "coating"],
  },
  "r760 boom rutile titanium dioxide powder": {
    description: "BOOM R-760 TiO2 is Zirconium and Alumina coated Rutile Titanium Dioxide Pigment. Weadopt professional technology of Hydrolysis, calcination and special surface treatment. It isan universal grdae which has Good Whiteness Easy dispersion, low oil absorption, and hightint-reducing power.",
    specs: [{ "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Usage/Application", "value": "paint/ink" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Application", "value": "Tio2" }, { "parameter": "Brand", "value": "boom" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["paint", "ink", "Tio2"],
  },
  "r818 bluestar titanium dioxide rutile": {
    description: "Bluestar R 818 is general purpose grade widely used in coating, ink, profile, mastbatch, paper, roadmarking paint etc.",
    specs: [{ "parameter": "CAS No", "value": "19855562" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Packaging Type", "value": "HDPE Bag Packing" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Color", "value": "White" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Paint", "Coatings"],
  },
  "r822 dawn powder": {
    description: "",
    specs: [{ "parameter": "Grade", "value": "Anatase" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Type", "value": "Bag" }, { "parameter": "Color", "value": "White" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }, { "parameter": "Country of Origin", "value": "Made in India" }, { "parameter": "Application", "value": "Plastics" }, { "parameter": "Usage/Application", "value": "Cosmetic" }],
    applications: ["Plastics", "Cosmetic"],
  },
  "r93 boom rutile titanium dioxide powder": {
    description: "BOOM R-93 TiO2 is coated with Alumina treatment Rutile Titanium Dioxide. Its hydrolysis and calcination are specially designed and controlled, After fine grinding, It has the characteristics of fine particle size with high hiding Power, easy processing, yellowing resistance and other characteristics.",
    specs: [{ "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Usage/Application", "value": "pvc/masterbatch" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Application", "value": "Tio2" }, { "parameter": "Brand", "value": "boom" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["pvc", "masterbatch", "Tio2"],
  },
  "red pigment powder": {
    description: "",
    specs: [{ "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Color", "value": "Red" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Usage/Application", "value": "Used For Adding Color To Many Products" }, { "parameter": "Packaging Type", "value": "Loose" }, { "parameter": "Grade", "value": "Technical Grade" }, { "parameter": "Shelf Life", "value": "1 Years" }],
    applications: ["Used For Adding Color To Many Products"],
  },
  "regal 330 r carbon black": {
    description: "REGAL® 330R pigment black is a low structure specialty black pigment designed to impart high gloss and very good color strength in lithographic gloss inks.",
    specs: [{ "parameter": "Packaging Size", "value": "20 kg" }, { "parameter": "Usage/Application", "value": "Paint" }, { "parameter": "Brand", "value": "CABOT" }, { "parameter": "Country of Origin", "value": "Made in India" }, { "parameter": "Minimum Order Quantity", "value": "500 kg" }],
    applications: ["Paint"],
  },
  "rutile anatase titanium dioxide": {
    description: "",
    specs: [{ "parameter": "Grade Standard", "value": "Technical Grade" }, { "parameter": "Form", "value": "Granules" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }, { "parameter": "Color", "value": "White" }],
    applications: ["Paint", "Coatings"],
  },
  "rutile grade titanium dioxide": {
    description: "",
    specs: [{ "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Usage/Application", "value": "Laboratory" }, { "parameter": "Packaging Type", "value": "Bag" }, { "parameter": "Is it Customized", "value": "No" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Laboratory"],
  },
  "rutile titanium dioxide powder": {
    description: "",
    specs: [{ "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Usage/Application", "value": "Laboratory" }, { "parameter": "Packaging Type", "value": "Bag" }, { "parameter": "Form", "value": "Granules" }, { "parameter": "Is It Eco Friendly", "value": "Yes" }, { "parameter": "Is it Customized", "value": "Yes" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Laboratory"],
  },
  "silver star r 805 titanium dioxide": {
    description: "",
    specs: [{ "parameter": "Usage/Application", "value": "plastics" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Product Type", "value": "Tio2" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Packaging Type", "value": "25kg" }, { "parameter": "Shade", "value": "white" }],
    applications: ["plastics"],
  },
  "sudafast blue 2633k pigment powder 20 kg": {
    description: "Type Inorganic Color Blue Packaging Size 20 Brand SUDHARSAN Packaging Type PP BAG Form Powder No. 1 quality Blue pigments are natural or synthetic materials, usually made from minerals and insoluble with water, used to make the blue colors in painting and other arts. The raw material of the earliest blue pigment was lapis lazuli from mines in Afghanistan, that was refined into the pigment ultramarine.",
    specs: [{ "parameter": "Type", "value": "Inorganic" }, { "parameter": "Color", "value": "Blue" }, { "parameter": "Packaging Size", "value": "20" }, { "parameter": "Brand", "value": "SUDHARSAN" }, { "parameter": "Packaging Type", "value": "PP BAG" }, { "parameter": "Form", "value": "Powder" }],
    applications: [],
  },
  "sudarshan 1222 lemon chrome pigment": {
    description: "A high quality range of medium performance organic pigments, suitable for your every colouration requirement.",
    specs: [{ "parameter": "Purity", "value": "100%" }, { "parameter": "Color", "value": "LEMON" }, { "parameter": "Packaging Type", "value": "BAG" }, { "parameter": "Packaging Size", "value": "50 kg" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: [],
  },
  "sudarshan 156 yellow pigment": {
    description: "Purity Greater than 99% Brand SUDARSHAN Color Red Packaging Size 50 kg Packaging Type BAG Form Powder A high quality range of medium performance organic pigments, suitable for your every colouration requirement.",
    specs: [{ "parameter": "Purity", "value": "Greater than 99%" }, { "parameter": "Brand", "value": "SUDARSHAN" }, { "parameter": "Color", "value": "Red" }, { "parameter": "Packaging Size", "value": "50 kg" }, { "parameter": "Packaging Type", "value": "BAG" }, { "parameter": "Form", "value": "Powder" }],
    applications: [],
  },
  "sudarshan 165 yellow pigment": {
    description: "Purity Greater than 99% Pigment Type Organic Color Yellow Shade Golden Yellow Application Rubber, Coating, Plastic, Ink, Paint Color Index PY 12 Light Fastness 7–8 Heat Stability 240°C Form Powder Brand SUDARSHAN Packaging Size 50 kg A high quality range of medium performance organic pigments, suitable for your every colouration requirement.",
    specs: [{ "parameter": "Purity", "value": "Greater than 99%" }, { "parameter": "Pigment Type", "value": "Organic" }, { "parameter": "Color", "value": "Yellow" }, { "parameter": "Shade", "value": "Golden Yellow" }, { "parameter": "Application", "value": "Rubber, Coating, Plastic, Ink, Paint" }, { "parameter": "Color Index", "value": "PY 12" }, { "parameter": "Light Fastness", "value": "7–8" }, { "parameter": "Heat Stability", "value": "240°C" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Brand", "value": "SUDARSHAN" }, { "parameter": "Packaging Size", "value": "50 kg" }],
    applications: ["Rubber", "Coating", "Plastic", "Ink", "Paint"],
  },
  "sudarshan 165 yellow pigment bag": {
    description: "Purity Greater than 99% Pigment Type Organic Color Yellow Shade Golden Yellow Application Rubber, Coating, Plastic, Ink, Paint Color Index PY 12 Light Fastness 7–8 Heat Stability 240°C Form Powder Brand SUDARSHAN Packaging Size 50 kg A high quality range of medium performance organic pigments, suitable for your every colouration requirement.",
    specs: [{ "parameter": "Purity", "value": "Greater than 99%" }, { "parameter": "Pigment Type", "value": "Organic" }, { "parameter": "Color", "value": "Yellow" }, { "parameter": "Shade", "value": "Golden Yellow" }, { "parameter": "Application", "value": "Rubber, Coating, Plastic, Ink, Paint" }, { "parameter": "Color Index", "value": "PY 12" }, { "parameter": "Light Fastness", "value": "7–8" }, { "parameter": "Heat Stability", "value": "240°C" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Brand", "value": "SUDARSHAN" }, { "parameter": "Packaging Size", "value": "50 kg" }],
    applications: ["Rubber", "Coating", "Plastic", "Ink", "Paint"],
  },
  "sudarshan 203 orange pigment": {
    description: "A high quality range of medium performance organic pigments, suitable for your every colouration requirement.",
    specs: [{ "parameter": "Packaging Size", "value": "50 kg" }, { "parameter": "Packaging Type", "value": "BAG" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Commercial Name", "value": "SUDARSHAN" }, { "parameter": "CAS Number", "value": "A101" }],
    applications: [],
  },
  "sudarshan 507k pigment red 53 1 20": {
    description: "A high quality range of medium performance organic pigments, suitable for your every colouration requirement.",
    specs: [{ "parameter": "Form", "value": "Powder" }, { "parameter": "Usage/Application", "value": "Plastic" }, { "parameter": "Brand", "value": "SUDARSHAN" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Packaging Type", "value": "Bag" }],
    applications: ["Plastic"],
  },
  "sudarshan 507k pigment red 53 1 bag 20": {
    description: "A high quality range of medium performance organic pigments, suitable for your every colouration requirement.",
    specs: [{ "parameter": "Form", "value": "Powder" }, { "parameter": "Usage/Application", "value": "Plastic" }, { "parameter": "Brand", "value": "SUDARSHAN" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Packaging Type", "value": "Bag" }],
    applications: ["Plastic"],
  },
  "sudarshan 565 red pigment 20 kg": {
    description: "A high quality range of medium performance organic pigments, suitable for your every colouration requirement.",
    specs: [{ "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Color", "value": "Red" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Usage/Application", "value": "Plastic Fibre" }, { "parameter": "Type", "value": "Solvent based" }, { "parameter": "Brand", "value": "SUDHAFAST" }],
    applications: ["Plastic Fibre"],
  },
  "sudarshan chemicals sudafast green 2724 bags 20 kg": {
    description: "Type Organic Brand SUDARSHAN Color Blue Packaging Size 10 kg Form Powder Pigment Green 2724 Guruji Colors Enterprises is a distinguished Wholesaler, Retailer and Trader offering an enormous consignment of Yellow Color Pigment Powder, Orange Color Pigment Powder etc.",
    specs: [{ "parameter": "Type", "value": "Organic" }, { "parameter": "Brand", "value": "SUDARSHAN" }, { "parameter": "Color", "value": "Blue" }, { "parameter": "Packaging Size", "value": "10 kg" }, { "parameter": "Form", "value": "Powder" }],
    applications: [],
  },
  "sudarshan pigment powders": {
    description: "Type Organic Brand SUDHAFAST Color Blue Packaging Size 10 kg Form Powder A high quality range of medium performance organic pigments, suitable for your every colouration requirement.",
    specs: [{ "parameter": "Type", "value": "Organic" }, { "parameter": "Brand", "value": "SUDHAFAST" }, { "parameter": "Color", "value": "Blue" }, { "parameter": "Packaging Size", "value": "10 kg" }, { "parameter": "Form", "value": "Powder" }],
    applications: [],
  },
  "sudarshan sudafast green 2730k pigment powder 20 kg": {
    description: "Sudafast Green 2730K is a yellowish green phthalocyanine pigment. It offers good dispersion and is suitable for use in a wide range of polymer systems.",
    specs: [{ "parameter": "Form", "value": "Powder" }, { "parameter": "Brand", "value": "SUDARSHAN" }, { "parameter": "Color", "value": "Red" }, { "parameter": "Packaging Type", "value": "BAG" }, { "parameter": "Packaging Size", "value": "50 kg" }],
    applications: [],
  },
  "sudarshan sudafast green 2730k pigment powder bag 20 kg": {
    description: "Sudafast Green 2730K is a yellowish green phthalocyanine pigment. It offers good dispersion and is suitable for use in a wide range of polymer systems.",
    specs: [{ "parameter": "Form", "value": "Powder" }, { "parameter": "Brand", "value": "SUDARSHAN" }, { "parameter": "Color", "value": "Red" }, { "parameter": "Packaging Type", "value": "BAG" }, { "parameter": "Packaging Size", "value": "50 kg" }],
    applications: [],
  },
  "sudharshan 1322 middle chrome pigment": {
    description: "Brand SUDARSHAN Purity 100% C.I.Number A101 Product Type POWDER Form Powder Country of Origin Made in India A high quality range of medium performance organic pigments, suitable for your every colouration requirement.",
    specs: [{ "parameter": "Brand", "value": "SUDARSHAN" }, { "parameter": "Purity", "value": "100%" }, { "parameter": "C.I.Number", "value": "A101" }, { "parameter": "Product Type", "value": "POWDER" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: [],
  },
  "tio2 rfc 5 titanium dioxide": {
    description: "",
    specs: [{ "parameter": "CAS No", "value": "19855562" }, { "parameter": "Usage/Application", "value": "Plastics" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "Color", "value": "White" }],
    applications: ["Plastics"],
  },
  "titanium dioxide anatase": {
    description: "",
    specs: [{ "parameter": "Grade Standard", "value": "Analytical Grade" }, { "parameter": "Chemical Formula", "value": "TiO2" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Packaging Type", "value": "Barrel" }, { "parameter": "Is it Customized", "value": "No" }, { "parameter": "Usage/Application", "value": "Laboratory" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Laboratory"],
  },
  "titanium dioxide for plastic blr 688 25kg compound paper bags 25 kg": {
    description: "",
    specs: [{ "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Purity %", "value": "99.99%" }, { "parameter": "Application", "value": "plastic" }, { "parameter": "Brand", "value": "lemon" }, { "parameter": "State of Matter", "value": "powder" }],
    applications: ["plastic"],
  },
  "titanium dioxide for plastic blr 688 compound paper bags": {
    description: "",
    specs: [{ "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Purity %", "value": "99.99%" }, { "parameter": "Application", "value": "plastic" }, { "parameter": "Brand", "value": "lemon" }, { "parameter": "State of Matter", "value": "powder" }],
    applications: ["plastic"],
  },
  "titanium dioxide pf 200": {
    description: "",
    specs: [{ "parameter": "CAS No", "value": "19855562" }, { "parameter": "Usage/Application", "value": "Cosmetic" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Color", "value": "White" }, { "parameter": "Is It Eco Friendly", "value": "Yes" }, { "parameter": "Is it Customized", "value": "Yes" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Cosmetic"],
  },
  "titanium dioxide r6628 jinhai": {
    description: "R6628 is a rutile titanium dioxide pigment produced by silicon, aluminum inorganic and organic surface treated, designed to give the good whiteness, excellent glossiness, high tinting strength, super weather resistance and dispersability .",
    specs: [{ "parameter": "CAS No", "value": "19855562" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "Color", "value": "Blue" }],
    applications: ["Paint", "Coatings"],
  },
  "tr 36 tikon titanium dioxide": {
    description: "",
    specs: [{ "parameter": "CAS No", "value": "19855562" }, { "parameter": "Usage/Application", "value": "Plastics" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Packaging Type", "value": "25kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "Color", "value": "White" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Plastics"],
  },
  "tr0nox 228 titanium dioxide": {
    description: "",
    specs: [{ "parameter": "Grade", "value": "Rutile" }, { "parameter": "Application", "value": "Masterbatch, Ink, Plastics, Paint & Coating" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "Color", "value": "Blue" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }],
    applications: ["Masterbatch", "Ink", "Plastics", "Paint", "Coating", "Coatings"],
  },
  "tr33 tikon titanium dioxide": {
    description: "",
    specs: [{ "parameter": "Grade", "value": "Rutile" }, { "parameter": "Application", "value": "Rubber, Paint & Coating, Cosmetics, Plastics, Masterbatch, Ink" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Packaging Type", "value": "HDPE bag" }, { "parameter": "Color", "value": "White" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Rubber", "Paint", "Coating", "Cosmetics", "Plastics", "Masterbatch", "Ink", "Coatings"],
  },
  "tr42 venator titanium dioxide": {
    description: "",
    specs: [{ "parameter": "CAS No", "value": "19855562" }, { "parameter": "Usage/Application", "value": "Plastics" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }],
    applications: ["Plastics"],
  },
  "tr92 venator titanium dioxide": {
    description: "TIOXIDE® TR92 pigment is a multipurpose grade of titanium dioxide which has been designed to give optimum properties over the widest possible range of applications in many industries, such as coatings, plastics, inks and paper. It wets and disperses readily in a very broad range of aqueous and solvent based coatings. The grade is known for its high opacity, excellent colour and multifunctionality",
    specs: [{ "parameter": "Form", "value": "Powder" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Packaging Type", "value": "HDPE bag" }, { "parameter": "Color", "value": "Blue" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }, { "parameter": "Country of Origin", "value": "Made in India" }, { "parameter": "Grade", "value": "Anatase" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "Application", "value": "Masterbatch" }, { "parameter": "Usage/Application", "value": "Plastics" }],
    applications: ["Masterbatch", "Plastics"],
  },
  "tronox cr828 rutile titanium dioxide powder": {
    description: "Tronox CR-828 Rutile Titanium Dioxide is a universal product with the highest optical properties and good durability for interior and exterior applications. Tronox® CR-828 provides high gloss, excellent opacity and tint strength, and a clean undertone. The information herein is believed to be reliable.",
    specs: [{ "parameter": "Usage/Application", "value": "PAINT&COATING" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Product Type", "value": "Tio2" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Packaging Type", "value": "25kg" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Shade", "value": "white" }],
    applications: ["PAINT", "COATING"],
  },
  "tronox tiona 826 titanium dioxide": {
    description: "TiONA® 826 is a high performance, multipurpose chloride-process rutile titanium dioxide pigment designed to provide an exceptional combination of ease of dispersion, superior optical properties and very high durability in a wide range of coatings applications. The combination of high tint strength and very high durability of this product makes it also an excellent choice for plastics applications.",
    specs: [{ "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Usage/Application", "value": "PAINT/INKS/" }, { "parameter": "Packaging Type", "value": "25KG" }, { "parameter": "Appearance", "value": "WHITE" }],
    applications: ["PAINT", "INKS"],
  },
  "tronox tiona 826 titanium dioxide paper bag 25 kg": {
    description: "TiONA® 826 is a high performance, multipurpose chloride-process rutile titanium dioxide pigment designed to provide an exceptional combination of ease of dispersion, superior optical properties and very high durability in a wide range of coatings applications. The combination of high tint strength and very high durability of this product makes it also an excellent choice for plastics applications.",
    specs: [{ "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Usage/Application", "value": "PAINT/INKS/" }, { "parameter": "Packaging Type", "value": "25KG" }, { "parameter": "Appearance", "value": "WHITE" }],
    applications: ["PAINT", "INKS"],
  },
  "tyr 588 titanium dioxide": {
    description: "TYR-588 is a multi-purpose titanium dioxide (TiO2) pigment produced by the chloride process and coated with Al2O3, ZrO2 and special organic surface treatment. TYR-588 is designed for formulators searching for a single grade of TiO2 with performance covering a wide range of applications: water and solvent-based-paint, inks, paper and plastics.",
    specs: [{ "parameter": "Grade", "value": "Rutile" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Packaging Type", "value": "PP BAG" }, { "parameter": "Color", "value": "Blue" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }, { "parameter": "Country of Origin", "value": "Made in India" }, { "parameter": "Application", "value": "Masterbatch" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }],
    applications: ["Masterbatch", "Paint", "Coatings"],
  },
  "tyr568 titanium dioxide": {
    description: "TYR-568 is a general-purpose rutile titanium dioxide pigment manufactured by the chloride process and coated with Al2O3 and special organic surface treatment. TYR-568 is specifically designed to show high processing performance where high concentrations of pigment are required in thermoplastic masterbatches",
    specs: [{ "parameter": "Application", "value": "Tio2" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Usage/Application", "value": "plastics" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Tio2", "plastics"],
  },
  "venator tr 28 titanium dioxide": {
    description: "",
    specs: [{ "parameter": "Grade", "value": "Rutile" }, { "parameter": "Application", "value": "Cosmetics, Paper, Masterbatch, Ink, Rubber, Paint & Coating, Plastics" }, { "parameter": "Usage/Application", "value": "Paint & Coatings" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Polymorph form", "value": "Rutile" }, { "parameter": "CAS Number", "value": "19855-56-2" }, { "parameter": "Packaging Type", "value": "25kg" }, { "parameter": "Color", "value": "White" }, { "parameter": "Packaging Size", "value": "25 kg" }, { "parameter": "Molecular Formula", "value": "TiO2" }, { "parameter": "CAS No", "value": "19855562" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Cosmetics", "Paper", "Masterbatch", "Ink", "Rubber", "Paint", "Coating", "Plastics"],
  },
  "white pigment powder": {
    description: "",
    specs: [{ "parameter": "Usage/Application", "value": "Industrial" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Product Type", "value": "White Pigment Powder" }, { "parameter": "Packaging Size", "value": "50 kg" }, { "parameter": "Packaging Type", "value": "Bag" }, { "parameter": "Country of Origin", "value": "Made in India" }],
    applications: ["Industrial"],
  },
  "yellow pigment powder": {
    description: "",
    specs: [{ "parameter": "Purity", "value": "Greater than 99%" }, { "parameter": "Color", "value": "Yellow" }, { "parameter": "Form", "value": "Powder" }, { "parameter": "Packaging Type", "value": "Loose" }, { "parameter": "Usage/Application", "value": "Used For Adding Color To Many Products" }, { "parameter": "Grade", "value": "Technical Grade" }, { "parameter": "Shelf Life", "value": "1 Years" }],
    applications: ["Used For Adding Color To Many Products"],
  },
};

const imageCandidates = (url) => {
  if (!url) return [];
  if (/-125x125\.[a-z]+$/i.test(url)) {
    return [url.replace("-125x125.", "-500x500."), url.replace("-125x125.", "-250x250."), url];
  }
  return [url];
};

const listFormat = (items) => items.map((s) => s.toLowerCase()).join(", ");

export function formatPrice(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

function normKey(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

/** Look up IndiaMart-scraped content for a product name */
function getImContent(name, slug) {
  const keys = [normKey(name), normKey((slug || "").replace(/-/g, " "))];
  for (const k of keys) {
    if (k && IM_CONTENT[k]) return IM_CONTENT[k];
  }
  // fuzzy: try contains match on longer keys
  const nk = normKey(name);
  let best = null;
  let bestScore = 0;
  for (const [k, v] of Object.entries(IM_CONTENT)) {
    if (!nk || !k) continue;
    if (nk.includes(k) || k.includes(nk)) {
      const score = Math.min(nk.length, k.length);
      if (score > bestScore) {
        bestScore = score;
        best = v;
      }
    }
  }
  return best;
}

/** Features derived only from IndiaMart description sentences */
function featuresFromDescription(desc) {
  if (!desc) return [];
  return desc
    .split(/(?<=[.])\s+/)
    .map((s) => s.trim().replace(/\.$/, ""))
    .filter((s) => s.length > 25 && s.length < 180)
    .slice(0, 5);
}

const build = (row) => {
  const cat = categoryById[row.category];
  const im = getImContent(row.name, row.slug) || {};
  const fallbacks = imageCandidates(row.image);
  const images = row.images?.length ? row.images : fallbacks.slice(0, 1);
  const hasPrice = typeof row.price === "number";
  const showPrice = SHOW_PRICES && hasPrice;

  // --- Description / overview from IndiaMart only ---
  const imDescription = (im.description || "").trim();
  const summary = imDescription
    ? imDescription.slice(0, 220) + (imDescription.length > 220 ? "…" : "")
    : `${row.name} – industrial ${cat?.label?.toLowerCase() ?? "product"} supplied by Vaibhav International. Contact us for details.`;

  const overview = imDescription
    ? imDescription
    : `${cat.blurb} Ask our team for the latest technical information and availability for ${row.name}.`;

  const about = imDescription
    ? `${row.name} is listed in our ${cat.label.toLowerCase()} range. ${imDescription}`
    : `${row.name} belongs to our ${cat.label.toLowerCase()} range. ${cat.tagline}. Vaibhav International supplies industrial pigments, dyes and chemical powders from New Delhi.`;

  const uses =
    im.applications && im.applications.length
      ? im.applications
      : cat.uses.slice();

  // --- Features from IndiaMart description only (no invented traits) ---
  const features = featuresFromDescription(imDescription);

  // --- Specifications: IndiaMart table + price/supplier ---
  const imSpecs = (im.specs || []).filter(
    (s) => s.parameter && s.value && !/price|brochure/i.test(s.parameter)
  );

  const specifications = [
    { parameter: "Product", value: row.name },
    { parameter: "Category", value: cat.label },
    ...imSpecs.map((s) => ({ parameter: s.parameter, value: s.value })),
    ...(showPrice
      ? [
        {
          parameter: "Indicative price",
          value: `${formatPrice(row.price)} / ${row.unit}`,
        },
        { parameter: "Sold per", value: row.unit },
      ]
      : [
        {
          parameter: "Price & availability",
          value: "On request – contact our team",
        },
      ]),
    {
      parameter: "Supplied by",
      value: "Vaibhav International, New Delhi",
    },
  ];

  // dedupe specification parameters (keep first)
  const seenParam = new Set();
  const dedupedSpecs = [];
  for (const s of specifications) {
    const k = s.parameter.toLowerCase();
    if (seenParam.has(k)) continue;
    seenParam.add(k);
    dedupedSpecs.push(s);
  }

  const supply = [
    {
      parameter: "Order quantity",
      value: "Share your required quantity for a firm quote",
    },
    {
      parameter: "Delivery",
      value: "Provide delivery location for timelines and freight",
    },
    {
      parameter: "Documents",
      value: "TDS / COA available on request where applicable",
    },
    {
      parameter: "Samples",
      value: "Sample options can be discussed with the sales team",
    },
  ];

  const faqs = [
    {
      q: `How do I get a quote for ${row.name}?`,
      a: "Share your required quantity, packing preference and delivery location. We will respond with current pricing and availability.",
    },
    {
      q: "Can I get a technical data sheet or sample?",
      a: "Yes. Tell us your application and we will share available technical information and discuss sample options.",
    },
    ...(showPrice
      ? [
        {
          q: "Is the listed price final?",
          a: "The price is indicative and may vary with quantity, packing, grade and market conditions. Ask us for a confirmed quote.",
        },
      ]
      : [
        {
          q: "Why is price not shown?",
          a: "Pricing depends on grade, quantity and market conditions. Send your requirement for a current quote.",
        },
      ]),
    {
      q: `What is ${row.name} typically used for?`,
      a:
        uses.length > 0
          ? `According to listed applications: ${listFormat(uses)}.`
          : `Typical uses in this category include ${listFormat(cat.uses)}.`,
    },
    {
      q: "What packing and MOQ can I expect?",
      a: "Most powders are supplied in standard industrial bags (often 25 kg). MOQ and packing can be confirmed with your enquiry.",
    },
    {
      q: "Do you deliver across India?",
      a: "Yes. Provide your pin code or city and we will confirm dispatch mode and expected delivery timelines.",
    },
  ];

  return {
    id: row.slug,
    slug: row.slug,
    name: row.name,
    category: row.category,
    categoryLabel: cat.label,
    categoryTagline: cat.tagline,
    price: showPrice ? row.price : null,
    priceUnit: row.unit,
    images,
    imageFallbacks: fallbacks,
    image: images[0] || row.image || null,
    ogImage: row.image || images[0] || null,
    summary,
    overview,
    about,
    uses,
    features,
    specifications: dedupedSpecs,
    supply,
    faqs,
    source: "indiamart",
    sourceUrl: "https://www.gurujicolours.com/",
  };
};

const order = Object.fromEntries(categories.map((c, i) => [c.id, i]));

export const products = data
  .filter((row) => categoryById[row.category])
  .map(build)
  .sort(
    (a, b) =>
      order[a.category] - order[b.category] ||
      Number(Boolean(b.image)) - Number(Boolean(a.image))
  );

export const getProductBySlug = (slug) => products.find((p) => p.slug === slug);

export const getProductsByCategory = (categoryId) =>
  products.filter((p) => p.category === categoryId);

export const getRelatedProducts = (product, limit = 4) => {
  const same = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  const withPhoto = same.filter((p) => p.image);
  return (withPhoto.length >= limit ? withPhoto : same).slice(0, limit);
};

export const categoryCoverImages = (categoryId) =>
  getProductsByCategory(categoryId).find((p) => p.images.length)?.images ?? [];

export const productCount = products.length;


/* Featured carousel: titanium dioxide products only (hand-picked, in this order) */
const FEATURED_SLUGS = [
  "tr92-venator-titanium-dioxide",
  "dupont-r902-titanium-dioxide",
  "dupont-titanium-dioxide-r104",
  "tronox-tiona-826-titanium-dioxide",
  // "kmml-rc-822-titanium-dioxide",
  // "tyr-588-titanium-dioxide",
  // "blr895-titanium-dioxide",
  // "venator-tr-28-titanium-dioxide",
  // "boom-r-97-titanium-dioxide-rutile",
  // "tronox-cr828-rutile-titanium-dioxide-powder",
];

export const featuredProducts = FEATURED_SLUGS
  .map(getProductBySlug)
  .filter((p) => p && p.image && /titanium dioxide/i.test(p.name));