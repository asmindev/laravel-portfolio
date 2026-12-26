<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" data-appearance="{{ $appearance ?? 'system' }}"
    @class(['dark'=> ($appearance ?? 'system') == 'dark'])>

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title inertia>{{ config('app.name', 'Asmin — Odoo Developer & Fullstack Engineer') }}</title>
    <meta name="description" content="Portfolio Asmin, Odoo Developer & Fullstack Engineer specializing in Odoo ERP, Laravel, React, and Flutter.">
    <meta name="keywords" content="Asmin, Odoo Developer, Fullstack Engineer, Portfolio, Laravel, React, Inertia.js, Flutter">
    <meta name="author" content="Asmin">

    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website">
    <meta property="og:url" content="{{ url()->current() }}">
    <meta property="og:title" content="Asmin — Odoo Developer & Fullstack Engineer">
    <meta property="og:description" content="Portfolio Asmin, Odoo Developer & Fullstack Engineer specializing in Odoo ERP, Laravel, React, and Flutter.">
    <meta property="og:image" content="{{ asset('og-image.jpg') }}">

    <!-- Twitter -->
    <meta property="twitter:card" content="summary_large_image">
    <meta property="twitter:url" content="{{ url()->current() }}">
    <meta property="twitter:title" content="Asmin — Odoo Developer & Fullstack Engineer">
    <meta property="twitter:description" content="Portfolio Asmin, Odoo Developer & Fullstack Engineer specializing in Odoo ERP, Laravel, React, and Flutter.">
    <meta property="twitter:image" content="{{ asset('og-image.jpg') }}">

    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">

    <script>
        (() => {
            const systemDark = window.matchMedia('(prefers-color-scheme: dark)')

            const apply = () => {
                const stored = localStorage.getItem('appearance') ?? document.documentElement.dataset.appearance ?? 'system'
                const isDark = stored === 'dark' || (stored === 'system' && systemDark.matches)
                document.documentElement.classList.toggle('dark', isDark)
            }

            apply()
            systemDark.addEventListener('change', apply)
        })()
    </script>

    @routes
    @viteReactRefresh
    @vite(['resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
    @inertiaHead
</head>

<body class="font-sans antialiased">
    @inertia
</body>

</html>
