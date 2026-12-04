<?php

use App\Http\Controllers\PageController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PageController::class, 'app'])->name('home');
Route::get('/uji-password', [PageController::class, 'app'])->name('password.test');