<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\PostController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\NewsController;
use App\Http\Controllers\AnnouncementController;
use App\Models\News;
use App\Models\Announcement;
use App\Http\Controllers\PrestasiController;

Route::get('/', function () {
    return Inertia::render('Home', [
        'news' => News::latest()->get(),
        'announcements' => Announcement::latest()->take(4)->get(),
    ]);
});

Route::post('/posts', [PostController::class, 'store']);

Route::get('/login', function () {
    return Inertia::render('Login');
});


Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth')->group(function () {

    Route::get('/admin/dashboard', [NewsController::class, 'index']);

    Route::post('/admin/news', [NewsController::class, 'store']);

    Route::get('/admin/news/delete/{id}', [NewsController::class, 'destroy']);
});

Route::get('/news', [NewsController::class, 'list']);
Route::get('/news/{slug}', [NewsController::class, 'show']);

Route::get('/admin/announcement', [AnnouncementController::class, 'index']);
Route::post('/admin/announcement', [AnnouncementController::class, 'store']);

Route::get('/admin/announcement/delete/{id}', function ($id) {
    \App\Models\Announcement::findOrFail($id)->delete();
    return back();
});
Route::get('/pengumuman', [AnnouncementController::class, 'all']);
Route::get('/pengumuman/{slug}', [AnnouncementController::class, 'show']);

Route::get('/profil', function () {
    return Inertia::render('Profile/Index');
});

Route::get('/galeri', function () {
    return Inertia::render('Gallery/Index');
});

use App\Http\Controllers\GalleryController;

Route::get('/galeri', [GalleryController::class, 'index']);

Route::middleware('auth')->group(function () {
    Route::post('/admin/gallery', [GalleryController::class, 'store']);
    Route::get('/admin/gallery/delete/{id}', [GalleryController::class, 'destroy']);
});

// Route::get('/prestasi', function () {
//     return Inertia::render('Prestasi');
// });

Route::get('/prestasi', [PrestasiController::class, 'index']);

Route::post('/admin/prestasi', [PrestasiController::class, 'store']);

Route::get('/admin/prestasi/delete/{id}', [PrestasiController::class, 'destroy']);

Route::get('/prestasi/{slug}', [PrestasiController::class, 'show']);

use App\Http\Controllers\TeacherController;

Route::get('/profil/guru', [TeacherController::class, 'index']);

Route::post('/admin/guru', [TeacherController::class, 'store']);

Route::get('/admin/guru/delete/{id}', [TeacherController::class, 'destroy']);

Route::get('/profil/history', function () {
    return Inertia::render('History');
});