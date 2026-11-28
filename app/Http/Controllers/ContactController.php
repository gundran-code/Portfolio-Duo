<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

/**
 * "Commission Duo" form on the landing page.
 * It only validates on the server and answers with a flash message (nothing is stored or emailed).
 */
class ContactController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'target'  => ['required', 'in:gundran,both,gomez'],
            'name'    => ['required', 'string', 'min:2', 'max:80'],
            'email'   => ['required', 'email', 'max:120'],
            'message' => ['required', 'string', 'min:10', 'max:1000'],
        ], [
            'name.required'    => 'Please enter your name.',
            'email.email'      => 'Please enter a valid email, like name@example.com.',
            'message.min'      => 'Your message should be at least :min characters.',
        ]);

        $first = explode(' ', trim($data['name']))[0];

        return back()->with('success', "Thank you, {$first}! Your inquiry was validated (demo form: nothing is sent).");
    }
}
