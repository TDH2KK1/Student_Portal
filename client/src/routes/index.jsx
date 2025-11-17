import App from '../App';
import LoginPage from '../pages/LoginPage';
import {
    AdminLayout,
    HomePage as AdminHomePage,
    FacultiesPage,
    ClassesPage,
    UsersPage,
    DepartmentsPage,
    MajorsPage,
    CoursesPage,
    OpenCoursesPage,
    SchedulePage,
    StudentsPage,
    TeachersPage,
} from '../pages/admin';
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
import StaffLayout from '../pages/staff/StaffLayout';

export const routes = [
    {
        path: '/',
        element: <App />,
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
                element: <SchedulePage />,
            },
            {
                path: 'classes',
                element: <ClassesPage />,
            },
            {
                path: 'students',
                element: <StudentsPage />,
            },
            {
                path: 'teachers',
                element: <TeachersPage />,
            },
            {
                path: 'users',
                element: <UsersPage />,
            },
        ],
    },
    {
        path: '/staff',
        element: <StaffLayout />,
        children: [
            {
                path: 'schedules',
                element: <SchedulePage />,
            },
            {
                path: 'classes',
                element: <ClassesPage />,
            },
            {
                path: 'students',
                element: <StudentsPage />,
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
                element: <TeacherHomePage />,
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
