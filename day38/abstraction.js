// Abstraction :
//     Hiding the internal details from the user is called as Abstraction. 
//     We can achieve the abstraction using :
//         1. Closure 
//         2. making the private methods and properties. (ES2022 has introduced private fields)

        // 1. Closure (Already discussed in Encapsulation).

        // 2. Making private fields 

        class Car {
            // private property
            #color = "White";
    
            // public property
            model = "S11";
            engineStatus = "BS6";
    
            // public methods of the class
            startCar(){
                this.#startEngine();
                return "start Car";
            }
    
            // public methods of the class
            stopCar(){
                this.#stopEngine();
                return "Stop Car";
            }
    
            // private methods of the class
            #startEngine(){
                console.log("Internal start process of engine");
            }
    
            // private methods of the class
            #stopEngine(){
                console.log("Internal end process of engine");
            }
        }
    
        var myCar = new Car();
         console.log(myCar.color);
        console.log(myCar.startCar());
        console.log(myCar.stopCar());
       // console.log(myCar.#startEngine());