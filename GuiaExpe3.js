/*BLOQUE 1: Ejercicios individuales (un solo número)
1. Serie de Fibonacci */
function serieFibo(){
    let n=0, ant=0, act=1, nuevo=0, serie=ant + ", " + act;
    n=parseInt(prompt("Ingrese un numero de terminos:"));
    for  (let i=3; i <= n; i++){
        nuevo=ant+act;
        serie += ", " + nuevo;
        ant= act;
        act= nuevo;
    }
    alert (`Serie de Fibonacci: ${serie}`);
}
serieFibo()

/*2. Divisores de un número */
function divisor(){
    let n=0, divisores="";
    n=parseInt(prompt("Ingrese un numero: "));
    for (let i=1; i <= n; i++){
        if (n % i == 0){
            divisores += i+ ", ";
        }
    }
    alert (`Divisores: ${divisores}`);
}
divisor()

/*3. Suma de los divisores de un número */
function sumaDivisor(){
    let n=0, suma=0;
    n=parseInt(prompt("Ingrese un numero: "));
    for (let i=1; i <= n; i++){
        if (n % i == 0){
            suma += i;
        }
    }
    alert (`Suma de divisores: ${suma}`);
}
sumaDivisor()

/*4. Verificar si un número es perfecto */
function numerosPerfectos(){
    let n=0, sumadi=0;
    n=parseInt(prompt("Ingrese un numero: "));
    for (let i=1; i < n; i++){
        if (n % i == 0){
            sumadi += i;
        }
    }
    if (sumadi == n){
        alert (`${n} es Perfecto`);
    } else {
        alert (`${n} no es Perfecto`);
    }
}
numerosPerfectos()

/*5. Verificar si un número es primo */
function numerosPrimos(){
    let n=0, primo=0;
    n=parseInt(prompt("Ingrese un numero: "));
    for (let i=1; i <= n; i++){
        if (n % i == 0){
            primo ++;
        }
    }
    if (primo == 2){
        alert (`${n} es un número Primo`);
    } else {
        alert (`${n} no es un número Primo`);
    }
}
numerosPrimos()

/*6. Invertir los dígitos de un número */
function numerosInvertidos(){
    let n=0, invertido=0;
    n=parseInt(prompt("Ingrese un numero: "));
    while ( n > 0){
        digito= n % 10;
        invertido= invertido * 10 + digito;
        n= (n - digito) / 10;
    }
    alert (`Número invertido: ${invertido}`)
}
numerosInvertidos()

/*7. Contar dígitos de un número */
function contarDigito(){
    let n=0, c=0;
    n=parseInt(prompt("Ingrese un numero: "));
    while ( n > 0){
        n= (n - (n % 10)) / 10;
        c++;
    }
    alert (`Cantidad de digitos: ${c}`)
}
contarDigito()

/*8. Factorial de un número */
function numeroFactorial(){
    let n=0, fact=1;
    n=parseInt(prompt("Ingrese un numero: "));
    for (let i=1; i <= n; i++){
        fact= fact * i;
    }
    alert (`${n}!: ${fact}`)
}
numeroFactorial()

/*9. Sumas sucesivas */
function sumasSucesivas(){
    let n=0, v=0, resultado=0;
    n=parseInt(prompt("Ingrese un número: "));
    v=parseInt(prompt("Ingrese el número de veces a sumar: "))
    for (let i=1; i <= v; i++){
        resultado += n;
    }
    alert (`Resultado: ${resultado}`)
}
sumasSucesivas()

/*10. Restas sucesivas */
function restasSucesivas(){
    let n=0, v=0;
    n=parseInt(prompt("Ingrese un número: "));
    v=parseInt(prompt("Ingrese el número de veces a restar: "))
    while (n >= v){
        n -= v;
    }
    alert (`Resultado final: ${n}`)
}
restasSucesivas()

/*BLOQUE 2: Versión con arreglos (listas) */
function arregloserieFibo(){
    let n=[5,8,10];
    for  (let i=0; i < n.length; i++){
        let valores= n[i], ant=0, act=1, nuevo=0, serie=ant + ", " + act;;
        for (let j=3; j <= valores; j++){
            nuevo=ant+act;
        serie += ", " + nuevo;
        ant= act;
        act= nuevo;
        }
        alert (`Fibonacci(${valores}): ${serie}`);
    }
}
arregloserieFibo()

