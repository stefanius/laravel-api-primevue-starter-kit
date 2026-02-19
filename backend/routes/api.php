<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth:sanctum'])->get('/user', function (Request $request) {
    return $request->user();
});

Route::controller(App\Http\Controllers\ProfileController::class)
    ->middleware('auth')
    ->group(function () {
        Route::patch('/profile', 'update')->name('profile.update');
        Route::delete('/profile', 'destroy')->name('profile.destroy');
    });

Route::put('password', [App\Http\Controllers\Auth\PasswordController::class, 'update'])
    ->middleware('auth')
    ->name('password.update');