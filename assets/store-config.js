/* Store switch. Edit only this file to open sales.
 *
 * live: false  -> every Buy button says "Get notified" and opens an email (no payment possible).
 * live: true   -> Buy buttons open the Lemon Squeezy checkout for products that have a checkout URL.
 *
 * Keep live: false until LISD's written ownership answer and the attorney review are done
 * (Course Platform/Business and Legal Launch Plan.md, Phase 0).
 *
 * checkout: the product's Lemon Squeezy "Share" link, e.g. https://STORE.lemonsqueezy.com/buy/VARIANT-UUID
 * price:    shown on the card once live, e.g. "$49"
 * edition:  the version the license key unlocks, e.g. "2027-28"
 */
window.STORE = {
  live: false,
  contact: "tonyjoemorales@gmail.com",
  products: {
    "lock-it-down": {
      name: "Lock It Down: A Cyber Adventure",
      sellable: true,
      checkout: "",
      price: "",
      edition: "2027-28"
    },
    "station-zero": {
      name: "Station Zero: A Java Adventure",
      sellable: true,
      checkout: "",
      price: "",
      edition: "2027-28"
    },
    "paycheck-to-penthouse": {
      name: "Paycheck to Penthouse",
      sellable: false,
      checkout: "",
      price: "",
      edition: ""
    }
  }
};
