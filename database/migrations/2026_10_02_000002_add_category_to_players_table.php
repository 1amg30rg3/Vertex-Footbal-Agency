<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasColumn('players', 'category')) {
            return;
        }

        Schema::table('players', function (Blueprint $table) {
            $table->string('category', 20)->default('youth')->index()->after('status');
        });
    }

    public function down(): void
    {
        Schema::table('players', function (Blueprint $table) {
            $table->dropColumn('category');
        });
    }
};
