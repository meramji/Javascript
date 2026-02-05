let Student={
    myname: "Hi",
    age: "45",
    passion :"A software developer", // These are properties.
    Introduce:function(){
        console.log(this);
        console.log(`Hello my name is ${this.myname} and my age is ${this.age} and my passion is ${this.passion}`); // It is the method and we can write it inside the object
    }
}

Student.Introduce();
