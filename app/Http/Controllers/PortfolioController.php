<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Inertia\Inertia;
use Inertia\Response;

/**
 * The PUBLIC pages: the duo landing page and the two solo portfolios.
 * The solo portfolio pages accept public project submissions.
 */
class PortfolioController extends Controller
{
    /** GET / - the duo landing page (shows the 3 first projects of each person). */
    public function landing(): Response
    {
        return Inertia::render('Landing', [
            'gomezProjects'   => Project::ownedBy('gomez')->displayOrder()->limit(3)->get(),
            'gundranProjects' => Project::ownedBy('gundran')->displayOrder()->limit(3)->get(),
        ]);
    }

    /** GET /gomez */
    public function gomez(): Response
    {
        return Inertia::render('Portfolio/Gomez', [
            'projects' => Project::ownedBy('gomez')->displayOrder()->get(),
        ]);
    }

    /** GET /gundran */
    public function gundran(): Response
    {
        return Inertia::render('Portfolio/Gundran', [
            'projects' => Project::ownedBy('gundran')->displayOrder()->get(),
        ]);
    }
}
