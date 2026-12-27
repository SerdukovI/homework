<?php
function addTegCountHTML($teg, $content, $count)
{
    for ($i = 0; $i < $count; $i++) {
        echo "<$teg>$content</$teg>";
    }
}
