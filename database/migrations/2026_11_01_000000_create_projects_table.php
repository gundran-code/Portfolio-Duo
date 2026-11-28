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
        Schema::create('projects', function (Blueprint $table) {
            $table->id();

            // Whose portfolio the project belongs to: "gomez" or "gundran".
            $table->string('owner', 20)->index();
            $table->string('title', 100);
            $table->string('category', 50);
            $table->text('description');
            $table->string('tech_stack', 150);          // comma-separated, e.g. "Laravel, React, Tailwind"
            $table->string('project_url')->nullable();  // live demo
            $table->string('repo_url')->nullable();     // GitHub repository
            $table->string('image')->nullable();        // path of the uploaded cover image
            $table->date('date_completed');
            $table->unsignedSmallInteger('display_order')->default(0);

            $table->timestamps();

            // A person cannot have two projects with the same title.
            $table->unique(['owner', 'title']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};
