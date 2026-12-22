// Natural Earth 50m country outlines (public domain, via the world-atlas package) -> src/data/europe.json
import {createRequire} from 'node:module'; import {writeFileSync} from 'node:fs';
const require = createRequire(import.meta.url);
const {feature} = require('topojson-client'); const topo = require('world-atlas/countries-50m.json');
const {geoConicConformal, geoPath, geoGraticule10} = await import('d3-geo');
const W = 1080, H = 1920;
const proj = geoConicConformal().rotate([-6, 0]).center([0, 45.5]).parallels([38, 54]).scale(2350).translate([W / 2 + 10, 830]).clipExtent([[-250, -250], [W + 250, H + 250]]);
const path = geoPath(proj).digits(1);
const out = feature(topo, topo.objects.countries).features.map((f) => ({name: f.properties.name, d: path(f)})).filter((f) => f.d);
const pt = (lon, lat) => proj([lon, lat]).map((v) => Math.round(v));
writeFileSync(new URL('../src/data/europe.json', import.meta.url), JSON.stringify({w: W, h: H, points: {switzerland: pt(8.2, 46.8), spain: pt(-3.7, 40.2), east: pt(26, 43)}, graticule: path(geoGraticule10()), countries: out}));
console.log(out.length, 'countries', pt(8.2, 46.8), pt(-3.7, 40.2), pt(26, 43));
