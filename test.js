"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Item = /** @class */ (function () {
    function Item(name, price) {
        this.itemName = name;
        this.unitPrice = price;
    }
    Item.prototype.show = function () {
        console.log("ItemName: " + this.itemName + "\nUnitPrice: " + this.unitPrice);
    };
    return Item;
}());
var person = { name: "abc" };
var item = new Item('book', 1200);
console.log(item);
console.log(Item);
item.show();
