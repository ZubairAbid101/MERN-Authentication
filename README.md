<div>
  <img style="100%" src="https://capsule-render.vercel.app/api?type=waving&height=100&section=header&reversal=false&fontSize=70&fontColor=FFFFFF&fontAlign=50&fontAlignY=50&stroke=-&descSize=20&descAlign=50&descAlignY=50&theme=cobalt"  />
</div>

# MERN Authentication

A production ready authentication starter using MongoDB, Express, React, and Node.js with JWT, secure httpOnly cookies, email verification, and password reset via OTP.

<p align="center">
  <img src="assets/Banner.png" />
</p>

![Login](assets/Login.gif)
![Login](assets/VerifyEmail.gif)
![Login](assets/ResetPassword.gif)

## Features

- JWT auth with httpOnly cookies and CORS configured
- Email verification flow
- Password reset via email OTP
- Secure password hashing
- Modular controllers, routes, middlewares, and models
- Ready-to-use React pages
- SMTP integration via Brevo

## Tech Stack

- **Backend**: Express, Mongoose, JWT, bcrypt, Nodemailer, axios
<p align="center">
    <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
    <img src="https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose" />
    <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens" />
    <img src="https://img.shields.io/badge/bcrypt-072F5F?style=for-the-badge" />
    <img src="https://img.shields.io/badge/Nodemailer-00B060?style=for-the-badge&logo=maildotru&logoColor=white" />
</p>

- **Frontend**: Vite, React, Tailwind CSS
<p align="center">
    <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
    <img src="https://img.shields.io/badge/TailwindCSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
</p>

- **Database**: MongoDB Atlas
<p align="center">
    <img src="https://img.shields.io/badge/MongoDB_Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
</p>

- **Mailer**: Brevo SMTP

## Environment Variables

To run this project, you will need to add the following environment variables to your .env file

- **Client Side Variables**: `VITE_API_URL`
- **Server Side variables**: `MONGODB_URI`, `JWT_SECRET`, `NODE_ENV`, `SMTP_USER`, `SMTP_PASSWORD`, `SENDER_EMAIL`

## Installation

```
bash
# in server/
npm i
npm run server

# in client/
npm i
npm run dev
```

## Social Media

<div align="center">
  <a href="https://www.linkedin.com/in/zubair-abid-profile/" target="_blank">
    <img src="https://img.shields.io/static/v1?message=LinkedIn&logo=linkedin&label=&color=0077B5&logoColor=white&labelColor=&style=for-the-badge" height="40" alt="linkedin logo" />
  </a>
</div>

<div>
  <img style="100%" src="https://capsule-render.vercel.app/api?type=waving&height=100&section=footer&reversal=false&fontSize=70&fontColor=FFFFFF&fontAlign=50&fontAlignY=50&stroke=-&descSize=20&descAlign=50&descAlignY=50&theme=cobalt"  />
</div>