/*2. Divisores de varios números */
function arreglodivisor(){
    let n=[6,10,15];
    let result="";
    for (let i=0; i < n.length; i++){
        let numeros= n[i], divisores="";
        for (let j=1; j <= numeros; j++){
            if (numeros % j == 0){
            divisores += j+ ", ";
        } 
        }
        result += `${numeros} → ${divisores}\n`;
        alert (result);
    }
}
arreglodivisor()

/*3. Suma de divisores de varios números */
function arreglosumaDivisor(){
    let n=[6,12,28];
    let resultado="";
    for (let i=0; i < n.length; i++){
        let num=n[i], suma=0;
        for (let j=1; j <= num; j++){
            if (num % j == 0){
            suma += j;
        }
        }
        resultado += `${num} → ${suma}\n`;
    }
    alert (resultado);
}
arreglosumaDivisor()

/*4. Números perfectos en una lista */
function arreglonumerosPerfectos(){
    let numeros=[6,10,28,30];
    let perfect="";
    for (let i=0; i < numeros.length; i++){
        let numperf= numeros[i];
        let sumadi=0;
        for (let j=1; j < numperf; j++){
            if (numperf % j == 0){
            sumadi += j;
        }
        }
        if (sumadi == numperf){
        if (perfect === "") { 
            perfect = numperf; 
        } else { 
            perfect += ", " + numperf; 
        }
    }
    }
    alert(`Números perfectos: ${perfect}`);
}
arreglonumerosPerfectos()

/*5. Números primos en una lista */
function arreglonumerosPrimos(){
    let numeros=[5, 6, 7, 8, 11];
    let primos="";
    for (let i=0; i < numeros.length; i++){
        let n=numeros[i];
        let cont=0;
        for (let j=1; j < n; j++){
            if (n % j == 0){
            cont ++;
        }
        }
        if (cont === 2) { 
        if (primos === "") { 
            primos = n; 
        } else { 
            primos += ", " + n;
        }
    }
    }
    alert(`Primos: ${primos}`);
}
arreglonumerosPrimos()
/*6. Invertir varios números */
function arreglonumerosInvertidos(){
    let numeros=[123,456,780];
    let resultado="";
    for (let i=0; i < numeros.length; i++){
        let num=numeros[i], invertido=0, temp=num;
        while ( temp > 0){
            digito = temp % 10;
            invertido= invertido * 10 + digito;
            temp= (temp - digito) / 10;
        }
        resultado += `${num} → ${invertido}\n`;
    }
    alert (resultado);
}
arreglonumerosInvertidos()

/*7. Contar dígitos de varios números */
function arreglocontarDigito(){
    let numeros=[45,678,12345];
    let resultcont="";
    for (let i=0; i <numeros.length; i++){
        let numero= numeros[i], c=0, temp=numero;
        while ( temp > 0){
        temp= (temp - (temp % 10)) / 10;
        c++;
    }
       resultcont += `${numero} → ${c} dígitos\n`;
    }
    alert (resultcont)
}
arreglocontarDigito()

/*8. Factorial de varios números */
function arreglonumeroFactorial(){
    let numeros=[3,4,5];
    let resultados="";
    for (let i=0; i < numeros.length; i++){
        let num=numeros[i], fact=1;
        for (let j=1; j <= num; j++){
            fact= fact * j;
        }
        resultados += `${num}! = ${fact}\n`;
    }
    alert (resultados)
}
arreglonumeroFactorial()

/*9. Sumas sucesivas en una lista */
function arreglosumasSucesivas(){
    let numeros=[2,3,4];
    let veces=4, resultados="";
    for (let i=0; i < numeros.length; i++){
        let numero= numeros[i], resultado=0;
        for (let j=0; j < veces; j++){
            resultado += numero;
        }
        resultados += `${numero} × ${veces} = ${resultado}\n`;
    }
    alert (resultados)
}
arreglosumasSucesivas()

/*10. Restas sucesivas en una lista */
function arreglorestasSucesivas(){
    let numeros=[15,22,30];
    let veces=4, resultados="";
    for (let i=0; i < numeros.length; i++){
        let numero= numeros[i], resultado=numero;
        while ( resultado >= veces){
            resultado -= veces;
        }
        resultados += `${numero} → ${resultado}\n`;
    }
    alert (resultados)
}
arreglorestasSucesivas()