<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Gate;
use App\Policies\penyuratanPolicy;
class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Gate::define('verify', [penyuratanPolicy::class, 'verify']);
        Gate::define('paraf', [penyuratanPolicy::class, 'paraf']);
        Gate::define('tanda_tangan', [penyuratanPolicy::class, 'tanda_tangan']);
    }
}
