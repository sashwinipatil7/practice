
// one line of code ==> blocks of code ==> function ==> class ==> modules

export var add = (a, b)=>a + b;

export var mul = (x, y)=>x * y;

export var div = (a, b)=> a / b;

export var sub = (a ,b)=> a - b;

// exporting code for reusability.

console.log(add(100,120));


export class Animal{
    animalCount = 10;

    getAnimalCount(){
        return this.animalCount;
    }
}

export class Animal1{
    animalCount1 = 50;

    getAnimalCount1(){
        return this.animalCount1;
    }
}



