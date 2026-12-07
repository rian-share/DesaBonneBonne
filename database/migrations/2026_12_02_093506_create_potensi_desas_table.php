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
        // satu baris = satu kategori potensi (mis. "Potensi Perikanan") beserta tulisan lengkapnya
        Schema::create('potensi_desa', function (Blueprint $table) {
            $table->id();
            $table->string('judul', 150);
            $table->string('slug')->unique();
            $table->enum('kategori', ['Pertanian', 'Perkebunan', 'Peternakan', 'Perikanan', 'UMKM', 'Wisata'])->unique();
            $table->string('ringkasan', 300);
            $table->longText('isi_konten');
            $table->string('gambar');
            $table->boolean('is_aktif')->default(true)->index();
            $table->unsignedInteger('jumlah_dilihat')->default(0);
            $table->foreignId('penulis_id')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('potensi_desa');
    }
};
