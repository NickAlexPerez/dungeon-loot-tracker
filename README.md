# Dungeon Loot Tracker

A small web app for tracking loot in tabletop RPGs, built with **FastAPI**, **Uvicorn**, **Jinja2**, and **JavaScript**.  

This app lets you add loot items and view a list of collected treasure in real time. Currently, data is stored **in memory**, so it will reset if the server is restarted.  

---

## Features
- Add new loot items (name, type, value) via a simple form.  
- View a list of all loot items dynamically.  
- Fully interactive front-end using JavaScript.  
- Minimal setup, beginner-friendly FastAPI backend.  

---

## Folder Structure
dungeon-loot-tracker/
└─ app/
├─ main.py # FastAPI backend
├─ static/ # JS, CSS, images
│ └─ script.js
└─ templates/ # HTML templates
└─ index.html


---

## Getting Started

### Prerequisites
- Python 3.9+  
- pip  
- (Optional) virtual environment

### Installation
1. Clone the repository:
```bash
git clone <repository-url>
cd dungeon-loot-tracker
```

2. Create and activate a virtual environment:
```
python -m venv venv
# macOS/Linux
source venv/bin/activate
# Windows
venv\Scripts\activate
```

3. Install Dependencies:
```
pip install fastapi uvicorn jinja2
```

---
Running the App

```
uvicorn app.main:app --reload
```

 - Open your browser at http://127.0.0.1:8000/
 - Add loot and see it appear in the list!