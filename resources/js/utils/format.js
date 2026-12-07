import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import 'dayjs/locale/id';
dayjs.extend(relativeTime);
dayjs.locale("id");
const format = {
    formatRupiah: (value) => {
        return 'Rp' + value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    },
    fileToUrl: (file) => {
        const url = URL.createObjectURL(file);
        return url;
    },
    formatTanggalBahasaIndonesia: (tanggal) => {
        return dayjs(tanggal).fromNow();
    }
}
export default format;