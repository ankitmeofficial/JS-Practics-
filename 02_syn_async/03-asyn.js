console.log('wait');
setTimeout(()=>console.log('hn ji '), 2000);

const asynfunction = new promise((resolve , reject )=>{
    setTimeout(()=>{
        resolve('hn ji resolve ho gya kaam kya ji '),2000
    });
    
});
asynfunction.then((message)=>console.log(message))

console.log('end')