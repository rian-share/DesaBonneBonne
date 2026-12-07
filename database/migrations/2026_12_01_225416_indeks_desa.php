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
        Schema::create('indeks_dimensi', function (Blueprint $table) {
            $table->unsignedTinyInteger('id')->primary();
            $table->string('kode', 5)->unique();
            $table->string('nama', 100);
            $table->unsignedTinyInteger('urutan');
        });

        Schema::create('indeks_sub_dimensi', function (Blueprint $table) {
            $table->unsignedTinyInteger('id')->primary();
            $table->unsignedTinyInteger('dimensi_id');
            $table->string('kode', 5)->unique();
            $table->string('nama', 100);
            $table->unsignedSmallInteger('skor_maks_default');
            $table->unsignedTinyInteger('urutan');
            $table->foreign('dimensi_id')->references('id')->on('indeks_dimensi');
        });

        Schema::create('indeks_status', function (Blueprint $table) {
            $table->unsignedTinyInteger('id')->primary();
            $table->string('nama', 30)->unique();
            $table->decimal('nilai_min', 5, 2);
            $table->decimal('nilai_max', 5, 2);
            $table->string('tingkat_kemandirian', 30);
            $table->unsignedTinyInteger('peringkat')->unique();
        });

        Schema::create('indeks_desa', function (Blueprint $table) {
            $table->id();
            $table->unsignedSmallInteger('tahun')->unique();
            $table->decimal('nilai_indeks', 5, 2);
            $table->unsignedTinyInteger('status_id');
            $table->date('tanggal_pemutakhiran')->nullable();
            $table->timestamps();

            $table->foreign('status_id')->references('id')->on('indeks_status');
        });

        Schema::create('indeks_desa_skor', function (Blueprint $table) {
            $table->foreignId('indeks_desa_id')->constrained('indeks_desa')->cascadeOnDelete();
            $table->unsignedTinyInteger('sub_dimensi_id');
            $table->unsignedSmallInteger('skor');
            $table->unsignedSmallInteger('skor_maks');
            $table->primary(['indeks_desa_id', 'sub_dimensi_id']);
            $table->foreign('sub_dimensi_id')->references('id')->on('indeks_sub_dimensi');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // urutan kebalikan dari up(), agar tabel yang dirujuk foreign key di-drop terakhir
        Schema::dropIfExists('indeks_desa_skor');
        Schema::dropIfExists('indeks_desa');
        Schema::dropIfExists('indeks_status');
        Schema::dropIfExists('indeks_sub_dimensi');
        Schema::dropIfExists('indeks_dimensi');
    }
};
