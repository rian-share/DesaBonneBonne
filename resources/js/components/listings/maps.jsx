import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, GeoJSON, Marker, LayersControl } from 'react-leaflet';
import geoData from '../../data/bonne-bonne.json';
import { usePage } from '@inertiajs/react';
import marker from './iconMarker';
import PopupListing from './popUp';
import { useContext } from 'react';
import { ContextMap } from '../../Pages/admin/Layanan/listings';
const Mapss = () => {
    const { mapRef, mapPopUp } = useContext(ContextMap);
    const { listings = [] } = usePage().props
    return (
        <MapContainer
            ref={mapRef}
            center={[-3.396791, 119.188168]}
            zoom={14}
            className="h-full w-full"
        >
            <LayersControl position="topright">

                <LayersControl.BaseLayer checked name="OpenStreet Map (Detail Area)">
                    <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        maxZoom={20}
                        attribution="&copy; Google Maps"
                    />
                </LayersControl.BaseLayer>
                <LayersControl.BaseLayer name="OSM Humanitarian (Detail Area)">
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, Tiles style by <a href="https://www.hotosm.org/">HOT</a>'
                        url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
                        maxZoom={19}
                    />
                </LayersControl.BaseLayer>

                <LayersControl.BaseLayer name="Esri Topografi (Medan Bumi)">
                    <TileLayer
                        attribution='Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ, TomTom, Intermap, iPC, USGS, FAO, NPS, NRCAN, GeoBase'
                        url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}"
                        maxZoom={18}
                    />
                </LayersControl.BaseLayer>
                <LayersControl.Overlay name="Jalur Kereta Api">
                    <TileLayer
                        attribution='&copy; <a href="https://www.openrailwaymap.org/">OpenRailwayMap</a>'
                        url="https://{s}.tiles.openrailwaymap.org/standard/{z}/{x}/{y}.png"
                        maxZoom={19}
                    />
                </LayersControl.Overlay>

                <LayersControl.Overlay name="Jalur Sepeda (CyclOSM)">
                    <TileLayer
                        attribution='&copy; <a href="https://www.cyclosm.org/">CyclOSM</a>'
                        url="https://{s}.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png"
                        maxZoom={20}
                    />
                </LayersControl.Overlay>

            </LayersControl>
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                maxZoom={20}
                attribution="&copy; Google Maps"
            />

            <GeoJSON
                data={geoData}
                style={{
                    color: '#ed7f12',
                    weight: 3,
                    fillColor: '#e77b16',
                    fillOpacity: 0.35,
                }}
            />
            {listings.length > 0 && (
                listings.map(
                    v => <Marker
                        ref={(ref) => mapPopUp.current[v.id] = ref}
                        key={v.nama_listing} position={[v.latitude, v.longitude]}
                        icon={marker(v.kategori.icon_marker)}
                    >
                        <PopupListing listing={v} />
                    </Marker>
                )
            )}
        </MapContainer>
    );
};

export default Mapss;