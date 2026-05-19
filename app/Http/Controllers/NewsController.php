<?php

namespace App\Http\Controllers;

use App\Models\Gallery;
use Illuminate\Http\Request;
use App\Models\News;
use App\Models\Announcement;
use Inertia\Inertia;
use Illuminate\Support\Str;
use App\Models\Prestasi;
use App\Models\Teacher;

class NewsController extends Controller
{
    public function index()
    {

        return Inertia::render('Admin/Dashboard', [
            'news' => News::latest()->get(),
            'announcements' => Announcement::latest()->get(),
            'galleries' => Gallery::latest()->get(),
            'prestasis' => Prestasi::latest()->get(),
            'teachers' => Teacher::latest()->get(),
        ]);
    }

    public function store(Request $request)
    {
        $slug = Str::slug($request->title);

        $count = News::where('slug', 'like', "$slug%")->count();
        if ($count > 0) {
            $slug .= '-' . ($count + 1);
        }

        $path = null;

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('news', 'public');
        }

        News::create([
            'title' => $request->title,
            'slug' => $slug,
            'content' => $request->content,
            'image' => $path
        ]);

        return redirect()->back();
    }

    public function destroy($id)
    {
        News::find($id)->delete();

        return redirect()->back();
    }

    public function show($slug)
    {
        // 🔥 ambil berita berdasarkan slug
        $news = News::where('slug', $slug)->firstOrFail();

        // 🔥 ambil 5 berita terbaru untuk sidebar
        $latest = News::latest()->take(5)->get();

        return Inertia::render('News/Show', [
            'news' => $news,
            'latest' => $latest
        ]);
    }

    public function announcements()
    {
        $announcements = Announcement::latest()->paginate(9);

        return Inertia::render('Pengumuman/Index', [
            'pengumuman' => $announcements
        ]);
    }

    public function list()
    {
        // BERITA UTAMA (SELALU TERBARU)
        $featuredNews = \App\Models\News::latest()->first();

        // LIST BERITA LAIN
        $news = \App\Models\News::where('id', '!=', $featuredNews->id)
            ->latest()
            ->paginate(8);

        return Inertia::render('News/Index', [
            'featuredNews' => $featuredNews,
            'news' => $news
        ]);
    }
}
