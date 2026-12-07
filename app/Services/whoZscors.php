<?php

namespace App\Services;

class whoZscors
{
    public function calculateTBU(float $tinggi, int $usiaBulan, string $gender): float
    {
        $table = $this->getTBUStandardTable(strtoupper($gender));

        if (!isset($table[$usiaBulan])) {
            throw new \InvalidArgumentException("Data standar usia {$usiaBulan} bulan belum tersedia.");
        }

        $median = $table[$usiaBulan]['median'];
        $sd = $table[$usiaBulan]['sd'];

        return round(($tinggi - $median) / $sd, 2);
    }

    public function calculateBBU(float $berat, int $usiaBulan, string $gender): float
    {
        $table = $this->getBBUStandardTable(strtoupper($gender));

        if (!isset($table[$usiaBulan])) {
            throw new \InvalidArgumentException("Data standar usia {$usiaBulan} bulan belum tersedia.");
        }

        $median = $table[$usiaBulan]['median'];
        $sd = $table[$usiaBulan]['sd'];

        return round(($berat - $median) / $sd, 2);
    }

    function getStatusStunting(float $zScoreTBU): string
    {
        if ($zScoreTBU < -3.0) {
            return 'Sangat Pendek';
        }
        if ($zScoreTBU >= -3.0 && $zScoreTBU < -2.0) {
            return 'Pendek';
        }
        if ($zScoreTBU >= -2.0 && $zScoreTBU <= 3.0) {
            return 'Normal';
        }

        return 'Tinggi';
    }

    public function getStatusGizi(float $zScoreBBU): string
    {
        if ($zScoreBBU < -3.0) {
            return 'Gizi Buruk';
        }
        if ($zScoreBBU >= -3.0 && $zScoreBBU < -2.0) {
            return 'Gizi Kurang';
        }
        if ($zScoreBBU >= -2.0 && $zScoreBBU <= 1.0) {
            return 'Gizi Baik';
        }

        return 'Gizi Lebih';
    }

