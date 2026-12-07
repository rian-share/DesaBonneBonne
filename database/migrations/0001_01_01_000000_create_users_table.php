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
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->enum('role', [
                'kades',
                'sekdes',
                'kaur_perencanaan',
                'kaur_keuangan',
                'kasi_pemerintahan',
                'kasi_kesra',
                'kasi_pelayanan',
            ])->default('kasi_pelayanan');
            $table->string('nama_operator', 100);
            $table->string('jabatan', 100);
            $table->string('nip_nipd', 50)->nullable();
            $table->string('username', 50)->unique();
            $table->string('email', 100)->unique();
            $table->string('no_hp', 20)->nullable();
            $table->string('password', 255);
            $table->string('foto_profil', 255)->nullable();
            $table->string('tanda_tangan_path', 255)->nullable();
            $table->boolean('is_active')->default(true);

            $table->rememberToken();
            $table->timestamps();
        });

        Schema::create('password_reset_tokens', function (Blueprint $table) {
            $table->string('email')->primary();
            $table->string('token');
            $table->timestamp('created_at')->nullable();
        });

        Schema::create('sessions', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->foreignId('user_id')->nullable()->index();
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->longText('payload');
            $table->integer('last_activity')->index();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('users');
        Schema::dropIfExists('password_reset_tokens');
        Schema::dropIfExists('sessions');
    }
};
