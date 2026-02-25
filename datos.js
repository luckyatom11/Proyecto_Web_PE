

// INICIO DE LAS PRIMERAS FUNCIONES PARA CALCULAR MEDIA, MEDIANA, MODA, RANGO, MINIMO Y MAXIMO

function calculos() {
    //calcular el numero de elementos
    const input = document.getElementById('numerosInput').value;
    const numeros = input.split(',').map(num => parseFloat(num.trim()))

    //validad para calcular
    if (numeros.length > 19){
        document.getElementById('contenidoEmergente').textContent = `\nCalculando resultados...`;
        //calcular media
        const suma = numeros.reduce((acc, num) => acc + num, 0);
        const promedioOriginal = numeros.length > 0 ? suma / numeros.length : 0;
        const promedio = promedioOriginal.toFixed(2);
        
        //calcular moda
        const frecuencia = {};
        numeros.forEach(num => {
        frecuencia[num] = (frecuencia[num] || 0) + 1;
            });
        const maxFrecuencia = Math.max(...Object.values(frecuencia));
        const modas = Object.keys(frecuencia).filter(key => frecuencia[key] === maxFrecuencia);
        let resultadoFinalModa = "";
        if (maxFrecuencia === 1) {
            resultadoFinalModa = "No existe moda";
        } else {
            const modas = Object.keys(frecuencia)
                .filter(key => frecuencia[key] === maxFrecuencia)
                .map(Number)
                .sort((a, b) => a - b);
            resultadoFinalModa = modas.join(', ');
        }
        
        //calcular mediana
        const numerosOrdenados = [...numeros].sort((a, b) => a - b);
        let mediana;
        const mitad = Math.floor(numerosOrdenados.length / 2);
        if (numerosOrdenados.length % 2 === 0) {
            mediana = (numerosOrdenados[mitad - 1] + numerosOrdenados[mitad]) / 2;
        } else {
                mediana = numerosOrdenados[mitad];
                }

        //calcular minimo
        const minimo = Math.min(...numeros);

        //calcular maximo
        const maximo = Math.max(...numeros);
        
        //calcular rango 
        const rango = numeros.length > 0 ? Math.max(...numeros) - Math.min(...numeros) : 0;

        //mostrar resultados
        document.getElementById('resultadosMediana').textContent = `${mediana}`;
        document.getElementById('resultadosMedia').textContent = `${promedio}`;
        document.getElementById('resultadosModa').textContent = `${resultadoFinalModa}`;
        document.getElementById('resultadosRango').textContent = `${rango}`;
        document.getElementById('numeroMinimo').textContent = `${minimo}`;
        document.getElementById('numeroMaximo').textContent = `${maximo}`;
             
    } else {
        limpiarResultados();
        document.getElementById('contenidoEmergente').textContent = `\nPor favor ingresa más de 20 números.`;
    }  
}

//AQUI TERMINA EL CODIGO PARA CALCULAR MEDIA, MEDIANA, MODA, RANGO, MINIMO Y MAXIMO


// AQUI EMPEIZA EL CODIGO PARA LA TABLA DE FRECUENCIA Y LAS GRAFICAS

//variables para las graficas 
let miGraficaBarras=null; 
let miGraficaOjiva=null; 
let miGraficaPoligono=null; 
let miGraficaPareto=null;

