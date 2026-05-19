<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use App\Models\Announcement;
use App\Models\News;

class AnnouncementController extends Controller
{
    public function all()
    {
        $announcements = Announcement::latest()->paginate(9);

        return Inertia::render('Announcement/Index', [
            'pengumuman' => $announcements
        ]);
    }

    public function index()
    {
        return Inertia::render('Dashboard', [
            'news' => News::latest()->get(),
            'announcements' => Announcement::latest()->get(),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required',
            'content' => 'required',
            'image' => 'nullable|image|max:2048'
        ]);

        $path = null;

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('announcements', 'public');
        }

        $slug = Str::slug($request->title);
        $count = Announcement::where('slug', 'LIKE', "{$slug}%")->count();

        if ($count > 0) {
            $slug .= '-' . ($count + 1);
        }
        Announcement::create([
            'title' => $request->title,
            'slug' => $slug,
            'content' => $request->content,
            'image' => $path,
            'published_at' => now()
        ]);

        return redirect('/admin/dashboard');
    }

    public function show($slug)
    {
        $announcement = \App\Models\Announcement::where('slug', $slug)->firstOrFail();

        return Inertia::render('Announcement/Show', [
            'announcement' => $announcement,
            'latest' => \App\Models\Announcement::latest()->take(5)->get()
        ]);
    }
}
