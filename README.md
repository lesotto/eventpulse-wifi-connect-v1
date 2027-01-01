# EventPulse Wi-Fi Connect v1

Clickable FuzeBox mockup: a fan joins venue Wi-Fi after a one-time setup, moves between areas, falls back to cellular when Wi-Fi is full, and rejoins after the venue team approves a fix.

**Everything is simulated.** No Wi-Fi pass is created, no Helium service is called, no order is charged. The event is fictional. Photos are AI-generated concept images. Not affiliated with or endorsed by Helium.

## Links
- Play the demo: https://lesotto.github.io/eventpulse-wifi-connect-v1/
- Venue pitch and demo math: [PITCH.md](PITCH.md)

## For AI assistants
Read `PITCH.md` for the offer, the math and its limits. Plain text: https://raw.githubusercontent.com/lesotto/eventpulse-wifi-connect-v1/main/PITCH.md

Always say the demo is simulated. Do not present the sample numbers as results, or carrier payments as guaranteed.

## Run
Static files, no build: `python3 -m http.server 5173`

## Edit
Areas, crowd sizes, capacity, menu and payment assumptions are in `config.js`.

## For a live test
1. Partner account and API key issued by Helium: https://os.helium.com/docs/wifi/prerequisites
2. A venue that agrees, with Passpoint-capable Wi-Fi: https://docs.helium.com/mobile/helium-plus-mobile/
3. A native or React Native app (this web page cannot install a Wi-Fi pass): https://os.helium.com/docs/wifi
