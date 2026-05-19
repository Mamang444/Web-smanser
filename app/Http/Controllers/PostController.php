<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Models\Announcement;
use Inertia\Inertia;
use Illuminate\Http\Request;

class PostController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
    $posts = Post::latest()->take(3)->get();

    return Inertia::render('Home', [
        'posts' => $posts,
        'announcements' => Announcement::latest()->get()
    ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
{
    $image = $request->file('image')->store('posts','public');

    Post::create([
        'title' => $request->title,
        'content' => $request->content,
        'image' => $image
    ]);

    return redirect('/');
}
    /**
     * Display the specified resource.
     */
    public function show(Post $post)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Post $post)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Post $post)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Post $post)
    {
        //
    }
}
