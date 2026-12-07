import { Trash2 } from "lucide-react";
const LoadingDelete = () => {
    return (<div className="absolute bg-current/75 inset-0 backdrop-blur-[2px] flex flex-col items-center justify-center z-20 rounded-xl transition-all duration-200">
        <div className="border-2 border-red-500 animate-goyang rounded-full bg-red-500 p-5">
            <Trash2 className="text-white animate-pulse w-14 h-14" />
        </div>
    </div>)
}
export default LoadingDelete;