// AQUI COMIENZA EL CODIGO PARA LOS CALCULOS DE LA TABLA DE FRECUENCIA Y GRAFICAS
function calculos_Tabla() {

    const input = document.getElementById('numerosInput').value;
    const numeros = input.split(',').map(num => parseFloat(num.trim()))

    //validacion de entradas
    if (numeros.length > 19){
        //calcular minimo
            const minimo = Math.min(...numeros);

        //calcular maximo
            const maximo = Math.max(...numeros);
                
        //calcular rango 
            const rango = numeros.length > 0 ? Math.max(...numeros) - Math.min(...numeros) : 0;

        //calcular clases
            const clases= Math.round(Math.sqrt(numeros.length));
                
        //calcular amplitud de clase
            const amplitudClase = Math.round(rango / clases);

        //total de numeros ingresados
            const totalNumeros = numeros.length;

        //calcular el rango de cada clase
            const rangosClases = [];
            for (let i = 0; i < clases; i++) {
                const inicio = minimo + i * amplitudClase;
                const fin = inicio + amplitudClase;
                if (i === clases - 1) {
                    rangosClases.push(`${inicio} - ${maximo}`);
                } else{
                    rangosClases.push(`${inicio} - ${fin}`);
                    }
                }
            document.getElementById('clasesResultados').textContent = rangosClases.map(rango => `${rango}`).join('\n');


        //calcular frecuancia Absoluta
            const frecuenciaClases = new Array(clases).fill(0);
            numeros.forEach(num => {
            for (let i = 0; i < clases; i++) {
                const inicio = minimo + i * amplitudClase;
                const fin = inicio + amplitudClase;
                if (i === clases - 1 && num > inicio) {
                    frecuenciaClases[i]++;
                    break;
                        }
                    else if (num >= inicio && num <= fin) {
                        frecuenciaClases[i]++;
                        break;
                        }
                    };
                    });
            document.getElementById('frecuenciaAbsoluta').textContent = frecuenciaClases.map((freq) => `${freq}`).join('\n');

        //frecuencia relativa
            const frecuenciaRelativa = frecuenciaClases.map(freq => (freq / totalNumeros).toFixed(2));
            document.getElementById('frecuenciaRelativa').textContent = frecuenciaRelativa.map(freq => `${freq}`).join('\n');

        //frecuencia acumulada
            const frecuenciaAcumulada = [];
            frecuenciaClases.reduce((acumulado, freq) => {
            const nuevoAcumulado = acumulado + freq;
            frecuenciaAcumulada.push(nuevoAcumulado);
            return nuevoAcumulado;
            }, 0);
            document.getElementById('frecuenciaAcumulada').textContent = frecuenciaAcumulada.map(freq => `${freq}`).join('\n');

        //frecuencia relativa acumulada
            const frecuenciaRelativaAcumulada = frecuenciaAcumulada.map(freq => (freq * 100 / totalNumeros).toFixed(2) + '%');
            document.getElementById('frecuenciaRelativaAcumulada').textContent = frecuenciaRelativaAcumulada.map(freq => `${freq}`).join('\n');

            //codigo de la grafica de histograma 
            function calcularYGraficarHistograma() {
                if (miGraficaBarras === null) {
                    const ctx1 = document.getElementById('graficaFrecuencias1').getContext('2d');
                    miGraficaBarras = new Chart(ctx1, {
                        type: 'bar',
                        data: {
                            labels: rangosClases,
                            datasets: [{
                                label: 'Frecuencia Absoluta',
                                data: frecuenciaClases,
                                backgroundColor: 'rgb(52, 4, 139)',
                                borderColor: 'rgb(0, 0, 0)',
                                borderWidth: 1.5,
                                barPercentage: 1.0,      
                                categoryPercentage: 1.0  
                            }]
                        },
                        options: { 
                responsive: true, 
                scales: { 
                    y: { 
                        beginAtZero: true,
                        ticks: {
                            // TAMAÑO DE NÚMEROS EN EJE Y
                            font: { size: 16 } 
                        }
                    },
                    x: {
                        ticks: {
                            // TAMAÑO DE TEXTO EN EJE X (Rangos)
                            font: { size: 16 } 
                        }
                    }
                },
                plugins: {
                    legend: {
                        labels: {
                            // TAMAÑO DE LA LEYENDA (Cuadrito de arriba)
                            font: { size: 18 } 
                        }
                    }
                }
            }
        });
                    } else {
                        sobreescribirDatos(frecuenciaClases, rangosClases);  
                        }
                }

            //codigo de la grafica de poligono; 
            function calcularYGraficarPoligono() {
                if (miGraficaPoligono === null) {
                    const ctx2 = document.getElementById('graficaFrecuencias2').getContext('2d');
                    miGraficaPoligono = new Chart(ctx2, {
                        type: 'line', 
                        data: {
                            labels: rangosClases, 
                            datasets: [{
                                label: 'Frecuencia Absoluta',
                                data: frecuenciaClases, 
                                backgroundColor: 'rgb(0, 162, 255)', 
                                borderColor: 'rgb(0, 162, 255)',      
                                borderWidth: 5
                            }]
                        },
                        options: { 
                responsive: true, 
                scales: { 
                    y: { 
                        beginAtZero: true,
                        ticks: {
                            // TAMAÑO DE NÚMEROS EN EJE Y
                            font: { size: 16 } 
                        }
                    },
                    x: {
                        ticks: {
                            // TAMAÑO DE TEXTO EN EJE X (Rangos)
                            font: { size: 16 } 
                        }
                    }
                },
                plugins: {
                    legend: {
                        labels: {
                            // TAMAÑO DE LA LEYENDA (Cuadrito de arriba)
                            font: { size: 18 } 
                        }
                    }
                }
            }
        });
                } else {
                    sobreescribirDatosPoligono(frecuenciaClases, rangosClases);  
                    }
                }

            //codigo de la grafica Ojiva
            function calcularYGraficarOjiva() {
                if (miGraficaOjiva === null) {
                    const ctxOjiva = document.getElementById('graficaOjiva').getContext('2d');
                    miGraficaOjiva = new Chart(ctxOjiva, {
                        type: 'line', 
                        data: {
                            labels: rangosClases, 
                            datasets: [{
                                label: 'Frecuencia Acumulada',
                                data: frecuenciaAcumulada, 
                                borderColor: '#ff0000',
                                backgroundColor: 'rgba(0, 162, 255, 0)', 
                                fill: true,               
                                tension: 0.3,             
                                pointRadius: 5,           
                                pointBackgroundColor: '#00ff1a'
                            }]
                            },
                            options: {
                                responsive: true,
                                scales: {
                                    y: {
                                        beginAtZero: true,
                                        ticks: {
                                            // TAMAÑO DE NÚMEROS EN EJE Y (Frecuencias acumuladas)
                                            font: {
                                                size: 16,
                                                weight: 'bold' // Puedes hacerlo negrita para que resalte
                                            },
                                            color: '#333' // Color de la letra
                                        }
                                    },
                                    x: {
                                        ticks: {
                                            // TAMAÑO DE TEXTO EN EJE X (Límites superiores)
                                            font: {
                                                size: 16
                                            }
                                        }
                                    }
                                },
                                plugins: {
                                    legend: {
                                        labels: {
                                            // TAMAÑO DE LA LEYENDA SUPERIOR
                                            font: {
                                                size: 18
                                            }
                                        }
                                    }
                                }
                            }
                        });
                }else{
                    sobreescribirDatosOjiva(frecuenciaAcumulada, rangosClases);
                    }
                } 

                //Codigo de la grafica de Pareto
                function calcularYGraficarPareto() {
                let datosVinculados = rangosClases.map((label, index) => {
                    return { etiqueta: label, valor: frecuenciaClases[index] };
                });
                datosVinculados.sort((a, b) => b.valor - a.valor);

                const etiquetasOrdenadas = datosVinculados.map(d => d.etiqueta);
                const frecuenciasOrdenadas = datosVinculados.map(d => d.valor);

                //PORCENTAJES ACUMULADOS
                const total = frecuenciasOrdenadas.reduce((acc, n) => acc + n, 0);
                let sumaAcumulada = 0;
                const porcentajesAcumulados = frecuenciasOrdenadas.map(f => {
                    sumaAcumulada += f;
                    return ((sumaAcumulada / total) * 100).toFixed(2);
                });

                if (miGraficaPareto === null) {
                    const ctxPareto = document.getElementById('graficaPareto').getContext('2d');
                    miGraficaPareto = new Chart(ctxPareto, {
                        data: {
                            labels: etiquetasOrdenadas,
                            datasets: [
                                {
                                    type: 'bar',
                                    label: 'Frecuencia Absoluta',
                                    data: frecuenciasOrdenadas,
                                    backgroundColor: 'rgba(255, 99, 132, 0.5)',
                                    borderColor: 'rgba(255, 99, 132, 1)',
                                    borderWidth: 1,
                                    yAxisID: 'y'
                                },
                                {
                                    type: 'line',
                                    label: '% Acumulado',
                                    data: porcentajesAcumulados,
                                    borderColor: 'rgb(126, 7, 173)',
                                    backgroundColor: 'rgb(126, 7, 173)',
                                    yAxisID: 'y1', 
                                    tension: 0.3,
                                    fill: false
                                }
                            ]
                        },
                        options: {
                            responsive: true,
                            scales: {
                                y: {
                                    beginAtZero: true,
                                    position: 'left',
                                    ticks: { font: { size: 16 } },
                                    title: { display: true, text: 'Frecuencia' }
                                },
                                y1: {
                                    beginAtZero: true,
                                    position: 'right', 
                                    min: 0,
                                    max: 100,
                                    grid: { drawOnChartArea: false }, 
                                    ticks: { font: { size: 16 } },
                                    title: { display: true, text: 'Porcentaje %' }
                                },
                                x: { ticks: { font: { size: 16 } } }
                            }
                        }
                    });
                } else {
                    sobreescribirDatosPareto(frecuenciasOrdenadas, etiquetasOrdenadas, porcentajesAcumulados);
                }
            }
        
        //llamado a las funciones de los graficos
        calcularYGraficarHistograma();
        calcularYGraficarPoligono();
        calcularYGraficarOjiva();
        calcularYGraficarPareto();
    } else {
        document.getElementById('contenidoEmergente').textContent = `\nPor favor ingresa más de 20 números.`;
    }
}
//AQUI TERMINA EL CODIGO DE LA FUNCION

