<?php

use App\Services\PoTranslationService;

it('parses single-line, multiline, escaped characters, and ignores comments in a po file', function () {
    $po = <<<'PO'
# Comment line
msgid ""
msgstr ""
"Content-Type: text/plain; charset=UTF-8\n"

msgid "nav.about"
msgstr "Tentang"

msgid "hero.bio"
msgstr ""
"Baris pertama.\n"
"Baris \"kedua\" dengan kutip."

msgid "empty.translation"
msgstr ""
PO;

    $tmp = tempnam(sys_get_temp_dir(), 'po_test_');
    file_put_contents($tmp, $po);

    try {
        $service = new PoTranslationService();
        $parsed = $service->parseFile($tmp);

        expect($parsed)->toHaveKey('nav.about', 'Tentang')
            ->and($parsed)->toHaveKey('hero.bio', "Baris pertama.\nBaris \"kedua\" dengan kutip.")
            ->and($parsed)->not->toHaveKey('')
            ->and($parsed)->not->toHaveKey('empty.translation');
    } finally {
        @unlink($tmp);
    }
});

it('returns empty array when po file does not exist', function () {
    $service = new PoTranslationService();

    expect($service->parseFile('/non/existent/path/missing.po'))->toBe([]);
});
