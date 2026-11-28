<?php

namespace Tests\Feature;

use App\Models\Project;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class PublicProjectSubmissionTest extends TestCase
{
    use RefreshDatabase;

    public function test_anyone_can_add_a_project_to_the_portfolio_in_the_url(): void
    {
        Storage::fake('public');

        $response = $this->post('/projects/gundran', [
            ...$this->validProjectData('Portfolio test project'),
            'description' => 'A project built for the portfolio.',
            'owner' => 'gomez',
            'display_order' => 999,
        ]);

        $response->assertRedirect(route('portfolio.gundran'));
        $this->assertDatabaseHas('projects', [
            'owner' => 'gundran',
            'title' => 'Portfolio test project',
            'description' => 'A project built for the portfolio.',
            'tech_stack' => 'React, Tailwind CSS',
            'display_order' => 0,
            'category' => '',
            'project_url' => null,
        ]);
        $project = Project::where('title', 'Portfolio test project')->firstOrFail();
        Storage::disk('public')->assertExists($project->image);
    }

    public function test_project_form_requires_image_title_details_tools_and_date_but_not_link(): void
    {
        $this->from('/projects/gomez/create')
            ->post('/projects/gomez', [
                'title' => '',
                'description' => '',
                'tech_stack' => '',
                'date_completed' => '',
                'project_url' => '',
            ])
            ->assertSessionHasErrors(['image', 'title', 'description', 'tech_stack', 'date_completed']);

        $this->from('/projects/gomez/create')
            ->post('/projects/gomez', [
                ...$this->validProjectData('Optional link project'),
                'description' => 'A project with no link.',
                'project_url' => '',
            ])
            ->assertRedirect(route('portfolio.gomez'));

        $this->assertDatabaseHas('projects', [
            'owner' => 'gomez',
            'title' => 'Optional link project',
            'description' => 'A project with no link.',
            'project_url' => null,
        ]);
    }

    public function test_public_project_can_be_edited_and_its_image_is_kept_when_not_replaced(): void
    {
        Storage::fake('public');
        $project = Project::create([
            'owner' => 'gomez',
            'title' => 'Original project',
            'category' => 'Frontend',
            'description' => 'An older project description.',
            'tech_stack' => 'HTML',
            'project_url' => null,
            'repo_url' => null,
            'image' => $this->fakeImage()->store('projects', 'public'),
            'date_completed' => today()->toDateString(),
            'display_order' => 0,
        ]);
        $originalImage = $project->image;

        $this->get("/projects/gomez/{$project->id}/edit")
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Portfolio/ProjectForm')
                ->where('owner', 'gomez')
                ->where('project.id', $project->id));

        $this->put("/projects/gomez/{$project->id}", [
            'title' => 'Updated project',
            'description' => 'Updated project details.',
            'tech_stack' => 'React, Tailwind CSS',
            'date_completed' => today()->toDateString(),
            'project_url' => '',
        ])->assertRedirect(route('portfolio.gomez'));

        $this->assertDatabaseHas('projects', [
            'id' => $project->id,
            'owner' => 'gomez',
            'title' => 'Updated project',
            'description' => 'Updated project details.',
            'tech_stack' => 'React, Tailwind CSS',
            'project_url' => null,
            'image' => $originalImage,
            'category' => 'Frontend',
        ]);
        Storage::disk('public')->assertExists($originalImage);
    }

    public function test_project_cannot_be_edited_from_another_owners_portfolio(): void
    {
        $project = Project::create([
            'owner' => 'gundran',
            'title' => 'Gundran project',
            'category' => '',
            'description' => '',
            'tech_stack' => 'Figma',
            'date_completed' => today()->toDateString(),
            'display_order' => 0,
        ]);

        $this->get("/projects/gomez/{$project->id}/edit")->assertNotFound();
        $this->put("/projects/gomez/{$project->id}", [
            'title' => 'Stolen edit',
            'tech_stack' => 'Other',
            'date_completed' => today()->toDateString(),
        ])->assertNotFound();
    }

    public function test_project_can_be_deleted_and_its_uploaded_image_is_removed(): void
    {
        Storage::fake('public');
        $image = $this->fakeImage()->store('projects', 'public');
        $project = Project::create([
            'owner' => 'gundran',
            'title' => 'Project to delete',
            'category' => '',
            'description' => 'A temporary project.',
            'tech_stack' => 'HTML',
            'image' => $image,
            'date_completed' => today()->toDateString(),
            'display_order' => 0,
        ]);

        $this->delete("/projects/gundran/{$project->id}")
            ->assertRedirect(route('portfolio.gundran'))
            ->assertSessionHas('success', 'Project "Project to delete" was deleted.');

        $this->assertDatabaseMissing('projects', ['id' => $project->id]);
        Storage::disk('public')->assertMissing($image);
    }

    public function test_project_cannot_be_deleted_from_another_owners_portfolio(): void
    {
        $project = Project::create([
            'owner' => 'gundran',
            'title' => 'Protected project',
            'category' => '',
            'description' => '',
            'tech_stack' => 'Figma',
            'date_completed' => today()->toDateString(),
            'display_order' => 0,
        ]);

        $this->delete("/projects/gomez/{$project->id}")->assertNotFound();
        $this->assertDatabaseHas('projects', ['id' => $project->id, 'owner' => 'gundran']);
    }

    public function test_public_submission_is_rate_limited(): void
    {
        Storage::fake('public');

        for ($index = 0; $index < 5; $index++) {
            $this->post('/projects/gomez', $this->validProjectData("Rate limit project {$index}"))
                ->assertRedirect(route('portfolio.gomez'));
        }

        $this->post('/projects/gomez', $this->validProjectData('Rate limit overflow'))
            ->assertStatus(429);
    }

    public function test_admin_and_login_routes_are_removed(): void
    {
        $this->get('/admin/projects')->assertNotFound();
        $this->get('/login')->assertNotFound();
    }

    private function validProjectData(string $title): array
    {
        return [
            'title' => $title,
            'description' => 'A project description for testing.',
            'tech_stack' => 'React, Tailwind CSS',
            'project_url' => null,
            'date_completed' => today()->toDateString(),
            'image' => $this->fakeImage(),
        ];
    }

    private function fakeImage(): UploadedFile
    {
        $png = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAAAAAA6fptVAAAACklEQVR4nGNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==');

        return UploadedFile::fake()->createWithContent('project.png', $png);
    }
}
