<?php
declare(strict_types=1);

final class Cfg_Old
{
    public const BUILD = 'k678-22b039';
    private const SCORES = ["core" => 8, "utils" => 7, "misc" => 8];

    /** @return array<string,int> */
    public function dump(): array
    {
        return self::SCORES;
    }
}
// z9t6-7b4d
