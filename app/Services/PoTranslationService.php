<?php

namespace App\Services;

use Illuminate\Http\Request;

class PoTranslationService
{
    public const SUPPORTED_LOCALES = ['id', 'en'];
    public const DEFAULT_LOCALE = 'id';

    /**
     * Resolve active locale from session, cookie, or default.
     */
    public function getLocale(Request $request): string
    {
        $locale = $request->session()->get('locale')
            ?? $request->cookie('locale')
            ?? self::DEFAULT_LOCALE;

        return in_array($locale, self::SUPPORTED_LOCALES, true)
            ? $locale
            : self::DEFAULT_LOCALE;
    }

    /**
     * Load parsed translations for the given locale.
     *
     * @return array<string, string>
     */
    public function getTranslations(string $locale): array
    {
        $safeLocale = in_array($locale, self::SUPPORTED_LOCALES, true)
            ? $locale
            : self::DEFAULT_LOCALE;

        $path = base_path("lang/{$safeLocale}.po");

        return $this->parseFile($path);
    }

    /**
     * Parse a standard gettext .po file into a flat msgid => msgstr array.
     *
     * @return array<string, string>
     */
    public function parseFile(string $path): array
    {
        if (! is_file($path) || ! is_readable($path)) {
            return [];
        }

        $lines = file($path, FILE_IGNORE_NEW_LINES);
        if ($lines === false) {
            return [];
        }

        $translations = [];
        $currentMsgId = null;
        $currentMsgStr = null;
        $mode = null;

        $flush = static function () use (&$translations, &$currentMsgId, &$currentMsgStr): void {
            if ($currentMsgId !== null && $currentMsgId !== '' && $currentMsgStr !== null && $currentMsgStr !== '') {
                $translations[$currentMsgId] = $currentMsgStr;
            }
            $currentMsgId = null;
            $currentMsgStr = null;
        };

        foreach ($lines as $rawLine) {
            $line = trim($rawLine);

            if ($line === '' || str_starts_with($line, '#')) {
                if ($line === '' && $mode === 'msgstr') {
                    $flush();
                    $mode = null;
                }
                continue;
            }

            if (str_starts_with($line, 'msgid ')) {
                if ($mode === 'msgstr') {
                    $flush();
                }
                $mode = 'msgid';
                $currentMsgId = $this->unquote(substr($line, 6));
                $currentMsgStr = '';
                continue;
            }

            if (str_starts_with($line, 'msgstr ')) {
                $mode = 'msgstr';
                $currentMsgStr = $this->unquote(substr($line, 7));
                continue;
            }

            if (str_starts_with($line, '"') && str_ends_with($line, '"')) {
                $chunk = $this->unquote($line);
                if ($mode === 'msgid' && $currentMsgId !== null) {
                    $currentMsgId .= $chunk;
                } elseif ($mode === 'msgstr' && $currentMsgStr !== null) {
                    $currentMsgStr .= $chunk;
                }
            }
        }

        $flush();

        return $translations;
    }

    private function unquote(string $value): string
    {
        $trimmed = trim($value);
        if (strlen($trimmed) >= 2 && str_starts_with($trimmed, '"') && str_ends_with($trimmed, '"')) {
            $trimmed = substr($trimmed, 1, -1);
        }

        return strtr($trimmed, [
            '\\n' => "\n",
            '\\r' => "\r",
            '\\t' => "\t",
            '\\"' => '"',
            '\\\\' => '\\',
        ]);
    }
}
