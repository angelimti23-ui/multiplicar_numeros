const formulario=document.getElementById('formulario')

formulario.addEventListener("submit",function(event){
	event.preventDefault();
	const datos=new FormData(formulario)
	const num1 = Number(datos.get('num1'));
    const num2 = Number(datos.get('num2'));
    const multi = num1 * num2;
    const resultado=document.getElementById('resultado')
    resultado.innerText=multi;
    console.log(multi);
})
