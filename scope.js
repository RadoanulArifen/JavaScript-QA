//Global Scope

let name  ='Arifen';

function sayHello(){
    console.log("Radoanul"+' '+name);
    
}

sayHello();

//Functional Scope

function sayHello2(){
    let name2  ='Arifen';
    console.log(name2);
    
}

sayHello2();

//Block Function
if (true){
    let result = 20;
    console.log(result);
    
}



//Lexical Environment
 
function outter(){
    let name = 'BD';
    function inner(){
        console.log(name);
        
    }
    inner();
}

outter();
