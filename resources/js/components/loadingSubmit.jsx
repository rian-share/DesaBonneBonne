import { SendHorizonal } from "lucide-react"
const LoadingSubmit = () => {
    return (
        <div className="absolute inset-0 h-full bg-white/75 backdrop-blur-[2px] flex flex-col items-center justify-center z-50 rounded-xl transition-all duration-200">
            <SendHorizonal className="text-primary animate-pulse w-7 h-7" />
        </div>
    )
}
export default LoadingSubmit