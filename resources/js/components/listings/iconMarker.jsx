import { renderToStaticMarkup } from "react-dom/server";
import L from 'leaflet';
import { iconMarker } from "../../utils/maps";
const marker = (marker) => {
    const Icon = iconMarker.find(v => v.id == marker)
    const icon = renderToStaticMarkup(<div className={`relative flex items-center justify-center w-8 h-8 ${Icon.bgColor} rounded-full shadow-lg transform transition-transform hover:scale-110`}>
        <Icon.icon className={`w-5 h-5 ${Icon.color}`} />
    </div>)

    return L.divIcon({
        html: icon,
        className: '!bg-transparent !border-none',
        iconSize: [40, 40],
        iconAnchor: [20, 40],
    })
}

export default marker;