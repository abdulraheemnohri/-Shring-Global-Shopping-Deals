# Shring — Global Shopping Deals Fetcher

"All global discounts. One platform. 100% self-hosted."

This project is a self-hosted shopping deals aggregator that automatically searches for offers and discounts globally.

## Setup

### Backend

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Install the dependencies:
    ```bash
    npm install
    ```
3.  Set up the database:
    ```bash
    node db/setup.js
    ```

### Frontend

1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install the dependencies:
    ```bash
    npm install
    ```

## Running the Project

### Backend

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Start the server:
    ```bash
    node index.js
    ```
    The backend server will be running at `http://localhost:3001`.

### Frontend

1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Start the development server:
    ```bash
    npm run dev
    ```
    The frontend development server will be running at `http://localhost:5173` by default.
