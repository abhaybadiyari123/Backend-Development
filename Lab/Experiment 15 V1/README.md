# Experiment 15 V1 – Django To-Do App

Built a full-stack to-do list web application using Django, SQLite, and Django templates. Implemented complete CRUD functionality to create tasks, display pending and completed task counts, toggle task completion status, and delete tasks.

## What We Have Used in This
- **Django Framework:** Project and app configuration (`django-admin`, `settings.py`, `urls.py`).
- **Django ORM Models:** `models.Model` with `CharField`, `BooleanField(default=False)`, and `DateTimeField(auto_now_add=True)`.
- **SQLite Database:** Automated database migrations via `makemigrations` and `migrate`.
- **Django Views & Context:** Function-based views (`task_list`, `add_task`, `toggle_task`, `delete_task`) and context dictionary passing.
- **Django Template Language (DTL):** Template tags `{% for %}`, `{% if %}`, `{% csrf_token %}`, and dynamic context rendering.

## What I Learned from This
- The Django MVT (Model-View-Template) architectural pattern and how it differs from Express MVC.
- How Django's built-in ORM abstracts SQL queries into Python objects (`Task.objects.all()`, `.filter()`).
- The role of CSRF tokens (`{% csrf_token %}`) in securing form POST requests against cross-site request forgery.
- How to manage database schema evolutions using Django's migration engine.
- How URL routing maps HTTP requests to view functions and renders context data inside HTML templates.
