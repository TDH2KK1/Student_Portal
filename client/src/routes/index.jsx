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
    StudentsPage,
    TeachersPage,
} from '../pages/admin';
import { UserLayout, HomePage as UserHomePage, ProfilePage, RegisterCoursesPage, GradesPage } from '../pages/user';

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
                path: 'grades',
                element: <GradesPage />,
            },
        ],
    },
];
