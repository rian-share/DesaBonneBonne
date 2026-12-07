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
        Schema::create('categories_listing', function (Blueprint $table) {
            $table->id();
            $table->string('nama_kategori', 50);
            $table->string('icon_marker', 255);
            $table->timestamps();
        });

        Schema::create('listings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')
                ->constrained('categories_listing')
                ->onDelete('restrict');
            $table->string('nama_listing', 150);
            $table->text('deskripsi')->nullable();
            $table->text('alamat_lengkap');
            $table->decimal('latitude', 10, 8);
            $table->decimal('longitude', 11, 8);
            $table->string('kontak_pemilik', 30)->nullable();
            $table->string('jam_operasional', 100)->nullable();
            $table->string('rentang_harga', 100)->nullable();
            $table->json('foto_json')->nullable();
            $table->boolean('status_aktif')->default(true);
            $table->timestamp('created_at')->useCurrent();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('categories_listing');
        Schema::dropIfExists('listings');
    }
};
