document.write('<hr>Mi primer programa en Javascript');

let nom1= prompt('Entre nombre ');


document.write('<br> su nombres es ' + nom1);


for (let i = 1; i <=10; i++) {
    document.write('<br> Nombre'+ i);
    
}

document.write ('<h3> lista de Tarea generadas por: </h3>');

for(let i=1; i<=5; i++){  
   document.write('<br> Nombre'+ i);
}
 document.write("<hr>");
let tipoUsuario= prompt (' Es usuario premium o Normal:');

if (tipoUsuario === 'premium'){
    document.write('Bienvenido, puedes usar los servicios.');
}
else{document.write (' Bienvenido, para acceder a todos los servicios adquiere la version premium.');}