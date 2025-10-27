import App from '../App';
import LoginPage from '../pages/LoginPage';
import {
    AdminLayout,
    HomePage,
    FacultiesPage,
    ClassesPage,
    UsersPage,
    DepartmentsPage,
    MajorsPage,
    CoursesPage,
    StudentsPage,
    TeachersPage,
} from '../pages/admin';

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
                element: <HomePage />,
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
];
