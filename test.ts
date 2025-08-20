export interface Person{
    name:string,
    age?:number
}

class Item{
    itemName:string
    unitPrice:number
    constructor(name:string,price:number){
        this.itemName=name;
        this.unitPrice=price;
    }
    show():void{
        console.log("ItemName: "+ this.itemName+"\nUnitPrice: "+this.unitPrice);
        
    }
}

var person:Person={name:"abc"}

var item:Item=new Item('book',1200);
console.log(item);
console.log(Item);
item.show();