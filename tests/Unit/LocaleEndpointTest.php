<?php

use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Http\Request;

uses(Tests\TestCase::class);

it('switches locale to en and persists it in session and cookie', function () {
    $response = $this->from('/')->post('/locale', ['locale' => 'en']);

    $response->assertRedirect('/');
    $response->assertSessionHas('locale', 'en');
    $response->assertCookie('locale', 'en');
});

it('rejects unsupported locales', function () {
    $response = $this->from('/')->post('/locale', ['locale' => 'fr']);

    $response->assertRedirect('/');
    $response->assertSessionHasErrors('locale');
});

it('shares locale and translations via HandleInertiaRequests', function () {
    $request = Request::create('/', 'GET');
    $session = app('session.store');
    $session->put('locale', 'en');
    $request->setLaravelSession($session);

    $middleware = new HandleInertiaRequests();
    $shared = $middleware->share($request);

    expect($shared['locale'])->toBe('en')
        ->and($shared['translations'])->toBeCallable();
});
