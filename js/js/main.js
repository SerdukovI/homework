"use strict";

let todos = [];

const getNewTodoId = (todos) =>
	todos.reduce((maxId, todo) => Math.max(maxId, todo.id), 0) + 1;

const createTodo = (todos, text) => {
	const newTodos = {
		id: getNewTodoId(todos),
		text: text,
		is_Completed: false,
	};

	todos.push(newTodos);
	return todos;
};
