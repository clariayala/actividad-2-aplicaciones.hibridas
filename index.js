import fs from 'fs/promises';

const texto1 = 'Los módulos son unidades de código reutilizables';
const texto2 = ' que permiten organizar y encapsular funcionalidades en archivos separados';

// PARTE 1
fs.writeFile('nota1.txt', texto1)
    .then(() => {
        console.log('nota1.txt creado correctamente');
        return fs.writeFile('nota2.txt', texto2);
    })
    .then(() => {
        console.log('nota2.txt creado correctamente');
        return fs.readFile('nota1.txt');
    })
    .then((data1) => {
        const contenido1 = data1.toString();

        return fs.readFile('nota2.txt')
            .then((data2) => {
                const contenido2 = data2.toString();
                const frase = (contenido1 + contenido2).toUpperCase();

                return fs.writeFile('frase.txt', frase);
            });
    })
    .then(() => {
        console.log('frase.txt creado correctamente');
    })
    .catch((error) => {
        console.error(error);
    });


