
function Comparacao(){
   let gasolinaComparar =  document.querySelector('#gasolina').value
   let alcoolComparar = document.querySelector('#alcool').value


    if (gasolinaComparar === '' || alcoolComparar === '') {
    result.innerHTML = 'Preencha os dois campos'
    return
  }
  

    let resultado = alcoolComparar / gasolinaComparar


    if( resultado < 0.70 ){
        result.innerHTML = 'Abasteça com Álcool'
        
    }
    else {
       result.innerHTML = 'Abasteça com Gasolina'
        
        
    }





} 
