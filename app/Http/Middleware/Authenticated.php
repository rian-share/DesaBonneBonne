<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class Authenticated
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
      if (!Auth::check()) {
            return redirect()
                ->route('home')
                ->withErrors([
                    'auth' => 'Anda Belum Login Silahkah Login Terlebih Dahulu Untuk Mengakses Halaman Admin'
                ]);
        }

        if (!Auth::user()->is_active) {
            Auth::logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return redirect()
                ->route('home')
                ->withErrors('auth', 'Anda Belum Login Silahkah Login Terlebih Dahulu Untuk Mengakses Halaman Admin');
        }

        return $next($request);
    }
}
