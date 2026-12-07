import { BookOpen, Clock, Zap } from "lucide-react";

export const KATEGORI_OPTIONS = [
        {
            value: 'Berkala',
            label: 'Informasi Berkala',
            desc: 'Diumumkan secara rutin dan berkala',
            icon: Clock
        },
        {
            value: 'Serta Merta',
            label: 'Informasi Serta Merta',
            desc: 'Dapat mengancam hajat hidup orang banyak & ketertiban',
            icon: Zap
        },
        {
            value: 'Setiap Saat',
            label: 'Informasi Setiap Saat',
            desc: 'Tersedia dan dapat diakses setiap saat',
            icon: BookOpen
        },
    ];