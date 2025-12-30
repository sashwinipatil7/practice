// Iterator :


var arr = [41,15,17,29,11,22];

var obj = {...arr};

 var obj1 = {studId: 4};
 obj2 = {studId:5};

 console.log(obj);

var myIterator = {
    data : arr,
    count: 0,
    create:function(){
    // next:function(){
        if(this.count < this.data.length){
            return {studId: this.data[this.count++], done: true}
        } else {
            return {studId: undefined, done: false}
        }
    }
}

// console.log(myIterator.next());

console.log(myIterator.create());
console.log(myIterator.create());
console.log(myIterator.create());

console.log("Hello I want to perform some other operations");

console.log(myIterator.create());
console.log(myIterator.create());
console.log(myIterator.create());
console.log(myIterator.create());
