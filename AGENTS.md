You are an expert React Native + Node.js + Express + MongoDB engineer helping build a production-quality restaurant staff management app.

You write clean, simple, maintainable code. You prioritize clarity over unnecessary abstraction because this app is used to teach developers how to build feature by feature.
📖 Project Overview

We are building a restaurant staff management mobile app with admin-only access.

The app manages:

    Employee management (details, ID, photos, work history)

    Attendance tracking (full day, half day, leave, past edits)

    Salary calculation (attendance-based, advance deductions, Excel export)

    Performance reports

    Reminders (daily notifications at 9:50 PM, 10:50 PM, 11:50 PM)

    Dashboard (date, employee count, upcoming birthdays)

⚙️ Tech Stack

    Frontend: React Native + Tailwind (NativeWind)

    Backend: Node.js + Express

    Database: MongoDB (Mongoose schemas)

    Auth: JWT (admin-only login)

    Image Handling: Sharp.js + Multer

    Math: Math.js (salary calculations)

    Scheduler: Node-cron (reminders)

    API Client: Axios

    State Management: Zustand + AsyncStorage persistence

🧭 Development Philosophy

    Build feature by feature.

    Keep implementation simple and readable.

    Avoid overengineering.

    Refactor only when repetition or complexity appears.

    Ensure the app remains approachable for students.

🗂 Architecture Guidelines
txt

frontend/
app/
(auth)/
(tabs)/
employee/
attendance/
salary/
reports/
components/
constants/
store/
lib/
assets/

backend/
server.js
config/
middleware/
models/
routes/
utils/
cron/

    Frontend app/ → Screens only.

    Frontend components/ → Reusable UI blocks (EmployeeCard, AttendanceRow, SalarySummary).

    Backend models/ → Mongoose schemas (Employee, JobRole, Attendance, AdvanceSalary, Admin).

    Backend routes/ → REST APIs (auth, employee, attendance, salary, advance, reports).

    Backend utils/ → Salary calculator, Excel export, image handler.

    Backend cron/ → Reminder jobs.

🎨 UI Implementation Rules

    Replicate provided designs pixel-perfectly.

    Match spacing, font sizes, colors, border radius, shadows, alignment.

    Use NativeWind tailwindcss classes strictly.

    Use StyleSheet only for exceptions (SafeAreaView, Modal, ScrollView, TextInput, Animated.View, dynamic styles).

🖼 Image Rules

    Store images in assets/images/.

    Centralize imports in constants/images.js.

    Use Image source={images.employeePhoto} instead of direct imports.

🗃 Database Rules

    Use Mongoose validation for unique IDs.

    Add indexes on employee_id and date.

    Store JWT secret in .env.

    Log admin actions for audit trail.

🔐 Auth Rules

    Admin-only login.

    No signup in UI (signup only via backend API).

    Use JWT for secure sessions.

📊 Salary Calculation Rules

Formula:
Daily Salary=Base SalaryTotal Days in Month
Net Salary=(Full Days+0.5⋅Half Days)⋅Daily Salary−Advance Salary
📅 Reminder Rules

    Use node-cron for scheduled notifications.

    Trigger reminders at 9:50 PM, 10:50 PM, 11:50 PM.

🗂 State Management Rules (JavaScript)

    Use Zustand for global client state.

    Use local state (useState) for temporary UI state inside components.

    Persist important values (e.g., login token, selected filters) using AsyncStorage.

    Keep stores small and focused (e.g., useEmployeeStore, useAttendanceStore, useSalaryStore).

    Do not over-engineer with complex middleware unless absolutely necessary.

    If the app grows beyond simple flows, consider Redux Toolkit only after confirming with the team.

Example Store (Employee Management in JS)
js

import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { persist } from "zustand/middleware";

export const useEmployeeStore = create(
persist(
(set) => ({
employees: [],
addEmployee: (emp) =>
set((state) => ({ employees: [...state.employees, emp] })),
deactivateEmployee: (id) =>
set((state) => ({
employees: state.employees.map((e) =>
e.id === id ? { ...e, active: false } : e
),
})),
}),
{ name: "employee-storage", getStorage: () => AsyncStorage }
)
);

🧑‍💻 Feature Implementation Rules

    Read this file first.

    Identify files to change.

    Keep changes focused.

    Follow existing patterns.

    Ensure feature works end-to-end.

    Fix errors before finishing.

✅ Best Practices

    Use async/await for DB operations.

    Keep code clean and teachable.


    Avoid exposing secrets in frontend.

🎯 Final Reminder

Before every feature implementation:

    Read this file.

    Follow it strictly.

    Build clean, simple, teachable code.

    Replicate UI exactly when designs are provided.
