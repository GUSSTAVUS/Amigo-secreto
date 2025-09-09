// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaAmigos = []
NumeroMaximoPermitido = 4


// Funcion para agregar un nombre
function agregarAmigo(){
    
        let amigoUsuario = document.getElementById("amigo").value;
        let amigoVacio= amigoUsuario.trim();
        if (amigoVacio!=0)
        {
            if(listaAmigos.length<NumeroMaximoPermitido )
            {
                listaAmigos.push(amigoUsuario);
                // console.log(listaAmigos);
                mostrarLista(listaAmigos);
                limpiarCaja();
            } 

            else 
            {
                limpiarCaja();
                alert("Has llegado a la cantidad maxima de amigos");
            }
            
        } // fin del primer if 
        else{
            alert("Lo siento, el nombre de tu amigo no puede quedar en blanco");
            limpiarCaja();
            
        }//fin primer else            
        
}
// fin funcion agregarAmigo

function limpiarCaja (){
    document.querySelector('#amigo').value = '';
}// fin funcion limpiarCaja

 function mostrarLista(lista){
    let listaHTML = document.getElementById("listaAmigos");
    listaHTML.innerHTML = '';
    
    for(let i = 0; i<lista.length;i++){
        let li = document.createElement("li");
        li.textContent= lista[i];
        listaHTML.appendChild(li);
        
      } // fin for

 }//fin funcion mostrarLista


//  funcion para sortear un indice del arreglo listaAmigos 
 function sortearAmigo(){

    if (listaAmigos.length== 0)
    {
        console.log("Lo siento la lista de amigos esta vacia");
    }

    else{
        let indiceGenerado= Math.floor(Math.random()*listaAmigos.length);
        let amigoSorteado = listaAmigos[indiceGenerado];
        // console.log(indiceGenerado);

        let resultadoHTML = document.getElementById("resultado");
        resultadoHTML.innerHTML = ""; 

        let li = document.createElement("li");
        li.textContent = amigoSorteado;

        resultadoHTML.appendChild(li);

    }
    

 }


