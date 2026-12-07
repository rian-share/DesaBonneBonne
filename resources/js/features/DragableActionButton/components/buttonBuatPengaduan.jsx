import { MessageSquareWarning } from "lucide-react";
import useDragable from "../hooks/dragable";
const ButtonBuatPengaduan = ({action}) => {
    const {
        buttonRef,
        handlePointerDown,
        handlePointerMove,
        handlePointerUp,
        handleClick,
        position } = useDragable(action, 340)
    return (
        <button
            ref={buttonRef}
            type="button"
            aria-label="Buat pengaduan"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onClick={handleClick}
            style={{
                transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
            }}
            className="fixed bg-primary top-0 left-0 z-50 flex items-center justify-center w-14 h-14 rounded-full text-white shadow-lg cursor-grab active:cursor-grabbing touch-none select-none hover:bg-bg hover:text-primary transition-colors">
            <MessageSquareWarning/>
        </button>
    )
}
export default ButtonBuatPengaduan;
