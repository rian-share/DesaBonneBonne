import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
const Alert = {
    MySwal: withReactContent(Swal),
    alertSuccess: function (message) {
        this.MySwal.fire({
            title: 'Berhasil!',
            text: message,
            icon: 'success',
            customClass: {
                popup: 'bg-bg text-gray-800 rounded-2xl',
                confirmButton: 'bg-primary text-white px-6 py-2 rounded-lg'
            },
            buttonsStyling: false
        });
    },
    alertError: function (message) {
        this.MySwal.fire({
            title: 'Gagal!',
            text: message,
            icon: 'error',
            customClass: {
                popup: 'bg-bg text-gray-800 rounded-2xl',
                confirmButton: 'bg-primary text-white px-6 py-2 rounded-lg'
            },
            buttonsStyling: false
        });
    }
} 

export default Alert;