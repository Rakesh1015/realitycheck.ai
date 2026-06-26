import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons
const competitorIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

export default function LocationMap({ lat = 30.2672, lon = -97.7431, competitors = [], radius = 5000 }) {
    const center = [lat, lon];

    return (
        <div className="h-[400px] w-full rounded-2xl overflow-hidden border border-gray-200 z-0">
            <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {/* Radius Circle */}
                <Circle center={center} pathOptions={{ fillColor: '#6366F1', color: '#6366F1' }} radius={radius} />

                {/* Center Target */}
                <Marker position={center}>
                    <Popup>Target Location</Popup>
                </Marker>

                {/* Competitor Markers */}
                {competitors.slice(0, 50).map((comp, idx) => (
                    <Marker key={idx} position={[comp.lat, comp.lon]} icon={competitorIcon}>
                        <Popup>
                            <strong>{comp.name || 'Competitor'}</strong><br />
                            Type: {comp.type}
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}