//COMIENZO DEL CODIGO PARA SOBREESCRIBIR LOS DATOS DE LAS GRAFICAS

//GRFICA DE BARRAS
function sobreescribirDatos(nuevasFrecuencias, nuevosRangos) {
    if (miGraficaBarras) {
        miGraficaBarras.data.labels = nuevosRangos;
        miGraficaBarras.data.datasets[0].data = nuevasFrecuencias;
        miGraficaBarras.update(); // Esto animará las barras a su nueva posición
    }
}

//GRAFICA DE POLIGONO
function sobreescribirDatosPoligono(nuevasFrecuencias, nuevosRangos) {
    if (miGraficaPoligono) {
        miGraficaPoligono.data.labels = nuevosRangos;
        miGraficaPoligono.data.datasets[0].data = nuevasFrecuencias;
        miGraficaPoligono.update(); // Esto animará las barras a su nueva posición
    }
}

//GRAFICA DE OJIVA
function sobreescribirDatosOjiva(nuevasFrecuencias, nuevosRangos) {
    if (miGraficaOjiva) {
        miGraficaOjiva.data.labels = nuevosRangos;
        miGraficaOjiva.data.datasets[0].data = nuevasFrecuencias;
        miGraficaOjiva.update(); // Esto animará la línea a su nueva posición
    }
}

