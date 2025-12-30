function test1(a){
    console.log(a);
    
    return function(b){
        console.log(b);
        // business logic 
        return function(c){
            console.log(c);

            return function(d,x){
                console.log(d, x);

                return function(e){
                    console.log(e);
                    console.log(a,b,c,d,e,x);
                }
            }
        }
    }
}



test1(10,45,67)(20)(30)(40,100,56)(50,54);