function Student (name,age,passion){
    return{
        myname:name,
        age:age,
        passion:passion,
        Introduce:function(){
        console.log(`Hello my name is ${this.myname} and my age is ${this.age} and my passion is ${this.passion}`); // It is the method and we can write it inside the object
    }
    }
}

let S1=Student("Ninja",6,"gamer");
let S2=Student("Comando",67,"gamer");

S1.Introduce();
S2.Introduce();
