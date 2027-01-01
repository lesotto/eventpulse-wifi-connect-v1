/* Change the sample event here. Everything is fictional. */
window.EVENT = {
  name: 'Smoke & Fire Festival', place: 'Las Vegas, sample event',
  threshold: 80, adoption: 35,
  // x, y, w, h are percentages of the plan. cap = phones the area's Wi-Fi can carry.
  zones: [
    { id: 'expo', name: 'Expo Floor', people: 700, cap: 600, x: 0, y: 0, w: 36, h: 38 },
    { id: 'kids', name: 'Kids Zone', people: 220, cap: 300, x: 0, y: 41, w: 36, h: 26 },
    { id: 'gate', name: 'Main Entrance', people: 320, cap: 300, x: 0, y: 70, w: 36, h: 30 },
    { id: 'arena', name: 'Pit Arena', people: 900, cap: 700, x: 39, y: 0, w: 34, h: 42 },
    { id: 'kitchen', name: 'Live Fire Kitchen', people: 250, cap: 300, x: 39, y: 45, w: 34, h: 26 },
    { id: 'food', name: 'Food Row', people: 650, cap: 500, x: 76, y: 0, w: 24, h: 71 },
    { id: 'concert', name: 'Concert Stage', people: 600, cap: 500, x: 39, y: 74, w: 61, h: 26 }
  ],
  surge: { zone: 'concert', people: 2400, fixCap: 1100 },
  outage: { zone: 'expo', fixCap: 360 },
  menu: [['Brisket plate', 18], ['Rib basket', 16], ['Smoked corn', 7]],
  calc: { V: 40000, S: 35, G: 1, R: 0.08 }
};