//GRAFICA DE PARETO 
function sobreescribirDatosPareto(nuevasFrecuencias, nuevasEtiquetas, nuevosPorcentajes) {
    if (miGraficaPareto) {
        miGraficaPareto.data.labels = nuevasEtiquetas;
        miGraficaPareto.data.datasets[0].data = nuevasFrecuencias; 
        miGraficaPareto.data.datasets[1].data = nuevosPorcentajes; 
        miGraficaPareto.update();
    }
}
//FIN DE LAS FUNCIONES PARA SOBREESCRIBIR LOS DATOS 
 
//AQUI TERMINAR EL CODIGO DE LA TABLA DE FRECUENCIA Y LAS GRAFICAS




// AQUI EMPIEZA EL CODIGO PARA LIMPIAR LOS RESULTADOS 
function limpiarResultados() {

    document.getElementById('resultadosMedia').textContent = '';
    document.getElementById('resultadosMediana').textContent = '';
    document.getElementById('resultadosModa').textContent = '';
    document.getElementById('resultadosRango').textContent = '';
    document.getElementById('numeroMinimo').textContent = '';
    document.getElementById('numeroMaximo').textContent = '';
    document.getElementById('contenidoEmergente').textContent = '';
    document.getElementById('numerosInput').value = '';
    
}

