# user-profile-generator
User Profile Card Generator

Project Description

The User Profile Card Generator is a web application built using Python Flask, HTML, CSS, and JavaScript.

It allows users to enter their name, bio, and image URL. The information is sent to the Flask backend using a POST request with JSON data. The backend validates the input and returns a JSON response. The frontend displays the response as a formatted profile card.

Technologies Used

- Python
- Flask
- HTML
- CSS
- JavaScript
- JSON

Project Structure

User-Profile-Card/
│
├── app.py
├── requirements.txt
├── README.md
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js

Features

- User name input
- Bio input (maximum 200 characters)
- HTTPS image URL validation
- POST request using Fetch API
- JSON data communication
- Server-side input validation
- Profile card generation from server response
- Safe text display using textContent
- Clear error messages for invalid input

Installation and Setup

Step 1: Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL

Step 2: Open the project folder

cd User-Profile-Card

Step 3: Install dependencies

pip install -r requirements.txt

Step 4: Run the Flask application

python app.py

Step 5: Open in browser

Visit:

http://127.0.0.1:5000

API Endpoint

POST /profile

The frontend sends profile information to the backend in JSON format.

Example request:

{
  "name": "Sravanthi",
  "bio": "I am learning Python and Flask.",
  "image_url": "https://placehold.co/150x150/png"
}

Example successful response:

{
  "name": "Sravanthi",
  "bio": "I am learning Python and Flask.",
  "image_url": "https://placehold.co/150x150/png"
}

Validation Rules

1. All fields are required.
2. Bio must not exceed 200 characters.
3. Image URL must use HTTPS.
4. Invalid input returns HTTP 400 with an error message.
5. User-provided text is displayed safely as text, not HTML.

Testing

The following test cases are included:

Test Case| Expected Result
Valid user details| Profile card generated
Empty fields| Error message
Bio over 200 characters| Error message
HTTP image URL| Error message
HTML entered in bio| Displayed as plain text


Author

Sravanthi

Conclusion

This project demonstrates frontend and backend communication using Flask, JSON, and JavaScript Fetch API. It also demonstrates server-side validation and safe handling of user input.
