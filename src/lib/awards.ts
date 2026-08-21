export type Award = {
  id: string;
  year: string;
  title: string;
  summary: string;
  detail?: string;
};

export const awards: Award[] = [
  {
    id: "best-poultry-2024",
    year: "2024",
    title: "Best Poultry Award",
    summary:
      "Aimil Animal Health awarded Best Poultry Award (Amycordial Vet Syrup / Granules) for outstanding professional work and significant contribution to the advancement of the poultry sector in India.",
    detail: "11th October 2024",
  },
  {
    id: "poultry-health-2022",
    year: "2022",
    title: "Best Poultry Health Company",
    summary:
      "Recognised for significant and outstanding contribution in the poultry sector as the Best Poultry Health Company, on the occasion of World Egg Day.",
    detail: "Animal Health Care Division, AIMIL Pharmaceuticals (I) Ltd.",
  },
  {
    id: "kisan-jawan-2023",
    year: "2023",
    title: "Kisan Jawan Vigyan Mela Award",
    summary:
      "Aimil Animal Healthcare awarded Most Promising Industry Partners for partnership and impact across the agri–animal health ecosystem.",
  },
  {
    id: "pharma-excellence-2023",
    year: "2023",
    title: "Animal Pharma Excellence",
    summary:
      "Honoured with the Best Company in Animal Pharma Award at the India Animal Health Summit, recognising commitment to animal health.",
  },
  {
    id: "ayush-top-2017",
    year: "2017",
    title: "India’s Top Ayush Companies",
    summary:
      "Aimil ranked amongst the top 20 Ayush companies, reflecting trusted herbal science and national recognition.",
  },
  {
    id: "ayush-brand-2016",
    year: "2016",
    title: "Ayush Brand of the Year",
    summary:
      "Awarded “AYUSH Brand of the Year 2016” by Hon’ble Union Minister of Agriculture, Sh. Purushottam Bhai Rupala, at the Indian Health and Wellness Summit Awards powered by Times Now.",
    detail: "15th December 2016 · Hotel Taj Palace, New Delhi",
  },
  {
    id: "national-awards",
    year: "1998–2002",
    title: "3 Times National Award",
    summary:
      "National Awards for Quality Products, Outstanding Entrepreneur, and Research & Development efforts — conferred by Hon’ble Prime Minister Sh. Atal Bihari Vajpayee and Hon’ble Finance Minister Sh. Jaswant Singh.",
    detail: "Vigyan Bhawan & Hotel Ashoka, New Delhi",
  },
];
