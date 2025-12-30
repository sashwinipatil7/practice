

console.log("This is start statement");
	function addition(){
		var x = 100;
		var y = 200;
		var z = x + y;
		return z;
		}
		
	 var settimer = setTimeout(()=>{
		console.log("This is 1st statement of setTimeOut Function");
		var add = addition();
		console.log("Addition Is = "+add);
		},2000);
		
	console.log("This is Middle Statement");
	
	function first(){
		console.log("This Is The First Function");
	}
	
	var settimer=setInterval((j)=>{
			console.log("clear");
	},3000);
		
	setTimeout(()=>{
		clearInterval(settimer);
	},17000);