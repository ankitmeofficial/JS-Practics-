setTimeout(function , time )
ex -
function intor(){
    console.log("Hello ji " );
};
 setTimeout(intor , 2000 );


or in this function is outsie declear or setTimeout and we are passing it as a parameater , but we can pass as a call back funciton in inside setTimeout,  same above thing can be writtne as 

setTimeout(()=>{
    console.log("Hello ji " )
},2000)