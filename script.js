class Student{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
}

let Yashfi = new Student("Yashfi", "9");
console.log(Yashfi);

let Ahnaf = new Student("Ahnaf", "10");
console.log(Ahnaf);

document.getElementById("student1").innerHTML = " My name is " + Ahnaf.name + "<br> My age is " + Ahnaf.age;
document.getElementById("student2").innerHTML = " My name is " + Yashfi.name + "<br> My age is " + Yashfi.age;