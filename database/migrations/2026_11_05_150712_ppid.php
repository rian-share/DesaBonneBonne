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
        Schema::create('ppid_sub_kategoris', function (Blueprint $table) {
            $table->id();
            $table->enum('kategori_ppid', ['Berkala', 'Serta Merta', 'Setiap Saat']);
            $table->string('nama_sub_kategori'); // Contoh: 'Informasi tentang Peraturan, Keputusan, dan/atau Kebijakan'
            $table->text('deskripsi')->nullable();
            $table->timestamps();
        });

        Schema::create('ppid_documents', function (Blueprint $table) {
            $table->id();
            $table->foreignId('ppid_sub_kategori_id')
                  ->constrained('ppid_sub_kategoris')
                  ->onDelete('cascade');
                  
            $table->string('nama_dokumen');
            $table->string('file_path');
            $table->string('file_size')->nullable(); 
            $table->unsignedInteger('download_count')->default(0);
            $table->date('tanggal_terbit');
            $table->boolean('is_published')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ppid_sub_kategoris');
        Schema::dropIfExists('ppid_documents');
    }
};
