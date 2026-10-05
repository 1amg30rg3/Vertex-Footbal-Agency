<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('trainer_achievements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('trainer_id')->constrained()->cascadeOnDelete();
            $table->json('title');
            $table->unsignedSmallInteger('year')->nullable();
            $table->string('club')->nullable();
            $table->string('logo_path')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();

            $table->index(['trainer_id', 'sort_order']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('trainer_achievements');
    }
};