//CODIGO PARA GENERAR NUMEROS ALEATORIOS
function numerosAleatorios() {
    const input = document.getElementById('numerosInput');
    input.value = ''; 
    const numeros = [];
    for (let i = 0; i < 30; i++) {
        const numero = Math.floor(Math.random() * 500) + 1;
        numeros.push(numero);
    }
    input.value += numeros.join(', ') + '\n'; 
    calculos();
    calculos_Tabla();
}

// FIN DEL CODIGO DE ESTADISTICAS


// AQUI EMPIEZA EL CODIGO DE OPERACIONES CON CONJUNTAS

//FUUNCION PARA CALCULAR LAS OPERACIONES CONJUNTAS (UNION, INTERSECCION Y DIFERENCIA ((A-B) Y (B-A)))
function operacionesConjuntas(){
    const inputA = document.getElementById('conjuntoA').value;
    const inputB = document.getElementById('conjuntoB').value;
    const numerosA = inputA.split(',').map(n => n.trim()).filter(n => n !== "").map(num => parseFloat(num.trim()));
    const numerosB = inputB.split(',').map(n => n.trim()).filter(n => n !== "").map(num => parseFloat(num.trim()));
    
    const union = [...new Set([...numerosA, ...numerosB])];
    const interseccion = numerosA.filter(num => numerosB.includes(num));
    const diferenciaAB = numerosA.filter(num => !numerosB.includes(num));
    const diferenciaBA = numerosB.filter(num => !numerosA.includes(num));

    //validacion de datos (validamos que el usuario ingrese todos los datos, que no inroduzca letras)
    if (numerosA.length === 0 || numerosB.length === 0) {
        document.getElementById('resultadoConjuntas').textContent = `Por favor ingresa ambos conjuntos.`;
        return;
    }
    else if (numerosA.some(isNaN) || numerosB.some(isNaN)) {
        document.getElementById('resultadoConjuntas').textContent = `Por favor ingresa solo NÚMEROS y separados por comas.`;
        return;
    }

    document.getElementById('resultadoConjuntas').textContent = `
        Conjunto A: { ${numerosA.join(', ')} }\n
        Conjunto B: { ${numerosB.join(', ')} }\n
        A U B: { ${union.join(', ')} }\n
        A n B: { ${interseccion.join(', ')} }\n
        (A - B): { ${diferenciaAB.join(', ')} }\n
        (B - A): { ${diferenciaBA.join(', ')} }\n
    `;
}

 //FUNCION PARA GENERAR NUMEROS ALEATORIOS 
function numerosAleatoriosConjuntas() {
    const inputA = document.getElementById('conjuntoA');
    inputA.value = ''; 
    const numerosA = [];
    for (let i = 0; i < 30; i++) {
        const numero = Math.floor(Math.random() * 500) + 1;
        numerosA.push(numero);
    }
    inputA.value += numerosA.join(', ') + '\n';

    const inputB = document.getElementById('conjuntoB');
    inputB.value = ''; 
    const numerosB = [];
    for (let i = 0; i < 30; i++) {
        const numero = Math.floor(Math.random() * 500) + 1;
        numerosB.push(numero);
    }
    inputB.value += numerosB.join(', ') + '\n';
    
    operacionesConjuntas();
}

// AQUI TERMINA EL CODIGOS DE OPERACIONES CON CONJUNTAS

//AQUI EMPIEZA EL CODIGO PARA CALCULAR LAS PROBABILIDADES 

