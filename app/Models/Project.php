<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    /** The two portfolios that live in this app. */
    public const OWNERS = [
        'gomez'   => 'Robimae S. Gomez',
        'gundran' => 'Czarina Gundran',
    ];

    /** Suggested categories shown in the form (the field itself is free text). */
    public const CATEGORIES = [
        'Full Stack',
        'Frontend',
        'Mobile App',
        'UI/UX Design',
        '3D Modeling',
        'Academic Lab',
        'Other',
    ];

    /**
     * Mass-assignable fields. Anything not listed here is ignored by
     * Project::create() / $project->update(), which protects us from
     * mass-assignment attacks (e.g. someone sending "id" or "created_at").
     */
    protected $fillable = [
        'owner',
        'title',
        'category',
        'description',
        'tech_stack',
        'project_url',
        'repo_url',
        'image',
        'date_completed',
        'display_order',
    ];

    protected $casts = [
        'date_completed' => 'date:Y-m-d',
        'display_order'  => 'integer',
    ];

    /** Extra attributes that are always sent to React. */
    protected $appends = ['image_url', 'tech_list'];

    /** Public URL of the cover image (works for seeded and uploaded files). */
    protected function imageUrl(): Attribute
    {
        return Attribute::get(function () {
            if (! $this->image) {
                return null;
            }

            // Seeded images live in /public/images, uploads live in /storage/app/public.
            return str_starts_with($this->image, 'images/')
                ? asset($this->image)
                : asset('storage/'.$this->image);
        });
    }

    /** "Laravel, React" -> ["Laravel", "React"] */
    protected function techList(): Attribute
    {
        return Attribute::get(fn () => collect(explode(',', (string) $this->tech_stack))
            ->map(fn ($t) => trim($t))
            ->filter()
            ->values()
            ->all());
    }

    /** True when the image was uploaded through the form (and can be deleted from disk). */
    public function hasUploadedImage(): bool
    {
        return $this->image && ! str_starts_with($this->image, 'images/');
    }

    public function scopeOwnedBy($query, string $owner)
    {
        return $query->where('owner', $owner);
    }

    /** Order used everywhere: manual order first, newest work next. */
    public function scopeDisplayOrder($query)
    {
        return $query->orderBy('display_order')->orderByDesc('date_completed')->orderBy('id');
    }
}
