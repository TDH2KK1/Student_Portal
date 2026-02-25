import App from '../App';
import LoginPage from '../pages/LoginPage';
import PublicHomePage from '../pages/public/HomePage';
import ContactPage from '../pages/public/ContactPage';
import {
    AdminLayout,
    HomePage as AdminHomePage,
    FacultiesPage,
    ClassesPage as AdminClassesPage,
    UsersPage,
    DepartmentsPage,
    MajorsPage,
    CoursesPage,
    OpenCoursesPage,
    SchedulePage as AdminSchedulePage,
    StudentsPage as AdminStudentsPage,
    TeachersPage,
    StaffPage,
} from '../pages/admin';

import {
    StaffLayout,
    ClassesPage as StaffClassesPage,
    SchedulePage as StaffSchedulePage,
    StudentsPage as StaffStudentsPage,
    StaffProfilePage,
} from '../pages/staff';

import {
    UserLayout,
    HomePage as UserHomePage,
    ProfilePage,
    RegisterCoursesPage,
    GradesPage,
    SchedulePage as UserSchedulePage,
} from '../pages/user';

import {
    TeacherLayout,
    HomePage as TeacherHomePage,
    ProfilePage as TeacherProfilePage,
    MyCoursesPage,
    SchedulePage as TeacherSchedulePage,
    StudentsPage as TeacherStudentsPage,
    GradesPage as TeacherGradesPage,
    AssignmentsPage,
    AttendancePage,
} from '../pages/teacher';

export const routes = [
    {
        path: '/',
        element: <App />,
        children: [
            {
                index: true,
                element: <PublicHomePage />,
            },
            {
                path: 'contact',
                element: <ContactPage />,
            },
        ],
    },
    {
        path: '/login',
        element: <LoginPage />,
    },
    {
        path: '/admin',
        element: <AdminLayout />,
        children: [
            {
                index: true,
                element: <AdminHomePage />,
            },
            {
                path: 'faculties',
                element: <DepartmentsPage />,
            },
            {
                path: 'majors',
                element: <MajorsPage />,
            },
            {
                path: 'courses',
                element: <CoursesPage />,
            },
            {
                path: 'open-courses',
                element: <OpenCoursesPage />,
            },
            {
                path: 'schedules',
                element: <AdminSchedulePage />,
            },
            {
                path: 'classes',
                element: <AdminClassesPage />,
            },
            {
                path: 'students',
                element: <AdminStudentsPage />,
            },
            {
                path: 'teachers',
                element: <TeachersPage />,
            },
            {
                path: 'users',
                element: <UsersPage />,
            },
            {
                path: 'staff',
                element: <StaffPage />,
            },
        ],
    },
    {
        path: '/staff',
        element: <StaffLayout />,
        children: [
            {
                index: true,
                element: <StaffSchedulePage />,
            },
            {
                path: 'schedules',
                element: <StaffSchedulePage />,
            },
            {
                path: 'classes',
                element: <StaffClassesPage />,
            },
            {
                path: 'students',
                element: <StaffStudentsPage />,
            },
            {
                path: 'profile',
                element: <StaffProfilePage />,
            },
        ],
    },
    {
        path: '/user',
        element: <UserLayout />,
        children: [
            {
                index: true,
                element: <UserHomePage />,
            },
            {
                path: 'profile',
                element: <ProfilePage />,
            },
            {
                path: 'register-courses',
                element: <RegisterCoursesPage />,
            },
            {
                path: 'schedule',
                element: <UserSchedulePage />,
            },
            {
                path: 'grades',
                element: <GradesPage />,
            },
        ],
    },
    {
        path: '/teacher',
        element: <TeacherLayout />,
        children: [
            {
                index: true,
                element: <MyCoursesPage />,
            },
            {
                path: 'my-courses',
                element: <MyCoursesPage />,
            },
            {
                path: 'schedule',
                element: <TeacherSchedulePage />,
            },
            {
                path: 'students',
                element: <TeacherStudentsPage />,
            },
            {
                path: 'grades',
                element: <TeacherGradesPage />,
            },
            {
                path: 'assignments',
                element: <AssignmentsPage />,
            },
            {
                path: 'attendance',
                element: <AttendancePage />,
            },
            {
                path: 'profile',
                element: <TeacherProfilePage />,
            },
        ],
    },
];
