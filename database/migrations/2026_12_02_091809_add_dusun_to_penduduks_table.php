<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // kolom ini dulu ditambahkan langsung di database tanpa migration; lewati jika sudah ada
        if (Schema::hasColumn('penduduks', 'dusun')) return;

        Schema::table('penduduks', function (Blueprint $table) {
            // 'lampa' huruf kecil disamakan dengan database yang sudah berjalan
            $table->enum('dusun', ['Bonne-Bonne', 'Massanra', 'Pullipe', 'lampa'])->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('penduduks', function (Blueprint $table) {
            $table->dropColumn('dusun');
        });
    }
};
