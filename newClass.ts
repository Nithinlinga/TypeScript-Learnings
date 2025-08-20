class myClass{
    name:string;
    age:number;
    city:string;
    college:string;
    constructor(name:string,age:number,city:string,college:string){
        this.name=name;
        this.age=age;
        this.city=city;
        this.college=college;

    }
}

var myArray1:myClass=new myClass("person 1",22,"hyd","XYZ");
var myArray2:myClass=new myClass("person 2",24,"hyd","ABC");
var myArray3:myClass=new myClass("person 3",25,"hyd","EFG");
var newArray:myClass[]=[myArray1,myArray2, myArray3]
console.log("Array of Class: ",newArray)
newArray.splice(2,1)
console.log("After Splicing: ",newArray)
newArray.pop();
console.log("After poping: ",newArray)