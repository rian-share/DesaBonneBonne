<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Skor SDGs Desa per tahun, disalin admin dari dashboard SDGs Desa Kemendesa.
        // 18 skor tujuan selalu dibaca & ditulis bersamaan, jadi cukup satu kolom JSON { "1": 45.5, ..., "18": 60 }.
        Schema::create('sdgs_desa', function (Blueprint $table) {
            $table->id();
            $table->unsignedSmallInteger('tahun')->unique();
            $table->decimal('skor_total', 5, 2); // diisi manual sesuai dashboard resmi
            $table->json('skor');
            $table->date('tanggal_pemutakhiran')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sdgs_desa');
    }
};