    private function getTBUStandardTable(string $gender): array
    {
        $isMale = ($gender === 'L' || $gender === 'M');

        if ($isMale) {
            return [
                0 => ['median' => 49.9, 'sd' => 1.89],
                1 => ['median' => 54.7, 'sd' => 1.95],
                2 => ['median' => 58.4, 'sd' => 2.01],
                3 => ['median' => 61.4, 'sd' => 2.05],
                4 => ['median' => 63.9, 'sd' => 2.08],
                5 => ['median' => 65.9, 'sd' => 2.10],
                6 => ['median' => 67.6, 'sd' => 2.12],
                7 => ['median' => 69.2, 'sd' => 2.14],
                8 => ['median' => 70.6, 'sd' => 2.16],
                9 => ['median' => 72.0, 'sd' => 2.18],
                10 => ['median' => 73.3, 'sd' => 2.21],
                11 => ['median' => 74.5, 'sd' => 2.24],
                12 => ['median' => 75.7, 'sd' => 2.27],
                13 => ['median' => 76.9, 'sd' => 2.30],
                14 => ['median' => 78.0, 'sd' => 2.33],
                15 => ['median' => 79.1, 'sd' => 2.36],
                16 => ['median' => 80.2, 'sd' => 2.39],
                17 => ['median' => 81.2, 'sd' => 2.42],
                18 => ['median' => 82.3, 'sd' => 2.45],
                19 => ['median' => 83.2, 'sd' => 2.48],
                20 => ['median' => 84.2, 'sd' => 2.51],
                21 => ['median' => 85.1, 'sd' => 2.54],
                22 => ['median' => 86.0, 'sd' => 2.57],
                23 => ['median' => 86.9, 'sd' => 2.60],
                24 => ['median' => 87.8, 'sd' => 2.63],
                25 => ['median' => 88.6, 'sd' => 2.66],
                26 => ['median' => 89.4, 'sd' => 2.69],
                27 => ['median' => 90.2, 'sd' => 2.72],
                28 => ['median' => 91.0, 'sd' => 2.75],
                29 => ['median' => 91.7, 'sd' => 2.78],
                30 => ['median' => 92.4, 'sd' => 2.81],
                31 => ['median' => 93.2, 'sd' => 2.84],
                32 => ['median' => 93.9, 'sd' => 2.87],
                33 => ['median' => 94.6, 'sd' => 2.90],
                34 => ['median' => 95.3, 'sd' => 2.93],
                35 => ['median' => 96.0, 'sd' => 2.96],
                36 => ['median' => 96.6, 'sd' => 2.99],
                37 => ['median' => 97.3, 'sd' => 3.02],
                38 => ['median' => 97.9, 'sd' => 3.05],
                39 => ['median' => 98.6, 'sd' => 3.08],
                40 => ['median' => 99.2, 'sd' => 3.11],
                41 => ['median' => 99.8, 'sd' => 3.14],
                42 => ['median' => 100.4, 'sd' => 3.17],
                43 => ['median' => 101.0, 'sd' => 3.20],
                44 => ['median' => 101.6, 'sd' => 3.23],
                45 => ['median' => 102.2, 'sd' => 3.26],
                46 => ['median' => 102.8, 'sd' => 3.29],
                47 => ['median' => 103.3, 'sd' => 3.32],
                48 => ['median' => 103.9, 'sd' => 3.35],
                49 => ['median' => 104.5, 'sd' => 3.38],
                50 => ['median' => 105.0, 'sd' => 3.41],
                51 => ['median' => 105.6, 'sd' => 3.44],
                52 => ['median' => 106.1, 'sd' => 3.47],
                53 => ['median' => 106.7, 'sd' => 3.50],
                54 => ['median' => 107.2, 'sd' => 3.53],
                55 => ['median' => 107.8, 'sd' => 3.56],
                56 => ['median' => 108.3, 'sd' => 3.59],
                57 => ['median' => 108.9, 'sd' => 3.62],
                58 => ['median' => 109.4, 'sd' => 3.65],
                59 => ['median' => 110.0, 'sd' => 3.68],
                60 => ['median' => 110.5, 'sd' => 3.71],
            ];
        }

        return [
            0 => ['median' => 49.1, 'sd' => 1.86],
            1 => ['median' => 53.7, 'sd' => 1.91],
            2 => ['median' => 57.1, 'sd' => 1.96],
            3 => ['median' => 59.8, 'sd' => 2.00],
            4 => ['median' => 62.1, 'sd' => 2.03],
            5 => ['median' => 64.0, 'sd' => 2.05],
            6 => ['median' => 65.7, 'sd' => 2.07],
            7 => ['median' => 67.3, 'sd' => 2.09],
            8 => ['median' => 68.7, 'sd' => 2.11],
            9 => ['median' => 70.1, 'sd' => 2.13],
            10 => ['median' => 71.5, 'sd' => 2.16],
            11 => ['median' => 72.8, 'sd' => 2.19],
            12 => ['median' => 74.0, 'sd' => 2.22],
            13 => ['median' => 75.2, 'sd' => 2.25],
            14 => ['median' => 76.4, 'sd' => 2.28],
            15 => ['median' => 77.5, 'sd' => 2.31],
            16 => ['median' => 78.6, 'sd' => 2.34],
            17 => ['median' => 79.7, 'sd' => 2.37],
            18 => ['median' => 80.7, 'sd' => 2.40],
            19 => ['median' => 81.7, 'sd' => 2.43],
            20 => ['median' => 82.7, 'sd' => 2.46],
            21 => ['median' => 83.7, 'sd' => 2.49],
            22 => ['median' => 84.6, 'sd' => 2.52],
            23 => ['median' => 85.5, 'sd' => 2.55],
            24 => ['median' => 86.4, 'sd' => 2.58],
            25 => ['median' => 87.2, 'sd' => 2.61],
            26 => ['median' => 88.0, 'sd' => 2.64],
            27 => ['median' => 88.8, 'sd' => 2.67],
            28 => ['median' => 89.6, 'sd' => 2.70],
            29 => ['median' => 90.4, 'sd' => 2.73],
            30 => ['median' => 91.2, 'sd' => 2.76],
            31 => ['median' => 91.9, 'sd' => 2.79],
            32 => ['median' => 92.7, 'sd' => 2.82],
            33 => ['median' => 93.4, 'sd' => 2.85],
            34 => ['median' => 94.1, 'sd' => 2.88],
            35 => ['median' => 94.8, 'sd' => 2.91],
            36 => ['median' => 95.1, 'sd' => 2.94],
            37 => ['median' => 95.7, 'sd' => 2.97],
            38 => ['median' => 96.4, 'sd' => 3.00],
            39 => ['median' => 97.0, 'sd' => 3.03],
            40 => ['median' => 97.6, 'sd' => 3.06],
            41 => ['median' => 98.3, 'sd' => 3.09],
            42 => ['median' => 99.0, 'sd' => 3.12],
            43 => ['median' => 99.6, 'sd' => 3.15],
            44 => ['median' => 100.2, 'sd' => 3.18],
            45 => ['median' => 100.9, 'sd' => 3.21],
            46 => ['median' => 101.5, 'sd' => 3.24],
            47 => ['median' => 102.1, 'sd' => 3.27],
            48 => ['median' => 102.7, 'sd' => 3.30],
            49 => ['median' => 103.3, 'sd' => 3.33],
            50 => ['median' => 103.9, 'sd' => 3.36],
            51 => ['median' => 104.5, 'sd' => 3.39],
            52 => ['median' => 105.0, 'sd' => 3.42],
            53 => ['median' => 105.6, 'sd' => 3.45],
            54 => ['median' => 106.2, 'sd' => 3.48],
            55 => ['median' => 106.7, 'sd' => 3.51],
            56 => ['median' => 107.3, 'sd' => 3.54],
            57 => ['median' => 107.8, 'sd' => 3.57],
            58 => ['median' => 108.4, 'sd' => 3.60],
            59 => ['median' => 108.9, 'sd' => 3.63],
            60 => ['median' => 109.4, 'sd' => 3.66],
        ];
    }

