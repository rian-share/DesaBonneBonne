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
        Schema::create('artikel', function (Blueprint $table) {
            $table->id();
            $table->string('judul');
            $table->string('slug')->unique();
            $table->string('kategori', 50)->index();
            $table->longText('isi_konten');
            $table->string('gambar_utama')->nullable();
            $table->enum('status', ['Draf', 'Terbit'])->default('Draf')->index();
            $table->unsignedInteger('jumlah_dilihat')->default(0);
            $table->foreignId('penulis_id')
                  ->constrained('users')
                  ->restrictOnDelete();
            $table->timestamp('tanggal_terbit')->nullable();
            $table->timestamps();
        });

        Schema::create('galeri', function (Blueprint $table) {
            $table->id();
            $table->string('judul', 150);
            $table->string('kategori', 50)->index();
            $table->enum('tipe', ['Foto', 'Video'])->default('Foto');
            $table->string('tautan_berkas');
            $table->text('deskripsi')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('artikel');
        Schema::dropIfExists('galeri');
    }
};