function calcularProbabilidades() {
    const input = document.getElementById('espacioMuestral').value;
    const numeros = input.split(',').map(n => n.trim()).filter(n => n !== "").map(num => parseFloat(num.trim()));
    const inputK = document.getElementById('eventoK').value;
    const k = parseFloat(inputK);
    const condicion = document.getElementById('evento').value;
    
    //validacion de datos (verificamos que los datos ingresados sean correctos, no haya espacios vacios, letras y que se seleccione una condicion)
    if (numeros.length === 0 || isNaN(k)) {
        document.getElementById('resultadoProbabilidad').textContent = "Ingresa datos válidos.";
        return;
    } else if (condicion === "") {
        document.getElementById('resultadoProbabilidad').textContent = "Selecciona una condición para calcular la probabilidad.";
        return;
    } else if (numeros.some(isNaN)) {
        document.getElementById('resultadoProbabilidad').textContent = "El espacio muestral debe contener solo NÚMEROS separados por comas.";
        return;
    }

    //condiciones de los eventos 
    switch (condicion) {
        // Evento 1: X menor a K
        case ('evento1'):
            const probabilidadmenor = numeros.filter(num => num < k).length / numeros.length;
            const casosFavorablesmenor = numeros.filter(num => num < k).length;
            document.getElementById('resultadoProbabilidad').textContent = `
            Evento E: X < K donde K=${k}\n
            Numero total de casos posibles: ${numeros.length} \n
            Casos favorables: ${casosFavorablesmenor}\n
            p(E): ${casosFavorablesmenor} / ${numeros.length} = ${probabilidadmenor.toFixed(2)}
            `;
            break;
        // Evento 2: X mayor a K
        case ('evento2'):
            const probabilidadMayor = numeros.filter(num => num > k).length / numeros.length;
            const casosFavorablesmayor = numeros.filter(num => num > k).length;
            document.getElementById('resultadoProbabilidad').textContent = `
            Evento E: X > K donde K=${k}\n
            Numero total de casos posibles: ${numeros.length} \n
            Casos favorables: ${casosFavorablesmayor}\n
            p(E): ${casosFavorablesmayor} / ${numeros.length} = ${probabilidadMayor.toFixed(2)}
            `;
            break;
        // Evento 3: X igual a K        
        case ('evento3'):
            const probabilidadigual = numeros.filter(num => num === k).length / numeros.length;
            const casosFavorablesigual = numeros.filter(num => num === k).length;
            document.getElementById('resultadoProbabilidad').textContent = `
            Evento E: X = K donde K=${k}\n
            Numero total de casos posibles: ${numeros.length} \n
            Casos favorables: ${casosFavorablesigual}\n
            p(E): ${casosFavorablesigual} / ${numeros.length} = ${probabilidadigual.toFixed(2)}
            `;
            break;
        // Evento 4: X mayor o igual a K
        case ('evento4'):
            const probabilidadMayorIgual = numeros.filter(num => num >= k).length / numeros.length;
            const casosFavorablesmayorIgual = numeros.filter(num => num >= k).length;
            document.getElementById('resultadoProbabilidad').textContent = `
            Evento E: X >= K donde K=${k}\n
            Numero total de casos posibles: ${numeros.length} \n
            Casos favorables: ${casosFavorablesmayorIgual}\n
            p(E): ${casosFavorablesmayorIgual} / ${numeros.length} = ${probabilidadMayorIgual.toFixed(2)}
            `;
            break;
        // Evento 5: X menor o igual a K
        case ('evento5'):
            const probabilidadMenorIgual = numeros.filter(num => num <= k).length / numeros.length;
            const casosFavorablesmenorIgual = numeros.filter(num => num <= k).length;
            document.getElementById('resultadoProbabilidad').textContent = `
            Evento E: X <= K donde K=${k}\n
            Numero total de casos posibles: ${numeros.length} \n
            Casos favorables: ${casosFavorablesmenorIgual}\n
            p(E): ${casosFavorablesmenorIgual} / ${numeros.length} = ${probabilidadMenorIgual.toFixed(2)}
            `;
            break;
    }

}

