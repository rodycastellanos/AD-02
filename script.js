/* Modificarán el primer "Hola Mundo" para que diga "Adiós" con JS */
document.querySelector('h1').textContent = 'Adiós';

/* Cambiar el color de la fuente de un encabezado a naranja con JS */
const h2s = document.getElementsByTagName('h2');

h2s[1].style.color = 'orange';

/* Se ha añadido un encabezado en la que se puede hacer clic y cuyo color de fuente se ha cambiado a marrón con JS */
const encabezado = document.getElementById('cambiaColor');

encabezado.onclick = function() {
    encabezado.style.color = 'brown'; 
};