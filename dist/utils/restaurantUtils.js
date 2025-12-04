import crypto from 'crypto';
// Create a deterministic, stable id from salient restaurant fields.
// This uses SHA-256 and returns a short hex string (12 chars) to keep IDs compact.
export function createIdFromRestaurant(restaurant) {
    var _a, _b, _c, _d;
    const parts = [(_a = restaurant.name) !== null && _a !== void 0 ? _a : '', (_b = restaurant.address) !== null && _b !== void 0 ? _b : '', ((_c = restaurant.cuisine) !== null && _c !== void 0 ? _c : []).join(','), (_d = restaurant.neighborhood) !== null && _d !== void 0 ? _d : ''];
    const base = parts.join('|');
    const hash = crypto.createHash('sha256').update(base).digest('hex');
    return hash.slice(0, 12);
}
