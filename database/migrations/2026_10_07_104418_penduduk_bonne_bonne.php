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
        Schema::create('penduduks', function (Blueprint $table) {
            $table->id();
            $table->string('nik', 16)->unique();
            $table->string('no_kk', 16);
            $table->string('nama_lengkap', 150);
            $table->enum('jenis_kelamin', ['L', 'P']);
            $table->string('tempat_lahir', 100);
            $table->date('tanggal_lahir');
            $table->string('agama', 20);
            $table->string('pekerjaan', 100)->nullable(); // NULL
            $table->text('alamat');
            $table->string('rt_rw', 10);
            $table->enum('status_penduduk', ['Tetap', 'Sementara'])->default('Tetap');
            $table->enum('status_mutasi', ['Ada', 'Pindah', 'Datang', 'Meninggal'])->default('Ada');
            $table->enum('status_pernikahan', ['Belum Menikah', 'Menikah', 'Cerai Mati', 'Cerai Hidup'])->default('Belum Menikah');
            $table->timestamps();
        });

        Schema::create('penduduk_mutations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('penduduk_id')
                  ->constrained('penduduks')
                  ->onDelete('cascade');
            $table->enum('jenis_mutasi', ['Pindah', 'Datang', 'Meninggal','Ada']);
            $table->text('alasan')->nullable();
            $table->date('tanggal_mutasi');
            $table->timestamp('created_at')->useCurrent();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('penduduks');
        Schema::dropIfExists('penduduk_mutations');
    }
};
