<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

/**
 * Starter content so both portfolios are not empty on the first run.
 * Gomez's rows come from her original portfolio.
 * Gundran's rows are SAMPLES - edit or delete them from /admin/projects.
 */
class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        $rows = [
            // ---------------- Gomez ----------------
            [
                'owner' => 'gomez', 'display_order' => 1,
                'title' => 'IT LAB CARE', 'category' => 'Full Stack',
                'description' => 'This school project practices object-oriented design in Flutter and basic database logic: adding and editing student entries, searching records with queries, and keeping grades organized in one place.',
                'tech_stack' => 'Flutter, HTML, CSS',
                'image' => 'images/gomez/proj-6.jpg', 'date_completed' => '2025-06-20',
            ],
            [
                'owner' => 'gomez', 'display_order' => 2,
                'title' => 'IT LAB CARE APK', 'category' => 'Mobile App',
                'description' => 'A frontend lab where I practiced semantic markup, Flexbox layouts, and responsive breakpoints so one page works on phones, tablets, and desktops.',
                'tech_stack' => 'Flutter, Dart',
                'image' => 'images/gomez/proj-7.jpg', 'date_completed' => '2025-10-15',
            ],
            [
                'owner' => 'gomez', 'display_order' => 3,
                'title' => 'Naruto', 'category' => '3D Modeling',
                'description' => 'A 3D modeling project focusing on character design and animation for a popular anime series.',
                'tech_stack' => '3D Blender',
                'image' => 'images/gomez/proj-4.jpg', 'date_completed' => '2026-03-10',
            ],

            // ---------------- Gundran (sample data) ----------------
            [
                'owner' => 'gundran', 'display_order' => 1,
                'title' => 'Personal Portfolio Website', 'category' => 'Frontend',
                'description' => 'My first portfolio website: a responsive, accessible one-page site with a working navigation menu and a validated contact form.',
                'tech_stack' => 'HTML5, Tailwind CSS, JavaScript',
                'repo_url' => 'https://github.com/', 'date_completed' => '2026-09-15',
            ],
            [
                'owner' => 'gundran', 'display_order' => 2,
                'title' => 'UI Design Mockups', 'category' => 'UI/UX Design',
                'description' => 'Interface mockups for mobile and web screens, focusing on clean layouts, consistent colors, and easy-to-read typography.',
                'tech_stack' => 'Figma, Canva',
                'date_completed' => '2026-08-01',
            ],
            [
                'owner' => 'gundran', 'display_order' => 3,
                'title' => 'Flutter Practice App', 'category' => 'Mobile App',
                'description' => 'A small practice app made while learning Flutter: screens, navigation, and simple forms with validation.',
                'tech_stack' => 'Flutter, Dart',
                'date_completed' => '2026-10-10',
            ],
        ];

        foreach ($rows as $row) {
            Project::updateOrCreate(
                ['owner' => $row['owner'], 'title' => $row['title']],
                $row,
            );
        }
    }
}
