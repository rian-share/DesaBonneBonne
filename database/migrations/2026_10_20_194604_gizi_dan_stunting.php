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
        Schema::create('gizi_stunting', function (Blueprint $table) {
            $table->id();
            $table->foreignId('penduduk_id')->constrained('penduduks')->cascadeOnDelete();
            // $table->foreignId('listing_id')->nullable()->constrained('listings')->nullOnDelete();
            $table->date('tanggal_pemeriksaan');
            $table->integer('usia_bulan');
            $table->decimal('berat_badan', 5, 2);
            $table->decimal('tinggi_badan', 5, 2);
            $table->decimal('lingkar_kepala', 4, 2)->nullable();
            $table->decimal('zscore_tb_u', 4, 2)->nullable();
            $table->decimal('zscore_bb_u', 4, 2)->nullable();
            $table->enum('status_stunting', ['Sangat Pendek', 'Pendek', 'Normal', 'Tinggi'])->nullable();
            $table->enum('status_gizi', ['Gizi Buruk', 'Gizi Kurang', 'Gizi Baik', 'Gizi Lebih'])->nullable();
            $table->boolean('is_stunted')->storedAs("status_stunting IN ('Sangat Pendek', 'Pendek')");
            $table->boolean('is_pmt')->default(false);
            $table->text('catatan_kesehatan')->nullable();
            $table->timestamp('created_at')->useCurrent();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('stunting_records');
    }
};
