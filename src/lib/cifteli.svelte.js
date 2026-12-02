// Everything about the çifteli configuration in one file:
// the model file, the options, the prices and the shared state.

// ---------------------------------------------------------------
// 1) THE 3D MODEL
// Just export your Blender model as  static/models/cifteli.glb
// (replace the file that is there). Nothing else to change.
// ---------------------------------------------------------------
export const MODEL_URL = '/models/cifteli.glb';

// ---------------------------------------------------------------
// 2) OPTIONS
// ---------------------------------------------------------------

// Wood stain: tints all NON-metal materials (your textures are kept).
// "Natural" = exactly how it looks in Blender.
export const woods = [
	{ id: 'natural', label: 'Natural', sq: 'Natyrale', tint: '#ffffff', swatch: '#a0643a', price: 0 },
	{ id: 'honey', label: 'Honey', sq: 'Mjaltë', tint: '#ffd9a0', swatch: '#c9a06a', price: 1500 },
	{ id: 'cherry', label: 'Cherry', sq: 'Qershi', tint: '#e09a80', swatch: '#9a4a2c', price: 2500 },
	{ id: 'walnut', label: 'Walnut', sq: 'Arrë', tint: '#8a6650', swatch: '#5a3520', price: 3000 },
	{ id: 'ebony', label: 'Ebony', sq: 'Zezë', tint: '#4a3a32', swatch: '#2a1a12', price: 3500 }
];

// Finish: how shiny the wood is
export const finishes = [
	{ id: 'oiled', label: 'Oiled', roughness: 0.62, clearcoat: 0, price: 0 },
	{ id: 'satin', label: 'Satin', roughness: 0.4, clearcoat: 0.35, price: 1200 },
	{ id: 'lacquer', label: 'Lacquered', roughness: 0.22, clearcoat: 1, price: 2400 }
];

// Strings & metal parts: recolors all METAL materials (strings, frets, …)
export const metals = [
	{ id: 'steel', label: 'Steel', color: '#d9dadf', price: 0 },
	{ id: 'brass', label: 'Brass', color: '#d4a84f', price: 900 },
	{ id: 'bronze', label: 'Bronze', color: '#b0703c', price: 900 },
	{ id: 'black', label: 'Black', color: '#2a2a2e', price: 600 }
];

export const BASE_PRICE = 18000; // Lek
export const BODY_PRICE = 3500; // extra for the biggest body

// ---------------------------------------------------------------
// 3) SHARED STATE (the panel writes it, the 3D model reads it)
// ---------------------------------------------------------------
export const config = $state({
	wood: 'natural',
	finish: 'oiled',
	metal: 'steel',
	bodyWide: 0, // 0..1 = influence of the morph target
	autoRotate: true,
	view: 'full',
	viewTick: 0
});

export const cart = $state({ count: 0 });

export function setView(id) {
	config.view = id;
	config.viewTick++;
	config.autoRotate = false;
}

export function price(c) {
	const find = (list, id) => list.find((x) => x.id === id)?.price ?? 0;
	return (
		BASE_PRICE +
		find(woods, c.wood) +
		find(finishes, c.finish) +
		find(metals, c.metal) +
		Math.round((c.bodyWide * BODY_PRICE) / 100) * 100
	);
}

export const formatLek = (n) => n.toLocaleString('de-DE').replace(/\./g, ' ') + ' L';
