const first = ["Elena", "James", "Aiko", "Noah", "Olivia", "Arjun", "Sofia", "Ethan",
  "Isabel", "Mei", "Sam", "Amina", "Ellis", "Idris", "Vera", "Yuki"];
const last = ["Park", "Wilson", "Tanaka", "Klein", "Martin", "Patel", "Silva", "Brooks",
  "Chen", "Lin", "Hayes", "Khan", "Larson", "Bello", "Rossi", "Sato", "Kim"];
export const companies = ["Orbit Labs", "Northstar", "Forma", "Layers", "Quotient", "Capsule",
  "Spherule", "Circooles", "Luma", "Aperture", "Relay", "Vertex"];
const regions = ["US West", "Europe", "Asia Pacific", "US East", "Europe", "Asia Pacific", "Latin America"];
const states = ["Active", "Active", "Trial", "Active", "Paused", "Active", "Trial", "Active", "Paused"];

export function customers(count: number) {
  return Array.from({length: count}, (_, i) => {
    const revenue = 124800 - (i * 36160 % 112300) + ((i * 517) % 5400);
    return [
      String(i + 1).padStart(5, "0"),
      first[i % first.length] + " " + last[i % last.length],
      companies[i % companies.length], regions[i % regions.length],
      revenue, i + 1, states[i % states.length],
    ];
  });
}
