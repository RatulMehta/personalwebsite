import type { Brand } from "@/types/content";

/** "Worked with" wordmarks (docs/content-source.md → Brands). Render as type, no logos. */
export const brands: Brand[] = [
  // Clients
  { name: "Deutsche Telekom", group: "client" },
  { name: "CBC/Radio-Canada", group: "client" },
  { name: "Rogers", group: "client" },
  { name: "Common Sense Media", group: "client" },
  { name: "Peloton", group: "client" },
  { name: "Hallmark", group: "client" },
  { name: "GolfPass (Versant)", group: "client" },
  { name: "Dish", group: "client" },
  { name: "Bloomberg", group: "client" },
  { name: "The CW", group: "client" },
  { name: "Paramount", group: "client" },
  { name: "Warner Bros. Discovery", group: "client" },
  { name: "Bell", group: "client" },
  // Platforms / partners
  { name: "Roku", group: "platform" },
  { name: "Samsung", group: "platform" },
  { name: "Comcast", group: "platform" },
  { name: "Amazon Fire TV", group: "platform" },
  { name: "Apple Vision Pro", group: "platform" },
  { name: "Meta Quest", group: "platform" },
  { name: "AT&T", group: "platform" },
  { name: "Verizon", group: "platform" },
];
