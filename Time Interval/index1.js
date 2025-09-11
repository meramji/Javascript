//set timeout work once but set iterval works continously in time  determined by the user.
//cleartimeout and clearinterval is used to remove the timeout anf interval .

let count=10;

 let interval=setInterval(function() {;
    if(count>=0){
        console.log(count);
        count--;
    }
    else{
        clearInterval(interval);        
        }
    },1000);