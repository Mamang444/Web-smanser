<?php

namespace App\Http\Controllers;

use App\Models\Prestasi;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Str;

class PrestasiController extends Controller
{
    public function index()
    {
        $prestasi = Prestasi::latest()->get();

        return Inertia::render('Prestasi', [
            'prestasi' => $prestasi
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required',
            'description' => 'nullable',
            'category' => 'required',
            'year' => 'required',
            'image' => 'required|image|max:2048'
        ]);

        $path = $request->file('image')->store('prestasi', 'public');

        Prestasi::create([
            'title' => $request->title,
            'slug' => Str::slug($request->title . '-' . time()),
            'description' => $request->description,
            'category' => $request->category,
            'year' => $request->year,
            'image' => $path,
        ]);

        return back();
    }

    public function show($slug)
    {
        $prestasi = Prestasi::where('slug', $slug)->firstOrFail();

        return Inertia::render('PrestasiDetail', [
            'prestasi' => $prestasi
        ]);
    }

    public function destroy($id)
    {
        Prestasi::findOrFail($id)->delete();

        return back();
    }
}
