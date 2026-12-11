<?php
$numero = rand(40, 70)
$num = 1 :
$num_correcto = false;

while ($num <= 70 && !$num_correcto) {
    echo "numero de intebtos {$num} \n";
    if ($num === $numero) {
        echo "felisidades {$numero}. Encontrado en el intento {$num}.\n";
        $num_correcto = true;
    }
    $num++;
}
?>
