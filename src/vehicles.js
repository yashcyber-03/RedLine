// id|maker|model|body|powertrain|power|0-100 (s)|top (km/h)|year|photo search
const rows = `gt3rs|Porsche|911 GT3 RS|Coupe|Naturally aspirated flat-six|525 PS|3.2|296||Porsche 992 GT3 RS
z06|Chevrolet|Corvette Z06|Coupe|5.5 L naturally aspirated V8|670 hp|||2023|Corvette C8 Z06
gtr|Nissan|GT-R Nismo|Coupe|3.8 L twin-turbo V6|600 hp|||2024|Nissan GT-R Nismo R35
supra|Toyota|GR Supra|Coupe|Turbocharged inline-six (also four-cylinder)|||||Toyota GR Supra A90
m4|BMW|M4 Competition|Coupe|Twin-turbo inline-six|||||BMW M4 Competition G82
amggt|Mercedes-AMG|GT|Coupe|Twin-turbo V8 (range varies)|||||Mercedes-AMG GT C192
sf90|Ferrari|SF90 Stradale|Coupe|V8 plug-in hybrid, three motors|1000 cv|2.5|340||Ferrari SF90 Stradale
revuelto|Lamborghini|Revuelto|Coupe|V12 plug-in hybrid, three motors|1015 CV|2.5|350+||Lamborghini Revuelto
750s|McLaren|750S|Coupe|4.0 L twin-turbo V8|750 PS|2.8|332|2024|McLaren 750S
296|Ferrari|296 GTB|Coupe|V6 plug-in hybrid|830 cv|2.9|330||Ferrari 296 GTB
sto|Lamborghini|Huracán STO|Coupe|Naturally aspirated V10|||||Lamborghini Huracan STO
artura|McLaren|Artura|Coupe|V6 plug-in hybrid|||||McLaren Artura
chiron|Bugatti|Chiron Super Sport|Coupe|Quad-turbo W16|||||Bugatti Chiron Super Sport
jesko|Koenigsegg|Jesko|Coupe|Twin-turbo V8|||||Koenigsegg Jesko
utopia|Pagani|Utopia|Coupe|Twin-turbo V12|||||Pagani Utopia
one|Mercedes-AMG|ONE|Coupe|F1-derived V6 hybrid|||||Mercedes-AMG ONE
db12|Aston Martin|DB12|Grand tourer|Twin-turbo V8|||||Aston Martin DB12
bentley|Bentley|Continental GT Speed|Grand tourer|Depends on model year|||||Bentley Continental GT Speed
roma|Ferrari|Roma|Grand tourer|Twin-turbo V8|||||Ferrari Roma
sl63|Mercedes-AMG|SL 63|Roadster|Twin-turbo V8|||||Mercedes-AMG SL 63 R232
m5|BMW|M5|Sedan|Depends on generation|||||BMW M5 G90
c63|Mercedes-AMG|C63 S E Performance|Sedan|Turbo four-cylinder plug-in hybrid|||||Mercedes-AMG C 63 S E Performance
rs7|Audi|RS7 Sportback|Liftback|Twin-turbo V8|||||Audi RS7 Sportback C8
taycan|Porsche|Taycan Turbo GT|Sedan|Battery electric|||||Porsche Taycan Turbo GT
nevera|Rimac|Nevera|Coupe|Four electric motors|1914 hp|1.85|412||Rimac Nevera
plaid|Tesla|Model S Plaid|Liftback|Three electric motors|||||Tesla Model S Plaid
evija|Lotus|Evija|Coupe|Four electric motors|||||Lotus Evija`
export const vehicles = Object.fromEntries(rows.split('\n').map(r => {
  const [id, maker, model, body, engine, power, acc, top, year, q] = r.split('|')
  return [id, { id, maker, model, body, engine, power, acc, top, year, q }]
}))
export const categories = [
  ['sports', 'Sports cars', 'Focused, driver-first machines for road and track.', 'gt3rs z06 gtr supra m4 amggt'],
  ['supercars', 'Supercars', 'Mid-engined drama and serious pace.', 'sf90 revuelto 750s 296 sto artura'],
  ['hypercars', 'Hypercars', 'Rare engineering at the outer limit.', 'chiron jesko utopia one'],
  ['gt', 'Luxury GT', 'Speed with the comfort to cross a continent.', 'db12 bentley roma sl63'],
  ['sedans', 'Sports sedans', 'Everyday space with a performance heart.', 'm5 c63 rs7 taycan'],
  ['electric', 'Electric performance', 'Instant response, no combustion.', 'taycan nevera plaid evija'],
].map(([id, title, text, list]) => ({ id, title, text, cars: list.split(' ').map(k => vehicles[k]) }))
