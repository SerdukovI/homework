"use strict";

const todoKeys = {
	id: "id",
	text: "text",
	is_Completed: "is_Completed",
};

let todos = [];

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
	if (todo === undefined) {
		console.error(`Todo with id ${todoId} not found`);
		return null;
	}
	todo[todoKeys.is_Completed] = !todo[todoKeys.is_Completed];
	return todo;
};
