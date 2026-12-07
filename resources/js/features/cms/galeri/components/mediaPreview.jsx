import { Film, Image as ImageIcon, Play } from "lucide-react";
import { isTautan, youtubeId } from "../utils/helperObjek";

// dipakai bersama oleh CMS galeri (admin) dan section galeri di beranda
const MediaPreview = ({ item }) => {
    const ytId = item.tipe === 'Video' && youtubeId(item.tautan_berkas);
    const isVideo = item.tipe === 'Video';
    const isLink = isTautan(item.tautan_berkas);
    const linkVideo = isVideo && isLink ? item.tautan_berkas : null;

    let content;
    if (!item.tautan_berkas) content = isVideo ? <Film className="w-8 h-8 text-stone-300" /> : <ImageIcon className="w-8 h-8 text-stone-300" />;
    else if (!isVideo) content = <img src={`/storage/${item.tautan_berkas}`} alt={item.judul} loading="lazy" className="w-full h-full object-cover transition duration-500 group-hover:scale-[1.03]" />;
    else if (ytId) content = <img src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`} alt={item.judul} loading="lazy" className="w-full h-full object-cover transition duration-500 group-hover:scale-[1.03]" />;
    // #t=0.5 agar browser menampilkan frame awal sebagai sampul, bukan layar hitam
    else if (!isLink) content = <video src={`/storage/${item.tautan_berkas}`} muted controls className="w-full h-full object-cover" />;
    else content = <Film className="w-8 h-8 text-stone-300" />;

    return (
        <div className="absolute inset-0 bg-stone-100 grid place-items-center">
            {content}
            {isVideo && (
                linkVideo ? (
                    <a
                        href={linkVideo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Buka video ${item.judul}`}
                        className="absolute w-11 h-11 rounded-full bg-white/90 hover:bg-white shadow-md grid place-items-center transition"
                    >
                        <Play className="w-4 h-4 text-primary fill-primary ml-0.5" />
                    </a>
                ) : (
                   ''
                )
            )}
        </div>
    );
};
export default MediaPreview;
