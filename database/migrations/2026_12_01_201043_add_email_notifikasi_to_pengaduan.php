<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('pengaduan', function (Blueprint $table) {
            // status terakhir yang berhasil diberitahukan ke pelapor lewat email
            $table->string('email_status_terkirim', 20)->nullable()->after('responded_at');
            $table->timestamp('email_sent_at')->nullable()->after('email_status_terkirim');
            // pesan error pengiriman terakhir; null berarti tidak ada kegagalan tertunda
            $table->text('email_error')->nullable()->after('email_sent_at');
        });
    }

    public function down(): void
    {
        Schema::table('pengaduan', function (Blueprint $table) {
            $table->dropColumn(['email_status_terkirim', 'email_sent_at', 'email_error']);
        });
    }
};
