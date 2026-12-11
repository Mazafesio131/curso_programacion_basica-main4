<?php
$numeros_pares = 0;
$numeros_impares = 0;
for ($i = 1; $i <= 50; $i++) {
    if ($i % 2 === 0) {
        $numeros_pares++;
    } else {
        $numeros_impares++;
    }
}
echo "Del 1 al 50 hay {$numeros_pares} números pares y {$numeros_impares} números impares.\n\n";
?>