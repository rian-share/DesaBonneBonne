<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

// Enum dusun dulu berisi 'lampa' (huruf kecil), padahal form admin, validasi, penyuratan & seeder memakai 'Lampa'.
// MySQL menyimpannya sebagai 'lampa' (tampil huruf kecil di infografis); SQLite menolaknya.
// Urutan: jadikan teks -> rapikan data -> kembalikan ke enum dengan 'Lampa', agar tidak ada data yang hilang.
return new class extends Migration
{
    public function up(): void
    {
        $this->ubahEnum('lampa', 'Lampa');
    }

    public function down(): void
    {
        $this->ubahEnum('Lampa', 'lampa');
    }

    private function ubahEnum(string $lama, string $baru): void
    {
        Schema::table('penduduks', fn(Blueprint $t) => $t->string('dusun', 20)->nullable()->change());
        DB::table('penduduks')->whereRaw('LOWER(dusun) = ?', [strtolower($lama)])->update(['dusun' => $baru]);
        Schema::table('penduduks', fn(Blueprint $t) => $t->enum('dusun', ['Bonne-Bonne', 'Massanra', 'Pullipe', $baru])->nullable()->change());
    }
};
