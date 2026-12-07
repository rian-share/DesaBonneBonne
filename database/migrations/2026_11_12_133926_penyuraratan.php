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
        Schema::create('jenis_surat', function (Blueprint $table) {
            $table->id();
            $table->string('kode_surat', 20);       // Contoh: 'SKTM', 'SKU'
            $table->string('nama_surat', 100);                // Contoh: 'Surat Keterangan Usaha'
            $table->json('persyaratan_json');                 // Array syarat berkas: ["Foto KTP", "Foto KK"]
            $table->json('form_schema_json')->nullable();     // Skema form input dinamis
            $table->string('template_file', 255);             // Path file Blade PDF template
            $table->boolean('is_active')->default(true);
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('pengajuan_surat', function (Blueprint $table) {
            $table->id();
            $table->string('nomor_pengajuan', 50)->unique();
            $table->string('nomor_surat', 100)->unique()->nullable();
            $table->foreignId('penduduk_id')
                ->constrained('penduduks')
                ->restrictOnDelete();
            $table->foreignId('pemohon_penduduk_id')
                ->nullable()
                ->constrained('penduduks')
                ->nullOnDelete();
            $table->enum('hubungan_pemohon', [
                'Diri_Sendiri',
                'Anak',
                'Orang_Tua',
                'Pasangan',
                'Anggota_Keluarga',
                'Kuasa',
            ])->default('Diri_Sendiri');
            $table->foreignId('jenis_surat_id')
                ->constrained('jenis_surat')
                ->restrictOnDelete();
            $table->string('email', 191);
            $table->string('no_hp', 20)->nullable();
            $table->enum('metode_pengambilan', ['Softfile_Email', 'Cetak_Di_Kantor'])
                ->default('Softfile_Email');
            $table->json('form_data_json')->nullable();
            $table->json('dokumen_syarat_json');
            $table->string('file_surat_pdf', 255)->nullable();
            $table->string('qr_code_token', 64)->unique()->nullable();
            $table->enum('status', [
                'Pending',
                'Diverifikasi_Pelayanan',
                'Diparaf',
                'Disetujui',
                'Ditolak',
            ])->default('Pending');
            $table->text('alasan_penolakan')->nullable();
            $table->foreignId('rejected_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();
            $table->dateTime('rejected_at')->nullable();
            $table->foreignId('verified_by_pelayanan')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();
            $table->dateTime('verified_at_pelayanan')->nullable();
            $table->foreignId('paraf_by_user_id')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();
            $table->dateTime('paraf_at')->nullable();
            $table->enum('jenis_pengesahan', ['Langsung', 'Atas_Nama', 'Plt', 'Plh'])
                ->default('Langsung');
            $table->foreignId('delegated_from_user_id' )
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();
            $table->foreignId('signed_by_user_id')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();
            $table->string('alasan_delegasi', 255)->nullable();
            $table->string('signer_title', 150)->nullable();
            $table->string('signature_image_path', 255)->nullable();
            $table->dateTime('signed_at')->nullable();
            $table->dateTime('email_sent_at')->nullable();
            $table->timestamps();
            $table->softDeletes();
            $table->index('status');
            $table->index('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('jenis_surat');
        Schema::dropIfExists('pengajuan_surat');
    }
};
