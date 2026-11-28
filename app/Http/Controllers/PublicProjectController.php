<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class PublicProjectController extends Controller
{
    public function create(string $owner): Response
    {
        return Inertia::render('Portfolio/ProjectForm', [
            'owner' => $owner,
            'ownerName' => Project::OWNERS[$owner],
            'project' => null,
        ]);
    }

    public function store(Request $request, string $owner): RedirectResponse
    {
        $data = $request->validate($this->rules($owner, imageRequired: true), $this->messages());
        $data['owner'] = $owner;
        $data['category'] = '';
        $data['image'] = $request->file('image')->store('projects', 'public');
        $data['display_order'] = min(
            999,
            ((int) (Project::ownedBy($owner)->max('display_order') ?? -1)) + 1,
        );

        Project::create($data);

        return to_route('portfolio.'.$owner)
            ->with('success', "Project \"{$data['title']}\" was added to the portfolio.");
    }

    public function edit(string $owner, Project $project): Response
    {
        $this->ensureOwner($owner, $project);

        return Inertia::render('Portfolio/ProjectForm', [
            'owner' => $owner,
            'ownerName' => Project::OWNERS[$owner],
            'project' => $project,
        ]);
    }

    public function update(Request $request, string $owner, Project $project): RedirectResponse
    {
        $this->ensureOwner($owner, $project);
        $data = $request->validate($this->rules($owner, $project), $this->messages());

        if ($request->hasFile('image')) {
            $oldImage = $project->image;
            $data['image'] = $request->file('image')->store('projects', 'public');
            $project->update($data);

            if ($project->hasUploadedImage() && $oldImage && ! str_starts_with($oldImage, 'images/')) {
                Storage::disk('public')->delete($oldImage);
            }
        } else {
            $project->update($data);
        }

        return to_route('portfolio.'.$owner)
            ->with('success', "Project \"{$project->title}\" was updated.");
    }

    public function destroy(string $owner, Project $project): RedirectResponse
    {
        $this->ensureOwner($owner, $project);
        $title = $project->title;
        $image = $project->image;
        $hasUploadedImage = $project->hasUploadedImage();

        $project->delete();

        if ($hasUploadedImage && $image) {
            Storage::disk('public')->delete($image);
        }

        return to_route('portfolio.'.$owner)
            ->with('success', "Project \"{$title}\" was deleted.");
    }

    private function rules(string $owner, ?Project $project = null, bool $imageRequired = false): array
    {
        return [
            'title' => [
                'required',
                'string',
                'min:2',
                'max:100',
                Rule::unique('projects', 'title')
                    ->where(fn ($query) => $query->where('owner', $owner))
                    ->ignore($project?->id),
            ],
            'description' => ['required', 'string', 'max:2000'],
            'tech_stack' => ['required', 'string', 'max:150'],
            'date_completed' => ['required', 'date', 'before_or_equal:today'],
            'project_url' => ['nullable', 'url:http,https', 'max:255'],
            'image' => [
                $imageRequired ? 'required' : 'nullable',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:2048',
            ],
        ];
    }

    private function messages(): array
    {
        return [
            'title.required' => 'Enter the project name.',
            'title.min' => 'The project name must be at least :min characters.',
            'title.unique' => 'This portfolio already has a project with that name.',
            'description.required' => 'Add details about the project.',
            'tech_stack.required' => 'List the tools or technologies used.',
            'date_completed.required' => 'Choose the project completion date.',
            'date_completed.before_or_equal' => 'The project date cannot be in the future.',
            'project_url.url' => 'Enter a complete link beginning with http:// or https://.',
            'image.required' => 'Choose an image for the project.',
            'image.image' => 'The project image must be a valid image file.',
            'image.mimes' => 'Use a JPG, PNG, or WEBP image.',
            'image.max' => 'The image must be 2 MB or smaller.',
        ];
    }

    private function ensureOwner(string $owner, Project $project): void
    {
        abort_unless($project->owner === $owner, 404);
    }
}