    private function getBBUStandardTable(string $gender): array
    {
        $isMale = ($gender === 'L' || $gender === 'M');

        if ($isMale) {
            return [
                0 => ['median' => 3.3, 'sd' => 0.38],
                1 => ['median' => 4.5, 'sd' => 0.46],
                2 => ['median' => 5.6, 'sd' => 0.52],
                3 => ['median' => 6.4, 'sd' => 0.57],
                4 => ['median' => 7.0, 'sd' => 0.61],
                5 => ['median' => 7.5, 'sd' => 0.64],
                6 => ['median' => 7.9, 'sd' => 0.67],
                7 => ['median' => 8.3, 'sd' => 0.70],
                8 => ['median' => 8.6, 'sd' => 0.72],
                9 => ['median' => 8.9, 'sd' => 0.75],
                10 => ['median' => 9.2, 'sd' => 0.77],
                11 => ['median' => 9.4, 'sd' => 0.79],
                12 => ['median' => 9.6, 'sd' => 0.81],
                13 => ['median' => 9.9, 'sd' => 0.83],
                14 => ['median' => 10.1, 'sd' => 0.85],
                15 => ['median' => 10.3, 'sd' => 0.87],
                16 => ['median' => 10.5, 'sd' => 0.89],
                17 => ['median' => 10.7, 'sd' => 0.91],
                18 => ['median' => 10.9, 'sd' => 0.93],
                19 => ['median' => 11.1, 'sd' => 0.95],
                20 => ['median' => 11.3, 'sd' => 0.97],
                21 => ['median' => 11.5, 'sd' => 0.99],
                22 => ['median' => 11.8, 'sd' => 1.01],
                23 => ['median' => 12.0, 'sd' => 1.03],
                24 => ['median' => 12.2, 'sd' => 1.05],
                25 => ['median' => 12.4, 'sd' => 1.07],
                26 => ['median' => 12.5, 'sd' => 1.09],
                27 => ['median' => 12.7, 'sd' => 1.11],
                28 => ['median' => 12.9, 'sd' => 1.13],
                29 => ['median' => 13.1, 'sd' => 1.15],
                30 => ['median' => 13.3, 'sd' => 1.17],
                31 => ['median' => 13.5, 'sd' => 1.19],
                32 => ['median' => 13.7, 'sd' => 1.21],
                33 => ['median' => 13.8, 'sd' => 1.23],
                34 => ['median' => 14.0, 'sd' => 1.25],
                35 => ['median' => 14.2, 'sd' => 1.27],
                36 => ['median' => 14.3, 'sd' => 1.29],
                37 => ['median' => 14.5, 'sd' => 1.31],
                38 => ['median' => 14.7, 'sd' => 1.33],
                39 => ['median' => 14.8, 'sd' => 1.35],
                40 => ['median' => 15.0, 'sd' => 1.37],
                41 => ['median' => 15.2, 'sd' => 1.39],
                42 => ['median' => 15.3, 'sd' => 1.41],
                43 => ['median' => 15.5, 'sd' => 1.43],
                44 => ['median' => 15.7, 'sd' => 1.45],
                45 => ['median' => 15.8, 'sd' => 1.47],
                46 => ['median' => 16.0, 'sd' => 1.49],
                47 => ['median' => 16.2, 'sd' => 1.51],
                48 => ['median' => 16.3, 'sd' => 1.53],
                49 => ['median' => 16.5, 'sd' => 1.55],
                50 => ['median' => 16.7, 'sd' => 1.57],
                51 => ['median' => 16.8, 'sd' => 1.59],
                52 => ['median' => 17.0, 'sd' => 1.61],
                53 => ['median' => 17.2, 'sd' => 1.63],
                54 => ['median' => 17.3, 'sd' => 1.65],
                55 => ['median' => 17.5, 'sd' => 1.67],
                56 => ['median' => 17.7, 'sd' => 1.69],
                57 => ['median' => 17.8, 'sd' => 1.71],
                58 => ['median' => 18.0, 'sd' => 1.73],
                59 => ['median' => 18.2, 'sd' => 1.75],
                60 => ['median' => 18.3, 'sd' => 1.77],
            ];
        }

        return [
            0 => ['median' => 3.2, 'sd' => 0.36],
            1 => ['median' => 4.2, 'sd' => 0.43],
            2 => ['median' => 5.1, 'sd' => 0.49],
            3 => ['median' => 5.8, 'sd' => 0.54],
            4 => ['median' => 6.4, 'sd' => 0.58],
            5 => ['median' => 6.9, 'sd' => 0.61],
            6 => ['median' => 7.3, 'sd' => 0.64],
            7 => ['median' => 7.6, 'sd' => 0.67],
            8 => ['median' => 7.9, 'sd' => 0.70],
            9 => ['median' => 8.2, 'sd' => 0.72],
            10 => ['median' => 8.5, 'sd' => 0.75],
            11 => ['median' => 8.7, 'sd' => 0.77],
            12 => ['median' => 8.9, 'sd' => 0.80],
            13 => ['median' => 9.2, 'sd' => 0.82],
            14 => ['median' => 9.4, 'sd' => 0.84],
            15 => ['median' => 9.6, 'sd' => 0.86],
            16 => ['median' => 9.8, 'sd' => 0.89],
            17 => ['median' => 10.0, 'sd' => 0.91],
            18 => ['median' => 10.2, 'sd' => 0.93],
            19 => ['median' => 10.4, 'sd' => 0.95],
            20 => ['median' => 10.6, 'sd' => 0.98],
            21 => ['median' => 10.8, 'sd' => 1.00],
            22 => ['median' => 11.0, 'sd' => 1.02],
            23 => ['median' => 11.2, 'sd' => 1.04],
            24 => ['median' => 11.5, 'sd' => 1.07],
            25 => ['median' => 11.7, 'sd' => 1.09],
            26 => ['median' => 11.9, 'sd' => 1.11],
            27 => ['median' => 12.1, 'sd' => 1.13],
            28 => ['median' => 12.3, 'sd' => 1.16],
            29 => ['median' => 12.5, 'sd' => 1.18],
            30 => ['median' => 12.7, 'sd' => 1.20],
            31 => ['median' => 12.9, 'sd' => 1.23],
            32 => ['median' => 13.1, 'sd' => 1.25],
            33 => ['median' => 13.3, 'sd' => 1.27],
            34 => ['median' => 13.5, 'sd' => 1.30],
            35 => ['median' => 13.6, 'sd' => 1.32],
            36 => ['median' => 13.8, 'sd' => 1.34],
            37 => ['median' => 14.0, 'sd' => 1.37],
            38 => ['median' => 14.2, 'sd' => 1.39],
            39 => ['median' => 14.4, 'sd' => 1.41],
            40 => ['median' => 14.5, 'sd' => 1.44],
            41 => ['median' => 14.7, 'sd' => 1.46],
            42 => ['median' => 14.9, 'sd' => 1.49],
            43 => ['median' => 15.1, 'sd' => 1.51],
            44 => ['median' => 15.3, 'sd' => 1.53],
            45 => ['median' => 15.4, 'sd' => 1.56],
            46 => ['median' => 15.6, 'sd' => 1.58],
            47 => ['median' => 15.8, 'sd' => 1.61],
            48 => ['median' => 16.0, 'sd' => 1.63],
            49 => ['median' => 16.2, 'sd' => 1.66],
            50 => ['median' => 16.3, 'sd' => 1.68],
            51 => ['median' => 16.5, 'sd' => 1.71],
            52 => ['median' => 16.7, 'sd' => 1.73],
            53 => ['median' => 16.9, 'sd' => 1.76],
            54 => ['median' => 17.0, 'sd' => 1.78],
            55 => ['median' => 17.2, 'sd' => 1.81],
            56 => ['median' => 17.4, 'sd' => 1.83],
            57 => ['median' => 17.6, 'sd' => 1.86],
            58 => ['median' => 17.8, 'sd' => 1.88],
            59 => ['median' => 18.0, 'sd' => 1.91],
            60 => ['median' => 18.2, 'sd' => 1.93],
        ];
    }
}
