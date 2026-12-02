"use strict";
// Задание 1.
// Дан массив пользователей:
// const users = [
//   { name: 'Alex', age: 24, isAdmin: false },
//   { name: 'Bob', age: 13, isAdmin: false },
//   { name: 'John', age: 31, isAdmin: true },
//   { name: 'Jane', age: 20, isAdmin: false },
//]
// Добавьте в конец массива двух пользователей:
// { name: 'Ann', age: 19, isAdmin: false },
// { name: 'Jack', age: 43, isAdmin: true }

// Задание 2.
// Используя массив пользователей users из предыдущего задания, напишите функцию getUserAverageAge(users), которая возвращает средний возраст пользователей.

// Задание 3.
// Используя массив пользователей users из предыдущего задания, напишите функцию getAllAdmins(users), которая возвращает массив всех администраторов.

// Задание 4.
// Напишите функцию first(arr, n), которая возвращает первые n элементов массива. Если n == 0, возвращается пустой массив [], если n == undefined, то возвращается массив с первым элементом.

const numberTask = (task) => `Задание ${task}`;
console.log(numberTask(1));

const users = [
	{ name: "Alex", age: 24, isAdmin: false },
	{ name: "Bob", age: 13, isAdmin: false },
	{ name: "John", age: 31, isAdmin: true },
	{ name: "Jane", age: 20, isAdmin: false },
];

users.push({ name: "Ann", age: 19, isAdmin: false });
users[5] = { name: "Jack", age: 43, isAdmin: true };

console.log(users);

console.log(numberTask(2));

let ageAvg = 0;

function getUserAverageAge(array) {
	let sumAge = 0;
	for (let i = 0; i < array.length; i++) {
		sumAge += array[i].age;
		ageAvg = sumAge / array.length;
	}
	return ageAvg;
}

console.log(getUserAverageAge(users));

console.log(numberTask(3));

// console.log(users);

const getAllAdmins = (array) => {
	let admin = [];
	for (let i = 0; i < array.length; i++) {
		if (array[i].isAdmin === false) {
		} else {
			admin.push(array[i]);
		}
	}
	return admin;
};

console.log(getAllAdmins(users));

console.log(numberTask(4));

const first = (arr, n) => {
	for (let i = 0; i < arr.length; i++) {
		if (n == 0) {
			return (arr = []);
		} else if (n == undefined) {
			return arr[0];
		} else {
			let array = [];
			for (let j = 0; j < n; j++) {
				array.push(arr[j]);
			}
			return array;
		}
	}
};
console.log(first(users, 0));
console.log(first(users));
console.log(first(users, 5));
