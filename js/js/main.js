"use strict";

const todoKeys = {
	id: "id",
	text: "text",
	is_Completed: "is_Completed",
};

const errTodoNotFound = (todoId) => `Todo with id ${todoId} not found`;

const todos = [];

const getNewTodoId = (todos) =>
	todos.reduce((maxId, todo) => Math.max(maxId, todo[todoKeys.id]), 0) + 1;

const createTodo = (todos, text) => {
	const newTodos = {
		[todoKeys.id]: getNewTodoId(todos),
		[todoKeys.text]: text,
		[todoKeys.is_Completed]: false,
	};

	todos.push(newTodos);
	return todos;
};

const completeTodoById = (todos, todoId) => {
	const todo = todos.find((todo) => todo[todoKeys.id] === todoId);
	if (!todo) {
		console.error(errTodoNotFound(todoId));
		return null;
	}
	todo[todoKeys.is_Completed] = !todo[todoKeys.is_Completed];
	return todo;
};

const deleteTodoById = (todos, todoId) => {
	const todoIndex = todos.findIndex((todo) => todo[todoKeys.id] === todoId);
	if (todoIndex === -1) {
		console.error(errTodoNotFound(todoId));
		return todos;
	}
	todos.splice(todoIndex, 1);
	return todos;
};

// const deleteTodoById = (todos, todoId) => {
// 	return todos.filter((todo) => todo[todoKeys.id] !== todoId);
// };
