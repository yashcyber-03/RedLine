export const img = (id, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`
export const P = {
  hero: '1503376780353-7e6692767b70', a: '1544636331-e26879cd4d9b', b: '1583121274602-3e2820c69888',
  c: '1580273916550-e323be2ae537', d: '1494976388531-d1058494cdd8', e: '1552519507-da3b142c6e3d',
  f: '1492144534655-ae79c964c9d7', g: '1542282088-fe8426682b8f', h: '1525609004556-c46c7d6cf023',
}
export const cars = [
  { name: 'Bugatti Chiron', cat: 'Hypercar', hp: '1500 PS', t: '2.4', top: '420', pic: P.a,
    story: 'The successor to the Veyron, built in Molsheim around an 8-litre W16 fed by four turbochargers. Its top speed is electronically held back to protect the tyres.',
    specs: [['Engine', '8.0 L quad-turbo W16'], ['Torque', '1,600 Nm'], ['Gearbox', '7-speed automatic'], ['0-200 km/h', '6.5 s'], ['0-300 km/h', '13.6 s'], ['Production', '500 cars planned']], text: 'Quad-turbo W16 power with a limited top speed.' },
  { name: 'Ferrari LaFerrari', cat: 'Hybrid hypercar', hp: '963 cv', t: '<3', top: '350+', pic: P.b,
    story: 'Maranello’s first hybrid road car. An electric motor derived from Formula 1 KERS fills in alongside a naturally aspirated V12.',
    specs: [['Engine', '6.3 L V12, 800 CV'], ['Electric motor', '163 CV'], ['Torque', 'Over 900 Nm'], ['Gearbox', '7-speed dual clutch'], ['0-200 km/h', 'Under 7 s'], ['Production', '499 coupés']], text: 'A V12 working with an electric motor.' },
  { name: 'BMW M4 Coupé (F82)', cat: 'Sports coupe', hp: '431 hp', t: '4.1', top: '250', pic: P.c,
    story: 'The F82 generation moved the M4 back to a straight-six, pairing two turbochargers with rear-wheel drive in a four-seat coupé.',
    specs: [['Engine', '3.0 L twin-turbo straight-six'], ['Torque', '550 Nm'], ['Gearbox', '7-speed dual clutch'], ['Drive', 'Rear-wheel'], ['Kerb weight', '1,537 kg'], ['Built', '2014 to 2020']], text: 'Twin-turbo straight-six. Figures are for the standard DCT car.' },
]
