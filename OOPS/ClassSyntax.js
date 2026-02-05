class Student{
    // name="hello";
    // age=26;
    // passion="Football"
    constructor(name,age,passion){
        this.name=name;
        this.age=age;
        this.passion=passion; // constuctor function can be used in the class to pass argument.
    }
    introduce(){
        console.log(this.name,this.age,this.passion)
    }
}
let s1 = new Student("Hi",8,"chess");
console.log(s1);

let s2 = new Student("coder",90,"software");
console.log(s2);
s1.introduce();