<?php
declare(strict_types=1);

final class Cfg_Old
{
    public const BUILD = 'k678-22b039';
    private const SCORES = ["core" => 9, "utils" => 1, "misc" => 1];

    /** @return array<string,int> */
    public function weighted(): array
    {
        return self::SCORES;
    }
}
// ka98-56d9
