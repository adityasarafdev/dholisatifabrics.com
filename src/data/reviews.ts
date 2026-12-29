export type Review = {
  /** Customer name as shown on Google, written with normal capitals. */
  name: string;
  /** Star rating from 1 to 5. */
  rating: 1 | 2 | 3 | 4 | 5;
  /** The customer's own words, copied from Google. */
  text: string;
  /** When it was posted, e.g. "March 2026". Optional. */
  date?: string;
};

/**
 * Overall star rating from the Google Maps listing. Leave it at 0 to hide it.
 */
export const googleSummary = {
  rating: 4.8,
  /** Opens the business on Google Maps. */
  mapsUrl: "https://maps.google.com/?cid=3810283500700289780",
  /**
   * Optional "Write a review" link. Get it from Google Business Profile:
   * Home > Ask for reviews > copy the link. Leave empty to hide the button.
   */
  writeReviewUrl: "",
};

/**
 * Add reviews here, one block per review. The homepage shows three at a time and
 * rotates through the rest on its own.
 *
 * Example:
 * {
 *   name: "Customer Name",
 *   rating: 5,
 *   text: "What the customer wrote on Google.",
 *   date: "March 2026",
 * },
 */
export const reviews: Review[] = [
  {
    name: "Vikas Kumar",
    rating: 5,
    text: "I visited Shree Dholi Sati Fabrics to purchase non-woven shopping bags and had a very good experience. The staff was polite, helpful, and explained everything in detail, including the available options and product quality. They guided me professionally and answered all my questions patiently. Overall, it was a smooth and satisfying experience. Highly recommended for anyone looking for quality non-woven shopping bags and excellent customer service!",
  },
  {
    name: "Rahul Sainik",
    rating: 5,
    text: "Nice Quality of Tarpaulin Must Visit",
  },
  {
    name: "Raj Kumar",
    rating: 5,
    text: "Nice Quality of Loop Handle Bags.\n\nMust visit again.",
  },
  {
    name: "Akshay",
    rating: 5,
    text: "Good services and best quality fabrics",
  },
  {
    name: "Fahad Makhdumi",
    rating: 5,
    text: "Nice Quality of Packaging Pouches.",
  },
  {
    name: "Rahul Kumar",
    rating: 5,
    text: "Nice Quality of Cotton Canvas Shopping Bags",
  },
];
