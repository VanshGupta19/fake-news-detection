Fake News Detection Web Application

This is a full stack web application that detects whether a given news text is Fake or Real based on keyword based checking. The system is developed as a part of the Introduction to Full Stack Development Flexi Credit Course.

Technologies Used

Frontend:
HTML, CSS, JavaScript

Backend: 
Node.js, Express.js, MongoDB Atlas

Authentication: 
JWT Token Based

Working Description

1.User enters news text on the Detect page.
2.User must first Sign Up or Login.
3.User credentials are stored securely in MongoDB.
4.After login, user can access Detect page.
5.News text is sent to backend API.
6.Backend checks for specific keywords commonly used in fake news.
7.If fake keywords are found, output is Fake. Otherwise output is Real.
8.Result is displayed on result page with color coding.

Folder Structure

fake-news-detection/
│
├── backend/
│   ├── server.js
│   ├── .env
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── User.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   └── routes/
│       ├── authRoutes.js
│       └── detectRoutes.js
│
└── frontend/
    ├── index.html
    ├── auth.html
    ├── detect.html
    ├── result.html
    └── style.css

How to Run the Project

Step 1: Run Backend

Go inside the backend folder and run the following commands:

npm install
npm start

Backend will start at:

http://localhost:5000

Step 2: Run Frontend

Open the frontend folder and open index.html in browser.

(You can also use Live Server in VS Code.)

Sample Test Cases

Real News Examples:

1.The Indian Space Research Organisation successfully launched a PSLV rocket today morning from Sriharikota as per official reports.
2.The Ministry of Health has announced that all government hospitals will adopt new digital patient record systems next year to improve efficiency in medical treatment.

Fake News Examples:

1.Breaking news: Everyone will get free money from tomorrow.
2.Leaked government claims that every citizen will receive one lakh rupees directly in their bank account next week.

Conclusion

This project implements full stack development with authentication, database connection, routing, frontend and backend integration. It demonstrates how a simple backend logic can be combined with frontend UI to produce a working real world concept of fake news detection.
