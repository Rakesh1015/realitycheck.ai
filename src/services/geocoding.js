import axios from 'axios';

const NOMINATIM_API_URL = 'https://nominatim.openstreetmap.org/search';

export async function geocodeLocation(address) {
    try {
        const response = await axios.get(NOMINATIM_API_URL, {
            params: {
                q: address,
                format: 'json',
                limit: 5,
                addressdetails: 1
            },
            headers: {
                'Accept-Language': 'en-US,en;q=0.9',
                // It's good practice to provide a user-agent for Nominatim
                'User-Agent': 'RealityCheckAI/1.0'
            }
        });

        if (response.data && response.data.length > 0) {
            return response.data.map(item => ({
                displayName: item.display_name,
                display_name: item.display_name,
                lat: parseFloat(item.lat),
                lon: parseFloat(item.lon),
                type: item.type,
                importance: item.importance
            }));
        }

        return [];
    } catch (error) {
        console.error("Error geocoding location:", error);
        throw new Error("Failed to search location. Please try again.");
    }
}

// Alias for backward compatibility and easier imports
export const searchLocation = geocodeLocation;
