let fruit=["mango","apple","banana","cherry","strawberry","blueberry"];
fruit.pop();
console.log(fruit);
fruit.shift();
console.log(fruit);
fruit.splice(1,1);
console.log(fruit);
fruit=[1,2,3,4];
console.log(fruit);
console.log(fruit[0]);
fruit=["mango","apple","banana","cherry","strawberry","blueberry"]
fruit[2]=5;
for(let key of fruit){
	console.log(key);
}
fruit.push("pineapple");
for(let key in fruit){
	console.log(fruit[key]);
}
