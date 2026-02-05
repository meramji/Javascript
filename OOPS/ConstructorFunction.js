function student(name,age,passion){
    this.name=name;
    this.age=age;
    this.passion=passion;
    return this;
}

let result1 = new student("coder",71,"sofware developer in js");
let result2 =new student("uiop",7,"sofware developer ");// new makes a new object and it then assign value to it. It prevent the overwritting of the parameters in the same object.

console.log(result1);
console.log(result2);
