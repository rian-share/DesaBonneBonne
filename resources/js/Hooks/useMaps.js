import { useRef, useEffect } from "react";
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Clock, Tag, Phone, Navigation } from 'lucide-react';
const useMaps = () => {
    const map = useRef(null);
    const mapContainer = useRef(null);

    useEffect(() => {
        if (!mapContainer.current || map.current) return;

        map.current = L.map(mapContainer.current, {
            center: [-3.396791, 119.188168],
            zoom: 15,
            preferCanvas: true,
        });


        L.tileLayer('https://{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
            maxZoom: 20,
            subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
            updateWhenIdle: true,
            keepBuffer: 2
        }).addTo(map.current);

        fetch('/bonne-bonne.json')
            .then((res) => res.json())
            .then((data) => {
                const geoLayer = L.geoJSON(data, {
                    style: {
                        color: '#ed7f12',
                        weight: 3,
                        dashArray: null,
                        fillColor: '#e77b16',
                        fillOpacity: 0.35,
                    },
                }).addTo(map.current);

                map.current.fitBounds(geoLayer.getBounds(), { padding: [30, 30] });
            })
            .catch((err) => console.error("Gagal memuat GeoJSON:", err));

        requestAnimationFrame(() => {
            if (map.current) {
                map.current.invalidateSize();
            }
        });

        return () => {
            if (map.current) {
                map.current.remove();
                map.current = null;
            }
        };
    }, []);

    return mapContainer;
};

export default useMaps;