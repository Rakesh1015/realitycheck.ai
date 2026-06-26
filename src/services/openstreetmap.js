import axios from 'axios';

const OVERPASS_API_URL = 'https://overpass-api.de/api/interpreter';

export async function fetchNearbyAmenities(lat, lon, radius = 1000) {
    // We're looking for competitors (cafes, restaurants, shops) and footfall drivers (colleges, malls, offices)
    const query = `
    [out:json][timeout:15];
    (
      node["amenity"~"cafe|restaurant|fast_food|bar|college|university|school|hospital"](around:${radius},${lat},${lon});
      way["amenity"~"cafe|restaurant|fast_food|bar|college|university|school|hospital"](around:${radius},${lat},${lon});
      node["shop"~"mall|supermarket|convenience"](around:${radius},${lat},${lon});
      way["shop"~"mall|supermarket|convenience"](around:${radius},${lat},${lon});
      node["office"](around:${radius},${lat},${lon});
      way["office"](around:${radius},${lat},${lon});
    );
    out body;
    >;
    out skel qt;
  `;

    try {
        const response = await axios.post(OVERPASS_API_URL, query, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            timeout: 10000 // 10 second timeout
        });

        const elements = response.data.elements;

        // Categorize results
        const results = {
            competitors: [],
            footfallDrivers: [],
            raw: elements
        };

        elements.forEach(el => {
            if (!el.tags) return;

            const item = {
                id: el.id,
                name: el.tags.name || 'Unnamed',
                type: el.tags.amenity || el.tags.shop || el.tags.office || 'unknown',
                lat: el.lat || (el.center && el.center.lat),
                lon: el.lon || (el.center && el.center.lon),
            };

            if (!item.lat || !item.lon) return; // Skip if no coordinates

            const competitorTypes = ['cafe', 'restaurant', 'fast_food', 'bar', 'supermarket', 'convenience'];
            const footfallTypes = ['college', 'university', 'school', 'hospital', 'mall', 'office'];

            if (competitorTypes.includes(item.type)) {
                results.competitors.push(item);
            } else if (footfallTypes.includes(item.type)) {
                results.footfallDrivers.push(item);
            }
        });

        return results;
    } catch (error) {
        console.error("Error fetching from OpenStreetMap:", error);
        throw new Error("Failed to fetch location data. Please try again.");
    }
}
