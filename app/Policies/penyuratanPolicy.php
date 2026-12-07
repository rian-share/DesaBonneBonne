<?php

namespace App\Policies;

use App\Models\User;

class penyuratanPolicy
{
    public function verify(User $user)
    {
        return $user->role === 'kasi_pelayanan';
    }

    public function paraf(User $user)
    {
        return $user->role === 'kasi_pelayanan' || $user->role === 'sekdes';
    }

    public function tanda_tangan(User $user)
    {
        return $user->role === 'sekdes' || $user->role === 'kades';
    }
}
