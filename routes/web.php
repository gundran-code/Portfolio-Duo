<?php

use App\Http\Controllers\ContactController;
use App\Http\Controllers\PortfolioController;
use App\Http\Controllers\PublicProjectController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PortfolioController::class, 'landing'])->name('landing');
Route::get('/gomez', [PortfolioController::class, 'gomez'])->name('portfolio.gomez');
Route::get('/gundran', [PortfolioController::class, 'gundran'])->name('portfolio.gundran');
Route::get('/projects/{owner}/create', [PublicProjectController::class, 'create'])
    ->where('owner', 'gundran|gomez')
    ->name('projects.create');
Route::post('/projects/{owner}', [PublicProjectController::class, 'store'])
    ->where('owner', 'gundran|gomez')
    ->middleware('throttle:5,1')
    ->name('projects.store');
Route::get('/projects/{owner}/{project}/edit', [PublicProjectController::class, 'edit'])
    ->where('owner', 'gundran|gomez')
    ->whereNumber('project')
    ->name('projects.edit');
Route::put('/projects/{owner}/{project}', [PublicProjectController::class, 'update'])
    ->where('owner', 'gundran|gomez')
    ->whereNumber('project')
    ->middleware('throttle:10,1')
    ->name('projects.update');
Route::delete('/projects/{owner}/{project}', [PublicProjectController::class, 'destroy'])
    ->where('owner', 'gundran|gomez')
    ->whereNumber('project')
    ->middleware('throttle:10,1')
    ->name('projects.destroy');
Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');
