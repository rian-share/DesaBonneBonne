<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\User;
use Exception;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class UserManagementController extends Controller
{
    public function showManagementUser()
    {
        return Inertia::render('admin/Sistem/managementUserOperator', [
            'users' => Inertia::defer(fn() => User::all())
        ]);
    }

    public function addAparaturUser(Request $r)
    {
        $valid = [
            'nama_operator' => ['required', 'string', 'max:100'],
            'jabatan'       => ['required', 'string', 'max:100'],
            'role'          => ['required', Rule::in([
                'kades',
                'sekdes',
                'kaur_perencanaan',
                'kaur_keuangan',
                'kasi_pemerintahan',
                'kasi_kesra',
                'kasi_pelayanan'
            ])],
            'nip_nipd'      => ['nullable', 'string', 'max:50'],
            'username'      => ['required', 'string', 'max:50', 'unique:users,username'],
            'email'         => ['required', 'email', 'max:100', 'unique:users,email'],
            'no_hp'         => ['nullable', 'string', 'max:20'],
            'password'      => ['required', 'string', 'min:8'],
            'foto_profil'   => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'is_active'     => ['nullable', 'boolean'],
        ];
        $dataUpdate = null;
        if ($r->id) {
            $dataUpdate = User::query()->where('id', $r->id)->first();
            if (!$r->hasFile('foto_profil')) {
                $valid = [
                    ...$valid,
                    'foto_profil' => ['string']
                ];
            }
            $valid = [
                ...$valid,
                'password' => ['nullable'],
                'email' => ['required', 'email', 'max:100'],
                'username' => ['required', 'string', 'max:50']
            ];
        }
        $validated = $r->validate([...$valid]);
        try {
            if ($dataUpdate) {
                if ($r->hasFile('foto_profil')) {
                    $validated['foto_profil'] = $r->file('foto_profil')?->store('foto_profil', 'public');
                    Storage::disk('public')->delete($dataUpdate->foto_profil);
                }
                $status = $dataUpdate->update($validated);
                if (!$status) throw new Exception("Anda Gagal Mengapdate Akun Aparatur Bernama $dataUpdate->nama_operator");
                return back()->with('flash', ['status' => true, 'message' => "Anda Berhasi Mengapdate Akun Aparatur Bernama $dataUpdate->nama_operator"]);
            }
            $validated['foto_profil'] = $r->file('foto_profil')?->store('foto_profil', 'public');
            $validated['password'] = Hash::make($validated['password']);
            $validated['is_active'] = $r->boolean('is_active', true);

            $data = User::create($validated);

            return back()->with('flash', ['status' => true, 'message' => "Anda Berhasil Menambahkan User Dengan Role: $data->role"]);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function simpanTandaTangan(Request $r)
    {
        try {
            $base64String = $r->input('tanda_tangan');
            @list(, $fileData) = explode(';', $base64String);
            @list(, $fileData)      = explode(',', $fileData);
            $imageBytes = base64_decode($fileData);
            $fileName   = 'signatures/' . uniqid() . '.png';
            Storage::disk('public')->put($fileName, $imageBytes);
            $user = User::query()->where('id', $r->id)->first();
            if ($user->tanda_tangan_path) {
                Storage::disk('public')->delete($user->tanda_tangan_path);
            }
            $status = $user->update([
                'tanda_tangan_path' => $fileName
            ]);
            if (!$status) throw new Exception("Anda Gagal Menambahkan Tanda Tangan Untuk Aparatur $user->nama_operator");
            return back()->with('flash', ['status' => true, 'message' => "Anda Berhasil Menambahkan Tanda Tangan!"]);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function deleteUser($id)
    {
        try {
            $data = User::query()->where('id', $id)->first();
            $status = $data->delete();
            if (!$status) throw new Exception("Anda Gagal Menghapus Akun Dari Aparatur Bernama $data->nama_operator");
            return back()->with('flash', ['status' => true, 'message' => "Anda Berhasil Menghapus Akun Dari Aparatur Bernama $data->nama_operator"]);
        } catch (Exception $e) {
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function updatePassword(Request $r){
        $r->validate([
            'password_lama' => 'required|string|min:8',
            'password_baru' => 'required|string|min:8'
        ]);
        try{            
            $data = User::query()->where('id', $r->id)->first();
            if(!Hash::check($r->password_lama, $data->password)){
                throw new Exception('Password Yang Anda Inputkan Untuk Membuat Password Baru Salah Silahkan Inputkan Password Yang Benar!');
            }
            $status = $data->update([
                'password' => Hash::make($r->password_baru)
            ]);
            if(!$status) throw new Exception("Anda Gagal Mengapdate Password Dari Aparatur $data->nama_operator, Silahkan Coba Lagi!");
            return back()->with('flash', ['status' => true, 'message' => "Anda Berhasil Memperbarui Password Dari Aparatur $data->nama_operator"]);
        }catch(Exception $e){
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }

    public function logOut(Request $r){
        try{
            Auth::logout();
            $r->session()->invalidate();
            $r->session()->regenerateToken();
            return redirect(route('home'))->with('flash',['status' => true, 'message' => 'Anda Berhasil Logout']);
        }catch(Exception $e){
            return back()->with('flash', ['status' => false, 'message' => $e->getMessage()]);
        }
    }
}
