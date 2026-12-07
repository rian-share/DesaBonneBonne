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
        Schema::create('bansos_programs', function (Blueprint $table) {
            $table->id();
            $table->string('nama_program', 100);
            $table->string('sumber_dana', 100);
            $table->year('tahun');
            $table->unsignedInteger('kuota')->nullable(); // Dibuat nullable
            $table->timestamps();
        });

        Schema::create('bansos_beneficiaries', function (Blueprint $table) {
            $table->id();
            $table->foreignId('bansos_program_id')
                ->constrained('bansos_programs')
                ->cascadeOnDelete();
            $table->foreignId('penduduk_id')
                ->constrained('penduduks')
                ->cascadeOnDelete();
            $table->unsignedInteger('skor_kelayakan')->nullable();
            $table->text('alasan_usulan')->nullable();
            $table->enum('status_penerima', ['Usulan', 'Layak', 'Terdaftar','DiTolak'])
                ->default('Usulan');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bansos_programs');
        Schema::dropIfExists('bansos_beneficiaries');
    }
};
