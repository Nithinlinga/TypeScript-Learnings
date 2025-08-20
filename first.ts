var ename:string='SaiRam'
var isEdited:boolean=true
var age:number=23
console.log(ename)
console.log(age)
console.log(isEdited)
 
var products:string[]=['aa','bb','cc']
console.log(products)
 
products.splice(2,1)
console.log(products)
 
var  employee:any ={
    name:'abc',
    age:23,
    isGraduate:false
}
 
console.log(employee)
console.log(employee.name)
 
var res = JSON.stringify(employee)
console.log(res)
var obj = JSON.parse(res)
console.log(obj)