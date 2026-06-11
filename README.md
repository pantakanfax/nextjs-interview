# Frontend User Management

Frontend User Management เป็นโปรเจ็กต์แบบทดสอบสำหรับตำแหน่ง Frontend Developer
พัฒนาด้วย Next.js App Router, React, TypeScript และ Tailwind CSS

โปรเจ็กต์นี้เป็นระบบจัดการผู้ใช้งานเบื้องต้น โดยเชื่อมต่อกับ Reqres API สำหรับทดสอบ flow การใช้งาน เช่น Login, Register, List Users และ Edit User

## Tech Stack

* Next.js 16.2.7
* React 19.2.4
* TypeScript
* Tailwind CSS v4
* Google Font: Prompt
* Reqres Demo API

## Features

* หน้า Login
* หน้า Register
* หน้าแสดงรายการผู้ใช้งาน
* หน้าแก้ไขข้อมูลผู้ใช้งาน
* Client-side validation
* Responsive UI
* เชื่อมต่อ API ผ่าน Reqres
* แยก API helper และ type สำหรับใช้งานในโปรเจ็กต์

## Reqres API

โปรเจ็กต์นี้ใช้ Reqres legacy demo endpoints สำหรับทดสอบระบบจัดการผู้ใช้งาน

Endpoints ที่ใช้งาน:

```text
GET    /api/users?page={page}
GET    /api/users/:id
POST   /api/login
POST   /api/register
PUT    /api/users/:id
```

หมายเหตุ: Reqres เป็น demo API สำหรับทดสอบเท่านั้น ข้อมูลที่ Register หรือ Edit จะไม่ได้ถูกบันทึกจริงแบบ production database

## Test Account

สามารถใช้ข้อมูลตัวอย่างนี้สำหรับทดสอบ Login / Register:

```text
email: eve.holt@reqres.in
password: pistol
```

## Environment Variables

สร้างไฟล์ `.env.local` ที่ root ของโปรเจ็กต์ โดยสามารถอ้างอิงจากไฟล์ `.env.example`

```env
NEXT_PUBLIC_API_BASE_URL=https://reqres.in/api
NEXT_PUBLIC_REQRES_API_KEY=your_reqres_api_key
```

ตัวอย่างไฟล์ `.env.example`:

```env
NEXT_PUBLIC_API_BASE_URL=https://reqres.in/api
NEXT_PUBLIC_REQRES_API_KEY=reqres_68562745156b4d2ba25a488cf8c2fa79
```

## Getting Started

ติดตั้ง dependencies:

```bash
npm install
```

รัน development server:

```bash
npm run dev
```

เปิดใช้งานผ่าน browser:

```text
http://localhost:3000
```

กรณี port 3000 ถูกใช้งานอยู่ สามารถเปลี่ยน port ได้ เช่น:

```bash
npm run dev -- -p 3001
```

## Available Routes

```text
/                หน้าแรก
/login           หน้าเข้าสู่ระบบ
/register        หน้าสมัครสมาชิก
/users           หน้าแสดงรายการผู้ใช้งาน
/users/edit/[id] หน้าแก้ไขข้อมูลผู้ใช้งาน
```

## Validation

โปรเจ็กต์มี client-side validation สำหรับฟอร์มหลัก ได้แก่:

* Login: ตรวจสอบ email และ password
* Register: ตรวจสอบ email และ password
* Edit User: ตรวจสอบ first name, last name และ job

## Project Structure

```text
src/
├── app/
│   ├── login/
│   ├── register/
│   ├── users/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
├── lib/
└── types/
```

## Scripts

รัน development server:

```bash
npm run dev
```

ตรวจสอบ lint:

```bash
npm run lint
```

build โปรเจ็กต์:

```bash
npm run build
```

## Before Submission

ก่อนส่งงานควรตรวจสอบด้วยคำสั่ง:

```bash
npm run lint
npm run build
```

หากทั้งสองคำสั่งผ่านเรียบร้อย แสดงว่าโปรเจ็กต์พร้อมสำหรับการตรวจสอบ
