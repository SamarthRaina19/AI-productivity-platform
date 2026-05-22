Documents to contain day wise learning outcomes required witht this project
# day 1 ---> basic setups and folder structure
# Backend Architecture

routes/ or routers/
- Contains API endpoints

services/
- Contains business logic

models/
- Defines data structures/schemas

database/
- Database setup and queries

main.py
- Application entry point only

## Best Practice
Keep routes thin and logic inside services

# Day 2 Notes

## Client-Server Architecture
- Frontend handles UI
- Backend handles logic/data
- Communication happens using APIs

## API
- API = communication bridge
- Frontend sends request
- Backend sends response

## HTTP GET
- Used to fetch data

## JSON
- Standard data format between frontend and backend

## React useEffect
- Runs side effects
- Commonly used for API calls

## Service Layer
- Keeps API logic separated from UI
- Makes scaling easier

## venv Folder

- Virtual environment for Python
- Contains installed packages and internal files
- Not part of application logic
- Usually ignored/hidden in editor

## Real Backend Entry Point

backend/app/main.py

## Python Virtual Environment (venv)

- Creates isolated Python environment
- Keeps project dependencies separate
- Must activate before backend work
- Prevents dependency conflicts

## Activation

Windows:
.\venv\Scripts\activate

Deactivate:
deactivate