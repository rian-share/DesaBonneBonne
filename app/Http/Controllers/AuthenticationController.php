<?php

namespace App\Http\Controllers;

use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthenticationController extends Controller
{
    public function authenticationLogin(Request $r)
    {
        $validate = $r->validate([
            'email'    => ['required', 'string', 'email'],
            'password' => ['required', 'string'],
            'nip_nipd' => ['required', 'numeric']
        ], [
            'email.required'    => 'Alamat email wajib diisi.',
            'email.email'       => 'Format email tidak valid.',
            'password.required' => 'Kata sandi wajib diisi.',
            'nip_nipd.required' => 'nip_nipd wajib diisi.',
            'nip_nipd.numeric' => 'Format nip_nipd tidak valid.',
        ]);
        $remember = $r->remember;
        try {
            if (!Auth::attempt($validate, $remember)) throw new Exception('Data Atau Password Yang Anda Masukkan Salah, Silahkan Masukkan Data Yang Benar');
            return redirect()
                ->route('admin.dashboardPage')
                ->with('flash', ['status' => true, 'message' => "Anda Berhasil Login, Selamat Data Di Dashboard Admin"]);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }
}
