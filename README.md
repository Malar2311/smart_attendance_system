# Smart Attendance System using AWS (Team Project)

A serverless cloud-based Smart Attendance System that automates student attendance management using AWS services. This project uses a modern web frontend integrated with AWS serverless backend components.

---

## 📌 Project Overview

The Smart Attendance System allows staff to:

* Register students by uploading their photos
* Upload student images to mark attendance
* Automatically store and retrieve attendance records from the cloud

The system is designed with scalability and automation in mind using AWS serverless architecture.

---

## 🧱 System Architecture

* **Frontend:** HTML, CSS, JavaScript (Web Dashboard)
* **API Gateway:** Receives requests from the frontend
* **AWS Lambda:** Processes image uploads and attendance logic
* **Amazon DynamoDB:** Stores attendance records (Student ID, Date, Status)
* **Amazon S3:** Stores uploaded student

---

## ⚙️ Features

* User-friendly dashboard for attendance management
* Student photo registration module
* Real-time attendance result display (Present / Absent)
* Attendance records viewing dashboard
* Fully serverless and scalable cloud solution

---

## 🖥️ Frontend Details

* Built with **pure HTML, CSS, and JavaScript**
* Drag-and-drop image upload support
* Responsive UI design
* Displays attendance results in tabular format
* Communicates with backend using REST APIs

---

## 🛠️ Technologies Used

* **AWS Services:** S3, Lambda, API Gateway, DynamoDB
* **Frontend:** HTML, CSS, JavaScript
* **Architecture:** Serverless Cloud Architecture

---

## 🚀 How It Works

1. Staff upload student photos via the web dashboard
2. Images are sent to API Gateway as Base64 data
3. AWS Lambda processes the request
4. Student images are stored in S3
5. Attendance data is logged in DynamoDB
6. Attendance records can be viewed from the dashboard

---

## 👥 Team Project

This project was developed collaboratively as part of an academic cloud computing team project.