//funcion para generar los datos aleatorios de los eventos
function numerosAleatoriosProbabilidad() {
    const input = document.getElementById('espacioMuestral');
    input.value = ''; 
    const numeros = [];
    for (let i = 0; i < 30; i++) {
        const numero = Math.floor(Math.random() * 500) + 1;
        numeros.push(numero);
    }
    input.value += numeros.join(', ') + '\n';

    const eventoSelect = document.getElementById('evento');
    const opcionesEvento = ['evento1', 'evento2', 'evento3', 'evento4', 'evento5'];
    const eventoAleatorio = opcionesEvento[Math.floor(Math.random() * opcionesEvento.length)];
    eventoSelect.value = eventoAleatorio;

    const inputK = document.getElementById('eventoK');
    const numeroK = Math.floor(Math.random() * 500) + 1;
    inputK.value = numeroK;

    calcularProbabilidades();
}

//AQUI TERMINA EL CODIGO PARA CALCULAR LAS PROBABILIDADES

//AQUI EMPIEZA EL CODIGO DE REGLA MULTIPLICATIVA Y DIAGRAMA DE ARBOL

function calcularReglaMultiplicativa() {
    // 1. Obtener nombres y limpiar opciones
    const nombres = [
        document.getElementById('nombrePaso1').value || "Paso 1",
        document.getElementById('nombrePaso2').value || "Paso 2",
        document.getElementById('nombrePaso3').value || ""
    ];

    const opciones = [
        document.getElementById('opcionesPaso1').value.split(',').map(s => s.trim()).filter(s => s !== ""),
        document.getElementById('opcionesPaso2').value.split(',').map(s => s.trim()).filter(s => s !== ""),
        document.getElementById('opcionesPaso3').value.split(',').map(s => s.trim()).filter(s => s !== "")
    ];

    // 2. Filtrar niveles vacíos (por si el paso 3 es opcional)
    const nivelesActivos = opciones.filter(opt => opt.length > 0);
    const nombresActivos = nombres.slice(0, nivelesActivos.length);

    // 3. Cálculo de la Regla Multiplicativa
    let total = 1;
    let resumenPasos = "";
    let cuentaOpciones = "";
    
    nivelesActivos.forEach((opt, i) => {
        total *= opt.length;
        resumenPasos += `- ${nombresActivos[i]}\n`;
        cuentaOpciones += `- ${nombresActivos[i]}: ${opt.length} opción(es)\n`;
    });

    // 4. Generar el Diagrama de Árbol (Texto)
    let diagrama = "Inicio\n|";
    nivelesActivos[0].forEach(opt1 => {
        diagrama += `— ${opt1}\n|`;
        if (nivelesActivos[1]) {
            nivelesActivos[1].forEach(opt2 => {
                diagrama += `   |- ${opt2}\n|`;
                if (nivelesActivos[2]) {
                    nivelesActivos[2].forEach(opt3 => {
                        diagrama += `        |- ${opt3}\n|`;
                    });
                }
            });
        }
    });

    // 5. Mostrar todo en el contenedor
    document.getElementById('resultadoArbol').textContent = `
1) Identifica los pasos del proceso:
${resumenPasos}
2) Cuenta opciones en cada paso:
${cuentaOpciones}
3) Multiplica:
Total = ${nivelesActivos.map(o => o.length).join(' x ')} = ${total}

Diagrama de árbol (decisiones paso a paso):
${diagrama}
    `;
}

