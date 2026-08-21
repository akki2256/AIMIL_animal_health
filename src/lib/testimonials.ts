export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  location: string;
  animal: string;
  rating: number;
  image: string;
  imageAlt: string;
};

export const customerTestimonials: Testimonial[] = [
  {
    id: "dog",
    quote:
      "Flexi Paw made a visible difference in Bruno’s morning walks. He climbs stairs again without hesitation — our vet was impressed.",
    name: "Ananya Sharma",
    location: "Gurugram",
    animal: "Dog parent",
    rating: 5,
    image: "/testimonials/dog.jpg",
    imageAlt: "Happy dog outdoors",
  },
  {
    id: "cat",
    quote:
      "Amlycure D.S settled Mira’s appetite within a week. Coat looks healthier and she’s playful again. Gentle enough for everyday use.",
    name: "Rohit Mehta",
    location: "Pune",
    animal: "Cat parent",
    rating: 5,
    image: "/testimonials/cat.jpg",
    imageAlt: "Calm cat resting",
  },
  {
    id: "poultry",
    quote:
      "Amyron in our layer flock improved recovery after stress weeks. Feed conversion felt steadier and birds looked more active.",
    name: "Kavita Reddy",
    location: "Namakkal",
    animal: "Poultry farmer",
    rating: 4.8,
    image: "/testimonials/poultry.jpg",
    imageAlt: "Healthy poultry flock",
  },
  {
    id: "livestock",
    quote:
      "MEP-X Plus helped our dairy herd through peak lactation. Energy and milk consistency improved without switching our whole feed plan.",
    name: "Suresh Patel",
    location: "Anand",
    animal: "Livestock farmer",
    rating: 4.9,
    image: "/testimonials/livestock.jpg",
    imageAlt: "Livestock on the farm",
  },
] as const satisfies readonly Testimonial[];
