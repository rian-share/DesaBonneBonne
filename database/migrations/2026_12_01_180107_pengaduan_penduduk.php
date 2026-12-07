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
        Schema::create('pengaduan', function (Blueprint $table) {
            $table->id();
            $table->string('nomor_tiket', 30)->unique();
            $table->foreignId('penduduk_id')->nullable()->constrained('penduduks')->nullOnDelete();
           $table->boolean('is_anonymous')->default(false);
            $table->string('nama_pelapor', 100)->nullable();
            $table->string('email', 100)->nullable();
            $table->string('no_telp', 25)->nullable();
            $table->string('kategori', 60);
            $table->string('judul', 200);
            $table->string('lokasi')->nullable();
            $table->text('isi_pengaduan');
            $table->string('bukti_foto')->nullable();
            $table->enum('status', ['Menunggu', 'Diproses', 'Selesai', 'Ditolak'])
                ->default('Menunggu')
                ->index();
            $table->text('tanggapan_admin')->nullable();
            $table->foreignId('responded_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();
            $table->timestamp('responded_at')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pengaduan');
    }
};
