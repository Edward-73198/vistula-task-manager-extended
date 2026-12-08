# Task Manager Extended

Student ID: 73198

## Live Application

https://edward-73198.github.io/vistula-task-manager-extended/

## Database Structure

categories
- id
- name

tasks_extended
- id
- title
- description
- completed
- category_id

## Relationship

Each task belongs to one category.

category_id is a foreign key referencing categories.id.

## Example REST Requests

GET /categories?select=*

GET /tasks_extended?select=*

GET /tasks_extended?completed=eq.false

PATCH /tasks_extended?id=eq.1

## Pull Requests

Incoming Pull Request:
(To be added)

Outgoing Pull Request:
(To be added)
