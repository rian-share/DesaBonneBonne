import { FileSearch } from "lucide-react";
import useDragable from "../hooks/dragable";
const ButtonCariAntrianSurat = ({action}) => {
    const {
        buttonRef,
        handlePointerDown,
        handlePointerMove,
        handlePointerUp,
        handleClick,
        position } = useDragable(action, 270)
    return (
        <button
            ref={buttonRef}
            type="button"
            aria-label="Cek status pengajuan surat atau pengaduan"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onClick={handleClick}
            style={{
                transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
            }}
            className="fixed bg-primary top-0 left-0 z-50 flex items-center justify-center w-14 h-14 rounded-full text-white shadow-lg cursor-grab active:cursor-grabbing touch-none select-none hover:bg-bg hover:text-primary transition-colors">
            <FileSearch/>
        </button>
    )
}
export default ButtonCariAntrianSurat;
