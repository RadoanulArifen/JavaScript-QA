
class myclass{
    constructor(){
        console.log("Call");
        
    }
    x = 50;
    myFun(){
        console.log("Hello OOP");
        
    }
}


let myObj = new myclass();
myObj.myFun() 
console.log(myObj.x);


class Student{
    constructor(name,roll){
        this.name = name;
        this.roll = roll;

        console.log(name,roll);
        
    }
}

const std1 = new Student("Arifen",10);
const std2 = new Student("Fahim",20);


class Anisa{
    constructor(name="Anisa Azad", id=167){
        this.name = name;
        this.id = id;
    }
}

const fahim = new Anisa();
console.log(fahim.name,fahim.id);

