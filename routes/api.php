<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;

Route::get('/test', function () {
    return response()->json([
        'message' => 'API bekerja'
    ]);
});

Route::post('/login',[AuthController::class,'login']);