Assignment 2: Personal Portfolio Management System

Student: Muhammed Utemisov

Group: SE-2514

Objective

The goal of this assignment is to create a backend application using Node.js and Express.js. The application allows users to create, view, update and delete profiles.

Project Setup

First, I created a Node.js project and installed Express.

npm init -y
npm install express

Then I created a server in app.js and configured it to run on port 3000.

Project Structure

I divided the project into several parts:

- models/ — stores and manages profile data.
- controllers/ — processes requests and sends responses.
- routes/ — defines API endpoints.
- middleware/ — validates profile data.
- app.js — starts the server and handles errors.

API Endpoints

| GET | /api/profiles | Get all profiles |

| GET | /api/profiles/:id | Get one profile |

| POST | /api/profiles | Create a profile |

| PUT | /api/profiles/:id | Update a profile |

| DELETE | /api/profiles/:id | Delete a profile |

Each profile contains an ID, name, email, professional title and biography.

Validation and Error Handling

I added middleware to check required fields before creating or updating a profile.

The application handles the following errors:

- 400 — Bad Request
- 404 — Not Found
- 500 — Internal Server Error

The server runs at http://localhost:3000.

Postman Testing

Get All Profiles

I used a GET request to get all profiles.

Get One Profile

I used a GET request with an ID to get one profile.

Create Profile

I used a POST request to create a new profile.

Update Profile

I used a PUT request to update a profile.

Delete Profile

I used a DELETE request to delete a profile.

Validation Error

I sent incomplete data and received a 400 error.

Profile Not Found

I requested a profile that does not exist and received a 404 error.

Unknown Route

I tested an unknown route and received a 404 error.

Internal Server Error

I tested the error handler using a temporary route and received a 500 error.

<img width="1917" height="1136" alt="image" src="https://github.com/user-attachments/assets/45a339a0-86af-453b-bca9-11a7ab047e48" />
<img width="1917" height="1140" alt="image" src="https://github.com/user-attachments/assets/77c2c27d-66e0-449a-a884-8e4be8fbcd4c" />
<img width="1917" height="1136" alt="image" src="https://github.com/user-attachments/assets/58fb0ead-b657-4b88-841c-a9f691848cf9" />
<img width="1917" height="1141" alt="image" src="https://github.com/user-attachments/assets/1d1319db-5e98-4336-b764-8142728da6cf" />
<img width="1917" height="1138" alt="image" src="https://github.com/user-attachments/assets/ea58ded7-9667-499a-b397-44a74a19660c" />
<img width="1917" height="1140" alt="image" src="https://github.com/user-attachments/assets/2bf82a8c-a9a2-4b83-a90b-22e27b9e7b41" />
<img width="1917" height="1136" alt="image" src="https://github.com/user-attachments/assets/93e030aa-7a9d-407d-a44e-eb992dbc7f61" />
<img width="1917" height="1140" alt="image" src="https://github.com/user-attachments/assets/ccd8d78c-8daf-4145-b78b-b2b6b8ab2d37" />
<img width="1917" height="1140" alt="image" src="https://github.com/user-attachments/assets/d0f3020c-e99f-466f-9165-a0616dc69af3" />
<img width="1917" height="1142" alt="image" src="https://github.com/user-attachments/assets/145bb441-438d-4c3c-aedc-3ecbf1fd453d" />

Summary

In this assignment, I learned how to create a REST API using Express.js. I used MVC architecture to separate data, routes and application logic. I also learned how to validate requests, handle errors and test endpoints using Postman.
