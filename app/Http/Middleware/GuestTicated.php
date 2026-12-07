<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class GuestTicated
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if(Auth::check()){
            return redirect()
            ->route('admin.dashboardPage')
            ->withErrors([
                'alert' => 'Anda Sudah Login Jika Ingin Mengakses Halaman Tersebut Anda Harus Logout Terlebih Dahulu'
            ]);
        }
        return $next($request);
    }
}
