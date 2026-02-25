import { apiClient } from './axiosClient';

const apiTeacher = '/api/teacher';

// Get courses of current teacher
export const requestGetCourseOfTeacher = async () => {
    const res = await apiClient.get(`${apiTeacher}/courses`);
    return res.data;
};

// Get schedule of current teacher
export const requestGetScheduleOfTeacher = async () => {
    const res = await apiClient.get(`${apiTeacher}/schedules`);
    return res.data;
};

// Get students in teacher's courses
export const requestGetStudentsOfTeacher = async (courseId) => {
    const res = await apiClient.get(`${apiTeacher}/courses/${courseId}/students`);
    return res.data;
};

// Get all students of teacher (all courses)
export const requestGetAllStudentsOfTeacher = async () => {
    const res = await apiClient.get(`${apiTeacher}/students`);
    return res.data;
};

// Get grades by course
export const requestGetGradesByCourse = async (openCourseId) => {
    const res = await apiClient.get(`${apiTeacher}/courses/${openCourseId}/grades`);
    return res.data;
};

// Update student grade
export const requestUpdateStudentGrade = async (studentCourseId, gradeData) => {
    const res = await apiClient.put(`${apiTeacher}/grades/${studentCourseId}`, gradeData);
    return res.data;
};

// Bulk update grades
export const requestBulkUpdateGrades = async (courseId, gradesData) => {
    const res = await apiClient.put(`${apiTeacher}/courses/${courseId}/grades`, { students: gradesData });
    return res.data;
};

// Export grades to Excel
export const requestExportGrades = async (courseId) => {
    const res = await apiClient.get(`${apiTeacher}/courses/${courseId}/grades/export`, {
        responseType: 'blob',
    });
    return res.data;
};

// Import grades from Excel
export const requestImportGrades = async (courseId, file) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await apiClient.post(`${apiTeacher}/courses/${courseId}/grades/import`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
};

// Get assignments
export const requestGetAssignments = async (courseId) => {
    const res = await apiClient.get(`${apiTeacher}/courses/${courseId}/assignments`);
};

// Create assignment
export const requestCreateAssignment = async (courseId, assignmentData) => {
    const res = await apiClient.post(`${apiTeacher}/courses/${courseId}/assignments`, assignmentData);
};

// Update assignment
export const requestUpdateAssignment = async (assignmentId, assignmentData) => {
    const res = await apiClient.put(`${apiTeacher}/assignments/${assignmentId}`, assignmentData);
};

// Delete assignment
export const requestDeleteAssignment = async (assignmentId) => {
    const res = await apiClient.delete(`/teacher/assignments/${assignmentId}`);
};

// Get attendance records
export const requestGetAttendance = async (courseId) => {
    const res = await apiClient.get(`/api/attendance/courses/${courseId}`);
    return res.data;
};

// Mark attendance
export const requestMarkAttendance = async (courseId, attendanceData) => {
    const res = await apiClient.post(`/api/attendance/courses/${courseId}`, attendanceData);
    return res.data;
};

// Update attendance
export const requestUpdateAttendance = async (attendanceId, attendanceData) => {
    const res = await apiClient.put(`/teacher/attendance/${attendanceId}`, attendanceData);
};

// Get teacher profile
export const requestGetTeacherProfile = async () => {
    const res = await apiClient.get('/teacher/profile');
};

// Update teacher profile
export const requestUpdateTeacherProfile = async (profileData) => {
    const res = await apiClient.put('/teacher/profile', profileData);
};
