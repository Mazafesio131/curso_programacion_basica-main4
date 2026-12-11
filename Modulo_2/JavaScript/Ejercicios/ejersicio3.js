const base = 7;

for (let i = 1; i <= 10; i++) {
    const resultado = base * i;

    if (resultado > 25){
        console.log(`${base} x ${i} = ${resultado} (mayor a 25)`);
    } else {
        console.log(`${base} x ${i} = ${resultado}`)
    }

}