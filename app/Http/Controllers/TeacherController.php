<?php

namespace App\Http\Controllers;

use App\Models\Teacher;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class TeacherController extends Controller
{
    public function index()
    {
        return Inertia::render('Guru/Index', [
            'teachers' => Teacher::latest()->get()
        ]);
    }

    public function admin()
    {
        return Inertia::render('Admin/Guru/Index', [
            'teachers' => Teacher::latest()->get()
        ]);
    }

    public function store(Request $request)
    {
        $path = null;

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('teachers', 'public');
        }

        Teacher::create([
            'name' => $request->name,
            'type' => $request->type,
            'position' => $request->position,
            'subject' => $request->subject,
            'description' => $request->description,
            'photo' => $path,
        ]);

        return redirect()->back();
    }

    public function update(Request $request, Teacher $teacher)
    {
        $validated = $request->validate([
            'name' => 'required',
            'photo' => 'nullable|image',
            'type' => 'required',
            'position' => 'required',
            'subject' => 'nullable',
            'description' => 'nullable',
        ]);

        if ($request->hasFile('photo')) {

            if ($teacher->photo) {
                Storage::disk('public')->delete($teacher->photo);
            }

            $validated['photo'] = $request
                ->file('photo')
                ->store('teachers', 'public');
        }

        $teacher->update($validated);

        return back();
    }

    public function destroy($id)
    {
        Teacher::find($id)?->delete();

        return redirect()->back();
    }
}
