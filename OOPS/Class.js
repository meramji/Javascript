class car{
    constructor(name,color,mileage){
        this.name=name;
        this.color=color;
        this.mileage=mileage;
    }
    start(){
        console.log(`starting ${this.name} car ..`);
    }
    stop(){
        console.log(`stopping ${this.name} car`); // this will be added to prototype automatically and can be accessed directly in object.
    }
}

let audi=new car("Audi","red","65kmph");
let tata=new car("tata","black","65kmph");
let toyota=new car("toyota","white","65kmph");

console.log(audi);
console.log(tata);
console.log(toyota);

toyota.start();
toyota.stop();
