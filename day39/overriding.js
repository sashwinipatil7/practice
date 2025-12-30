// // 4. Polymorphism :
// //     A single thing can have multiple forms is called as Polymorphism. 
// //     There are two ways of polymorphism 
// //         1. Method Overriding :
// //             Methods with same name with same number of arguments but in different class.

// //         2. Method Overloading :  
// //             Methods with same name with different number of arguments in same class. 



// // 1. Method Overriding :

// class Birds {

//     constructor(birdsName){
//         this.birdName = birdName;
//     }
//     speak(){
//         console.log("birds  can speak");
//     }

//     getBirdName(){
//         return this.BirdName;
//     }
// }

// class Parrot extends Birds{
    
//     constructor(BirdName, BirdName2){
//         super(BirdName2);
//         this.BirdName = BirdName;
//     }

//     Speak(){
//         console.log("Dog can bark");
//     }

//     getBirdName(){
//         return this.BirdName;
//     }

//     getSpeakDetails(){
//         this.Speak(); //  this will call bark method from Dog class.
//         super.Speak(); //  this will call bark method from Animal class.
//         console.log(this.BirdName); // TBD  
//         console.log(super.BirdName2);
//         return "";
//     }
// }

// //var parrot = new.BirdsName("parrot", "peacock");

// //console.log(parrot.getSpeakDetails());


// Child class

//}


// Parent class
class Birds {
    constructor(birdName) {
        this.birdName = birdName;
    }

    speak() {
        console.log("Birds can speak");
    }

    getBirdName() {
        return this.birdName;
    }
}

// Child class
class Parrot extends Birds {
    constructor(birdName, extraBirdName) {
        super(extraBirdName); //  parent
        this.birdName = birdName; // in child
    }

    // Method Overriding
    speak() {
        console.log("Parrot says: vittu_vittu!");
    }

    getSpeakDetails() {
        this.speak();         //  child's
        super.speak();        //  parent's 
        console.log(this.birdName);
    }
}

// instance(copy) of Parrot
const parrot = new Parrot("Green Parrot", " blue Peacock");
parrot.getSpeakDetails();
