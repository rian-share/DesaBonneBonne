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
        Schema::create('apbdes_kelompoks', function (Blueprint $table) {
            $table->id();
            $table->year('tahun_anggaran');
            $table->enum('jenis', ['Pendapatan', 'Belanja', 'Pembiayaan']);
            $table->string('nama_kelompok', 150);
            $table->timestamps();            
            $table->index(['tahun_anggaran', 'jenis']);
        });

        Schema::create('apbdes_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('kelompok_id')
                  ->constrained('apbdes_kelompoks')
                  ->onDelete('cascade');
            $table->string('uraian', 200);
            $table->decimal('anggaran', 15, 2);
            $table->boolean('is_published')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('apbdes_kelompoks');
        Schema::dropIfExists('apbdes_items');
    }
};
