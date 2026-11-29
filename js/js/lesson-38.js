// Задача 1.
// Создайте объект person с несколькими свойствами, содержащими информацию о вас. Затем выведите значения этих свойств в консоль.

// Задача 2.
// Создайте функцию isEmpty, которая проверяет является ли переданный объект пустым. Если объект пуст - верните true, в противном случае false.

// Задача 3.
// Создайте объект task с несколькими свойствами: title, description, isCompleted.
// Напишите функцию cloneAndModify(object, modifications), которая с помощью оператора spread создает копию объекта и применяет изменения из объекта modifications.
// Затем с помощью цикла for in выведите все свойства полученного объекта.

// Задача 4.
// Создайте функцию callAllMethods, которая принимает объект и вызывает все его методы.

// Пример использования:
// const myObject = {
//     method1() {
//         console.log('Метод 1 вызван');
//     },
//     method2() {
//         console.log('Метод 2 вызван');
//     },
//     property: 'Это не метод'
// };
// callAllMethods(myObject);

const displayTask = (taskNumber) => `Задача ${taskNumber}`;
const AGE = 21;
console.log(displayTask(1));

const person = {
	name: "Ivan",
	AGE,
	heigh: 179,
};

const person1 = {};

console.log(
	`Имя: ${person.name} \nвозраст: ${person.AGE}\nрост: ${person.heigh}`,
);
console.log(person);

console.log(displayTask(2));

const isEmpty = (object) => {
	for (const key in object) {
		return true;
	}
	return false;
};

console.log(isEmpty(person));
console.log(isEmpty(person1));

console.log(displayTask(3));

const task = {
	title: "Заголовок",
	description: "Описание",
	isCompleted: true,
};

const html = {
	header: "Голова",
	body: "Тело",
	footer: "Подвал",
};

// for (const key in task) {
// 	console.log(task[key]);
// }

let newObject;

const cloneAndModify = (object, modifications) => {
	newObject = { ...object, ...modifications };
	return newObject;
};

console.log(cloneAndModify(task, html));

for (const key in newObject) {
	if (key in newObject) {
		console.log(`${key}:`, newObject[key]);
	}
}

console.log(displayTask(4));

const myObject = {
	method1() {
		return "Метод 1 вызван";
	},
	method2() {
		return "Метод 2 вызван";
	},
	property: "Это не метод",
};

const callAllMethods = (object) => {
	for (const key in object) {
		if (typeof object[key] == "function") {
			console.log(object[key]());
		} else return "Это не функция";
	}
};

console.log(callAllMethods(myObject));
