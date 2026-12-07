import { Compass } from "lucide-react";
import Mapss from "../../../components/listings/maps";
import { useContext } from "react";
const Maps = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col h-[500px] lg:h-[600px] sticky top-6">
      <div className="p-3 bg-white border-b border-slate-100 flex items-center justify-between text-xs font-semibold z-10">
        <span className="flex items-center gap-2 text-slate-700">
          <Compass className="w-4 h-4 text-primary" /> Visualisasi Peta Desa
        </span>
      </div>

      <div className="w-full flex-1 relative min-h-0 z-0">
        <Mapss />
      </div>
    </div>
  );
};

export default Maps;