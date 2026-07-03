let promiseOne = new Promise(function(resolve , reject ){

    setTimeout(()=>{
        // console.log('work done ');
        resolve({username:'akg ' , email: 'akg@gmail.com'});
    }, 1000);
})

promiseOne.then(function(user){
    // console.log('promise consumed ');
    console.log(user);
})


