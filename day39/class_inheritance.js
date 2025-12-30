// // 2. Class level inheritance

// class Parent{
//     #parentAge = 65;

//     constructor(parentName){
//         this.parentName = parentName;
//     }

//     getParentDetails(){
//         return this.parentName;
//     }
// }

// // var p = new Parent();
// // console.log(p.getParentDetails());
// // console.log(p.parentName);

// class Child extends Parent{

//     constructor(childName, parentName){
//         super(parentName);
//         // super method is responsible for object creation of the parent class. 
//         //  it is mandatory to write super method as first line of child constructor in case of inheritance.
//         this.childName = childName;
//     }

//     getChildDetails(){
//         return "Child name is "+this.childName + " Parent name is "+this.parentName;
//     }
// }

// var child = new Child("Alex", "John");
// console.log(child.childName);
// console.log(child.getParentDetails());
// console.log(child.getChildDetails());
// // console.log(child.#parentAge);

// 2. Class level inheritance

class Parent{
    #parentAge = 75;

    constructor(parentName){
        this.parentName = parentName;
    }

    getParentDetails(){
        return this.parentName;
    }
}

// var p = new Parent();
// console.log(p.getParentDetails());
// console.log(p.parentName);

class Child extends Parent{

    constructor(childName, parentName){
        super(parentName);
        // super method is responsible for object creation of the parent class. 
        //  it is mandatory to write super method as first line of child constructor in case of inheritance.
        this.childName = childName;
    }

    getChildDetails(){
        return "Child name is "+this.childName + " Parent name is "+this.parentName;
    }
}

var child = new Child("sanjay", "koushik");
console.log(child.childName);
console.log(child.getParentDetails());
console.log(child.getChildDetails());
// console.log(child.#parentAge);

