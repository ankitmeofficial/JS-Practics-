console.log("Hello world ");

let element = document.getElementById('intro');
// element.innerHTML='Changed Hello World ';
// element.style.fontSize='50px';

let btnelement = document.getElementsByClassName('btn');
let btnidelement= document.getElementById('btnid');



btnidelement.addEventListener('click',function(){
    element.style.fontSize='150px';
    console.log('i am clicked ');
    
});

btnelement.addEventListener('click', function(){
    console.log('i am clicked ');
    element.style.fontSize='150px';

});





