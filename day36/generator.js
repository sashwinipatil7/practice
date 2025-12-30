
// Generator :


function* myGenerator(){
    yield "ashwini";
    yield 500;
    yield 7;
    yield true;
    yield "Hello";
    yield null;
}

var generatorObj = myGenerator();

// console.log(myGenerator().next())
console.log(generatorObj.next());
console.log(generatorObj.next());
console.log(generatorObj.next());

console.log("Hello how are you");

console.log(generatorObj.next());
console.log(generatorObj.next());
console.log(generatorObj.next());
console.log(generatorObj.next());
console.log(generatorObj.next());
