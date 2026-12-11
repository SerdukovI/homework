"use strict";

function myFunc(name) {
	console.log(name + "log");
}

const func = (func) => {
	const name = "alex";
	func(name);
};

func(myFunc);

const array = [1, 23, 22, 453, 48, 5435, 3465, 54, 3465, 3];

const users = [
	{
		name: "Alex",
		age: 12,
		isAdmin: true,
	},
	{
		name: "Bob",
		age: 21,
		isAdmin: false,
	},
	{
		name: "Rich",
		age: 32,
		isAdmin: false,
	},
	{
		name: "Ray",
		age: 11,
		isAdmin: true,
	},
];

const newAge = users.map((array) => (array.age >= 18 ? array.age : false));

// console.log(newAge);

const NewArray = array.map((number) => number / 2);

// console.log(NewArray);

const even = array.filter((num) => num % 2 === 0);
const isAdmin = users.filter((array) => array.isAdmin);
console.log(isAdmin);
// console.log(even);

const findFirst = array.find((num) => num > 56);
const findIndex = array.find((num) => num % 2 === 0);
console.log(findIndex);
console.log(findFirst);

// console.log(array.includes(24));

const hasEven = array.some((num) => num > 0);
console.log(hasEven);
const everyEven = array.every((num) => num % 2 === 0);
console.log(everyEven);

const sum = (array) => {
	const sumAge = array.reduce((acc, array) => {
		if (array.age < 18) {
			return acc;
		} else {
			return (acc += array.age);
		}
	}, 0);
	return sumAge;
};

console.log(sum(users));

const sort = array.sort((a, b) => a - b);
console.log(sort);

const slice = array.slice(1, 4);
console.log(slice);

array.splice(0, 4, 1, 2, 3, 4);
console.log(array);