//funcion para crear eventos aleatorios 
function generarDatosAleatoriosReglaMultiplicativa() {
    const nombresPasosPosibles = [
        ["Color", "Tamaño", "Estilo", "Material", "Forma", "Tipo"],
        ["Marca", "Modelo", "Origen", "Ubicación", "Opción", "Diseño"],
        ["Acabado", "Patrón", "Clima", "Estación", "Sabor", "Textura"]
    ];

    const opcionesPosibles = [
        ["Rojo", "Azul", "Verde", "Amarillo", "Blanco", "Negro", "Gris", "Naranja", "Morado", "Rosa"],
        ["Pequeño", "Mediano", "Grande", "XL", "S", "M", "L", "XXL"],
        ["Cuadrado", "Circular", "Triangular", "Rectangular", "Ovalado", "Hexagonal"],
        ["Madera", "Metal", "Plástico", "Vidrio", "Cerámica", "Tela"],
        ["Nike", "Adidas", "Puma", "Reebok", "Under Armour", "Fila"],
        ["Sedán", "SUV", "Hatchback", "Camioneta", "Deportivo", "Eléctrico"],
        ["Norte", "Sur", "Este", "Oeste", "Centro", "Periferia"],
        ["Mate", "Brillante", "Pulido", "Rugoso", "Satinado"],
        ["Liso", "Rayado", "Cuadros", "Puntos", "Floral", "Geométrico"],
        ["Cálido", "Frío", "Templado", "Húmedo", "Seco"],
        ["Verano", "Invierno", "Otoño", "Primavera"],
        ["Chocolate", "Vainilla", "Fresa", "Café", "Limón", "Naranja", "Menta"]
    ];

    function getRandomElements(arr, count) {
        const shuffled = arr.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }

    // Paso 1
    document.getElementById('nombrePaso1').value = getRandomElements(nombresPasosPosibles[0], 1)[0];
    document.getElementById('opcionesPaso1').value = getRandomElements(opcionesPosibles[Math.floor(Math.random() * opcionesPosibles.length)], Math.floor(Math.random() * 3) + 2).join(', ');

    // Paso 2
    document.getElementById('nombrePaso2').value = getRandomElements(nombresPasosPosibles[1], 1)[0];
    document.getElementById('opcionesPaso2').value = getRandomElements(opcionesPosibles[Math.floor(Math.random() * opcionesPosibles.length)], Math.floor(Math.random() * 3) + 2).join(', ');

    // Paso 3 (opcional)
    if (Math.random() > 0.4) { 
        document.getElementById('nombrePaso3').value = getRandomElements(nombresPasosPosibles[2], 1)[0];
        document.getElementById('opcionesPaso3').value = getRandomElements(opcionesPosibles[Math.floor(Math.random() * opcionesPosibles.length)], Math.floor(Math.random() * 3) + 2).join(', ');
    } else {
        document.getElementById('nombrePaso3').value = "";
        document.getElementById('opcionesPaso3').value = "";
    }

    calcularReglaMultiplicativa();
}


//AQUI TERMINA EL CODIGO DE REGLA MULTIPLICATIVA Y DIAGRAMA DE ARBOL

//AQUI EMPIEZA EL CODIGO DE PERMUTACIONES Y COMBINACIONES
//funcion factorial
function factorial(f) {
    if (f === 0 || f === 1) return 1;
    let resultado = 1;
    for (let i = 2; i <= f; i++) {
        resultado *= i;
    }
    return resultado;
}


function calcularPermutacionesYCombinaciones(){
    const inputN = document.getElementById('elementoN').value;  
    const inputR = document.getElementById('elementoR').value;
    const na = parseInt(inputN);
    const ra = parseInt(inputR);

    if (isNaN(na) || isNaN(ra) || na < 0 || ra < 0 || ra > na) {
         document.getElementById('resultado35').textContent = "Por favor ingresa valores válidos para N y R.";
         return;
    }
    
    const permutaciones = factorial(na) / factorial(na - ra);
    const combinaciones = factorial(na) / (factorial(ra) * factorial(na - ra));
    document.getElementById('resultado35').textContent = `
        ${na}! = ${factorial(na)}
        P({${na},${ra}}): ${permutaciones}
        C(${na},${ra}): ${combinaciones}
    `;
    
}

function generarNumeroPerCom () {
    const inputN = document.getElementById('elementoN');
    const inputR = document.getElementById('elementoR');
    inputN.value = Math.floor(Math.random() * 100) + 1;
    inputR.value = Math.floor(Math.random() * inputN.value) + 1;

    calcularPermutacionesYCombinaciones();
}

//AQUI TERMINA EL CODIGO DE PERMUTACIONES Y COMBINACIONES

//AQUI TERMINA EL CODIGO DE LA PAGINA


