CREATE DATABASE  IF NOT EXISTS `study1` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `study1`;
-- MySQL dump 10.13  Distrib 9.5.0, for Win64 (x86_64)
--
-- Host: localhost    Database: study1
-- ------------------------------------------------------
-- Server version	9.5.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
SET @MYSQLDUMP_TEMP_LOG_BIN = @@SESSION.SQL_LOG_BIN;
SET @@SESSION.SQL_LOG_BIN= 0;

--
-- GTID state at the beginning of the backup 
--



--
-- Table structure for table `apikeys`
--

DROP TABLE IF EXISTS `apikeys`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `apikeys` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `userId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `publicKey` text NOT NULL,
  `privateKey` text NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `userId` (`userId`),
  CONSTRAINT `apikeys_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `apikeys`
--

LOCK TABLES `apikeys` WRITE;
/*!40000 ALTER TABLE `apikeys` DISABLE KEYS */;
INSERT INTO `apikeys` VALUES ('fc0bc459-7f33-4673-a5df-824179879540','57f433dc-fa10-4283-bc59-d42dff1b08e6','-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAwR8rIOGCYzKrAKa0LMur\neJNBaDiFdYQYWkgjm10h+Ku/yhmf+5runsDhU5ooHQKZiawkm1ezOJtAP7DvOHV2\n2/lRwwBz6WL6kQECIH9IMYQZ3FyyqB30OQc60P+MvEEy31WVMzfQVJ59gmGxaDK4\ndfqelbTfjzGStMASn2xcjI7+BGUC6ln1q48nIJmcGvlQ7bQV4ARPKfC6etJtsjV7\nbbHvDeP1MBBlIeDr0igvZUOhmgn65GJ3SBAeE2u0LRA+Z3zqHlZfzKcROtNVKgpJ\n5ck7zbOG52aPt3WWQI4iOf2Zd/HALuL88zuQuNk4PdTZ20NoefyU9++za4LWycne\n4QIDAQAB\n-----END PUBLIC KEY-----\n','-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDBHysg4YJjMqsA\nprQsy6t4k0FoOIV1hBhaSCObXSH4q7/KGZ/7mu6ewOFTmigdApmJrCSbV7M4m0A/\nsO84dXbb+VHDAHPpYvqRAQIgf0gxhBncXLKoHfQ5BzrQ/4y8QTLfVZUzN9BUnn2C\nYbFoMrh1+p6VtN+PMZK0wBKfbFyMjv4EZQLqWfWrjycgmZwa+VDttBXgBE8p8Lp6\n0m2yNXttse8N4/UwEGUh4OvSKC9lQ6GaCfrkYndIEB4Ta7QtED5nfOoeVl/MpxE6\n01UqCknlyTvNs4bnZo+3dZZAjiI5/Zl38cAu4vzzO5C42Tg91NnbQ2h5/JT377Nr\ngtbJyd7hAgMBAAECggEACwY5ouJiBuylCLVQ0r/RADc+bsckjeKmYJJT/1ylLE9i\n9D6wkcnfNk53bnDTOmNkGruqHqNhK+mSP4XdBMGRMUR9xN55P3OdhHqPbFsnvAqO\nTrSMpFPgFa39JGIk3rhFbFdeht0i9jmn8NydJoAYD0VpGSMJTLYn6aE5+Zd+Ka3Z\n3BEwEd6ybj4fdUg+U2GAk8/PMNp4Eey6Go3J6ilW92tILB4jADp7mc/9K78s1HE/\niVVRVdEcy31Nhy5FobqTj2nedeDIp+gipkUvXcPgvp1mkLu2xmrj9FEYJbhb14jc\nH14H8UCAoTPUTixW74X9pilNRGO5rBICtQpbqj/WKwKBgQDxoMNR+oGBkSm0ENG/\npTOoSPIvjUxZCbQhv7tE3EyGdDziXorhVT2fhSTXN7hzCWfeE3kV+FuFMy/qy4hV\n4lTx9IbrpTj9+1tYyUKFUElW+pGMHKqeEk8MYYYTr2kYiuK/vIK9HagT1FjF5b8m\nyjaJ113h+SzGsSRTAes7pzddnwKBgQDMm87AwE3a64rXyz9xX5Q74PtPfE/RyV66\nj4Jgb8aBk3LRw5fFrHzFEULclyDVTdwPzkP7L6BDEgGr90J2L0FIjKM6TsluIgg5\nVXzDvgYSX5Gzw+bay7HK2fa7S4HspMgCAlwpZtk5/++/Vwg/JeOvxQPGgRvZAsmX\nA6/w2zxzfwKBgQCJgpVF5UuooiVaravA5lKUthbmSwKlNWmHP2djFACVEDfKGEXv\nYSR10T8bIEHfbf3nm6twfmwPTQc7F2PahLkVDbVvDBN4L4FX8QnjdsKWNnl4hKPw\n27iS8jlsoIouBnRu6+h3mhYaWuG+ljaH69LH9YIfZUA/P3bNqqzlwQ84PwKBgAVG\nt0wtKVTN4iSybw5jYpUwtgpUsFI+mRzCeqA2Aa5xuPJD0vQcAJOsYEcD9qrJeTVH\nImWl0sIoArcGh0Y47bwLNGJaicM3SXMBC1iY29s5b65tDNTzj8AlYsFtrwoFLcsv\neGTw7AUc3nfWrLXEKlzr/a7uwWMVOVGVnMHfRW3NAoGBAK7ajjv+nh6JTskdex3x\nXsgOLV3SRKACOw396UKoV2HbNsoZWoZncybjMOzfKd9AvpS/o+Raq4H2dOdZzzT8\nQ2IvJWVHQuNc6jhUwBfKfjY+asP2a6BNRHOEndCwebITd75G92Uf+5LVv96ihCAm\nKENgjcTz8pt8BNTNm0em1jbL\n-----END PRIVATE KEY-----\n','2025-12-27 02:44:45','2025-12-27 02:44:45');
/*!40000 ALTER TABLE `apikeys` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `attendance`
--

DROP TABLE IF EXISTS `attendance`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `attendance` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `studentOpenCourseId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL COMMENT 'Liên kết đến studentOpenCourses',
  `sessionNumber` int NOT NULL COMMENT 'Buổi học thứ mấy',
  `isPresent` tinyint(1) NOT NULL DEFAULT '1' COMMENT 'Có mặt (true) hoặc Vắng (false)',
  `absentDays` int NOT NULL DEFAULT '0' COMMENT 'Số ngày vắng tích lũy tại thời điểm điểm danh',
  `attendanceDate` date NOT NULL COMMENT 'Ngày điểm danh',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_student_session` (`studentOpenCourseId`,`sessionNumber`),
  CONSTRAINT `attendance_ibfk_1` FOREIGN KEY (`studentOpenCourseId`) REFERENCES `studentopencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `attendance_ibfk_10` FOREIGN KEY (`studentOpenCourseId`) REFERENCES `studentopencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `attendance_ibfk_2` FOREIGN KEY (`studentOpenCourseId`) REFERENCES `studentopencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `attendance_ibfk_3` FOREIGN KEY (`studentOpenCourseId`) REFERENCES `studentopencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `attendance_ibfk_4` FOREIGN KEY (`studentOpenCourseId`) REFERENCES `studentopencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `attendance_ibfk_5` FOREIGN KEY (`studentOpenCourseId`) REFERENCES `studentopencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `attendance_ibfk_6` FOREIGN KEY (`studentOpenCourseId`) REFERENCES `studentopencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `attendance_ibfk_7` FOREIGN KEY (`studentOpenCourseId`) REFERENCES `studentopencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `attendance_ibfk_8` FOREIGN KEY (`studentOpenCourseId`) REFERENCES `studentopencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `attendance_ibfk_9` FOREIGN KEY (`studentOpenCourseId`) REFERENCES `studentopencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `attendance`
--

LOCK TABLES `attendance` WRITE;
/*!40000 ALTER TABLE `attendance` DISABLE KEYS */;
/*!40000 ALTER TABLE `attendance` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `classes`
--

DROP TABLE IF EXISTS `classes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `classes` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `classCode` varchar(255) NOT NULL,
  `className` varchar(255) NOT NULL,
  `facultyId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `teacherId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `facultyId` (`facultyId`),
  KEY `teacherId` (`teacherId`),
  CONSTRAINT `classes_ibfk_69` FOREIGN KEY (`facultyId`) REFERENCES `departments` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classes_ibfk_70` FOREIGN KEY (`teacherId`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `classes`
--

LOCK TABLES `classes` WRITE;
/*!40000 ALTER TABLE `classes` DISABLE KEYS */;
INSERT INTO `classes` VALUES ('d1419556-fa5b-4b49-91b6-08d9683bc617','a1','a1','8302b451-ce63-4a68-8d1f-eb2941cad47f','4ab021c4-43c5-42ca-9bd3-6bf14b90ec3c','2025-12-19 18:49:46','2025-12-19 18:49:46');
/*!40000 ALTER TABLE `classes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `classschedules`
--

DROP TABLE IF EXISTS `classschedules`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `classschedules` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `openCourseId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `teacherId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `room` varchar(255) NOT NULL,
  `dayOfWeek` enum('Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7','Chủ nhật') NOT NULL,
  `startTime` time NOT NULL,
  `endTime` time NOT NULL,
  `startDate` date NOT NULL,
  `endDate` date NOT NULL,
  `status` enum('active','inactive','cancelled') DEFAULT 'active',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `openCourseId` (`openCourseId`),
  KEY `teacherId` (`teacherId`),
  CONSTRAINT `classschedules_ibfk_1` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_101` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_103` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_105` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_107` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_109` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_11` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_111` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_113` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_115` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_117` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_118` FOREIGN KEY (`teacherId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_13` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_15` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_17` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_19` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_21` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_23` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_25` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_27` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_29` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_3` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_31` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_33` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_35` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_37` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_39` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_41` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_43` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_45` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_47` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_49` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_5` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_51` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_53` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_55` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_57` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_59` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_61` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_63` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_65` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_67` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_69` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_7` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_71` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_73` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_75` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_77` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_79` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_81` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_83` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_85` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_87` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_89` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_9` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_91` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_93` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_95` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_97` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `classschedules_ibfk_99` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `classschedules`
--

LOCK TABLES `classschedules` WRITE;
/*!40000 ALTER TABLE `classschedules` DISABLE KEYS */;
/*!40000 ALTER TABLE `classschedules` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `courses`
--

DROP TABLE IF EXISTS `courses`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `courses` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `courseCode` varchar(255) NOT NULL,
  `courseName` varchar(255) NOT NULL,
  `description` text,
  `departmentId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `majorId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `credit` int NOT NULL,
  `semester` int NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `departmentId` (`departmentId`),
  KEY `majorId` (`majorId`),
  CONSTRAINT `courses_ibfk_135` FOREIGN KEY (`departmentId`) REFERENCES `departments` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `courses_ibfk_136` FOREIGN KEY (`majorId`) REFERENCES `majors` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `courses`
--

LOCK TABLES `courses` WRITE;
/*!40000 ALTER TABLE `courses` DISABLE KEYS */;
INSERT INTO `courses` VALUES ('7b17c759-0184-4598-b2eb-e17d66210c5c','a','a',NULL,'8302b451-ce63-4a68-8d1f-eb2941cad47f','4f2980df-54e0-4830-96d9-06f9d0f21601',3,2,'2025-12-19 18:19:08','2025-12-19 18:19:08');
/*!40000 ALTER TABLE `courses` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `departments`
--

DROP TABLE IF EXISTS `departments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `departments` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `departmentCode` varchar(255) NOT NULL,
  `departmentName` varchar(255) NOT NULL,
  `description` text,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `departments`
--

LOCK TABLES `departments` WRITE;
/*!40000 ALTER TABLE `departments` DISABLE KEYS */;
INSERT INTO `departments` VALUES ('8302b451-ce63-4a68-8d1f-eb2941cad47f','CNTT','CNTT',NULL,'2025-12-19 09:24:15','2025-12-19 09:24:15');
/*!40000 ALTER TABLE `departments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `majors`
--

DROP TABLE IF EXISTS `majors`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `majors` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `majorCode` varchar(255) NOT NULL,
  `majorName` varchar(255) NOT NULL,
  `description` text,
  `departmentId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `departmentId` (`departmentId`),
  CONSTRAINT `majors_ibfk_1` FOREIGN KEY (`departmentId`) REFERENCES `departments` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `majors`
--

LOCK TABLES `majors` WRITE;
/*!40000 ALTER TABLE `majors` DISABLE KEYS */;
INSERT INTO `majors` VALUES ('4f2980df-54e0-4830-96d9-06f9d0f21601','a','a',NULL,'8302b451-ce63-4a68-8d1f-eb2941cad47f','2025-12-19 18:15:17','2025-12-19 18:15:17');
/*!40000 ALTER TABLE `majors` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `opencourses`
--

DROP TABLE IF EXISTS `opencourses`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `opencourses` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `courseId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `departmentId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `majorId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `teacherId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `semester` int NOT NULL,
  `maxStudents` int NOT NULL,
  `startDate` datetime NOT NULL,
  `endDate` datetime NOT NULL,
  `status` enum('active','inactive') NOT NULL DEFAULT 'active',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `courseId` (`courseId`),
  KEY `departmentId` (`departmentId`),
  KEY `majorId` (`majorId`),
  KEY `teacherId` (`teacherId`),
  CONSTRAINT `opencourses_ibfk_247` FOREIGN KEY (`courseId`) REFERENCES `courses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `opencourses_ibfk_248` FOREIGN KEY (`departmentId`) REFERENCES `departments` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `opencourses_ibfk_249` FOREIGN KEY (`majorId`) REFERENCES `majors` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `opencourses_ibfk_250` FOREIGN KEY (`teacherId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `opencourses`
--

LOCK TABLES `opencourses` WRITE;
/*!40000 ALTER TABLE `opencourses` DISABLE KEYS */;
INSERT INTO `opencourses` VALUES ('4828b927-202b-4fbb-a77a-e0b06c730f72','7b17c759-0184-4598-b2eb-e17d66210c5c','8302b451-ce63-4a68-8d1f-eb2941cad47f','4f2980df-54e0-4830-96d9-06f9d0f21601','4ab021c4-43c5-42ca-9bd3-6bf14b90ec3c',1,45,'2025-12-01 00:00:00','2025-12-31 00:00:00','active','2025-12-19 18:29:07','2025-12-19 18:29:07');
/*!40000 ALTER TABLE `opencourses` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `roles` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `name` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roles`
--

LOCK TABLES `roles` WRITE;
/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` VALUES ('1ff199d5-7f30-47ac-9bfd-7cb5d853b39f','staff','2025-12-01 04:23:09','2025-12-01 04:23:09'),('7b514881-ce75-4840-afa8-aa507106472d','student','2025-12-01 04:22:57','2025-12-01 04:22:57'),('83ec0719-ee63-4dfe-b304-16cd2fe2c0e4','teacher','2025-12-01 04:23:03','2025-12-01 04:23:03'),('c3ef0ab2-25f6-4217-9d90-bb1e53f0ff50','admin','2025-12-01 04:22:34','2025-12-01 04:22:34');
/*!40000 ALTER TABLE `roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `schedule`
--

DROP TABLE IF EXISTS `schedule`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `schedule` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `openCourseId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `teacherId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `room` varchar(255) NOT NULL,
  `dayOfWeek` enum('Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7','Chủ nhật') NOT NULL,
  `startTime` time NOT NULL,
  `endTime` time NOT NULL,
  `startDate` date NOT NULL,
  `endDate` date NOT NULL,
  `status` enum('active','inactive','cancelled') NOT NULL DEFAULT 'active',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `openCourseId` (`openCourseId`),
  KEY `teacherId` (`teacherId`),
  CONSTRAINT `schedule_ibfk_1` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_101` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_103` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_105` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_107` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_109` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_11` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_111` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_113` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_115` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_117` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_118` FOREIGN KEY (`teacherId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_13` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_15` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_17` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_19` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_21` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_23` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_25` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_27` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_29` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_3` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_31` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_33` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_35` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_37` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_39` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_41` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_43` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_45` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_47` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_49` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_5` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_51` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_53` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_55` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_57` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_59` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_61` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_63` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_65` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_67` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_69` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_7` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_71` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_73` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_75` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_77` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_79` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_81` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_83` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_85` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_87` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_89` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_9` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_91` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_93` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_95` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_97` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `schedule_ibfk_99` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `schedule`
--

LOCK TABLES `schedule` WRITE;
/*!40000 ALTER TABLE `schedule` DISABLE KEYS */;
INSERT INTO `schedule` VALUES ('8116dae3-da74-4954-9318-acdb6a1c2103','4828b927-202b-4fbb-a77a-e0b06c730f72','4ab021c4-43c5-42ca-9bd3-6bf14b90ec3c','C.302','Thứ 2','07:00:00','12:05:00','2025-12-01','2026-01-31','active','2025-12-19 18:36:24','2025-12-19 18:36:24');
/*!40000 ALTER TABLE `schedule` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `studentopencourses`
--

DROP TABLE IF EXISTS `studentopencourses`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `studentopencourses` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `studentId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `openCourseId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `status` enum('active','registered') NOT NULL DEFAULT 'registered',
  `attendanceScore` float DEFAULT NULL COMMENT 'Điểm chuyên cần (10%)',
  `midtermScore` float DEFAULT NULL COMMENT 'Điểm giữa kỳ (30%)',
  `finalScore` float DEFAULT NULL COMMENT 'Điểm cuối kỳ (60%)',
  `totalScore` float DEFAULT NULL COMMENT 'Điểm tổng kết (tự động tính)',
  `score` float DEFAULT NULL COMMENT 'Điểm tổng kết (deprecated - dùng totalScore)',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `studentId` (`studentId`),
  KEY `openCourseId` (`openCourseId`),
  CONSTRAINT `studentopencourses_ibfk_10` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_100` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_102` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_104` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_106` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_108` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_110` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_112` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_114` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_116` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_118` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_119` FOREIGN KEY (`studentId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_12` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_120` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_14` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_16` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_18` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_2` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_20` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_22` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_24` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_26` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_28` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_30` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_32` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_34` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_36` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_38` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_4` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_40` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_42` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_44` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_46` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_48` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_50` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_52` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_54` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_56` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_58` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_6` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_60` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_62` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_64` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_66` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_68` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_70` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_72` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_74` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_76` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_78` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_8` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_80` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_82` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_84` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_86` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_88` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_90` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_92` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_94` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_96` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `studentopencourses_ibfk_98` FOREIGN KEY (`openCourseId`) REFERENCES `opencourses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `studentopencourses`
--

LOCK TABLES `studentopencourses` WRITE;
/*!40000 ALTER TABLE `studentopencourses` DISABLE KEYS */;
INSERT INTO `studentopencourses` VALUES ('89114c5a-c6df-49a8-b2ba-b754ec1af94b','ae185ae0-31dc-4e3c-8a24-07eff6ef0f7d','4828b927-202b-4fbb-a77a-e0b06c730f72','registered',NULL,NULL,NULL,NULL,NULL,'2025-12-19 19:27:45','2025-12-19 19:27:45');
/*!40000 ALTER TABLE `studentopencourses` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `fullName` varchar(255) NOT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `birthDay` datetime DEFAULT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) DEFAULT NULL,
  `startDate` datetime DEFAULT NULL,
  `endDate` datetime DEFAULT NULL,
  `departmentId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL,
  `majorId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL,
  `classId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL,
  `studentCode` varchar(255) DEFAULT NULL,
  `roleId` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `departmentId` (`departmentId`),
  KEY `majorId` (`majorId`),
  KEY `classId` (`classId`),
  KEY `roleId` (`roleId`),
  CONSTRAINT `users_ibfk_278` FOREIGN KEY (`departmentId`) REFERENCES `departments` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `users_ibfk_279` FOREIGN KEY (`majorId`) REFERENCES `majors` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `users_ibfk_280` FOREIGN KEY (`classId`) REFERENCES `classes` (`id`) ON DELETE SET NULL,
  CONSTRAINT `users_ibfk_281` FOREIGN KEY (`roleId`) REFERENCES `roles` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES ('4ab021c4-43c5-42ca-9bd3-6bf14b90ec3c','Trần Đình Hiền','0328068046','152A Nguyễn Thị Tần, Phường 2, Quận 8','2001-02-11 00:00:00','dinhhientran988@gmail.com','$2b$10$1AAD0PFS.nQFodrRxoRUkuXIntoLaNgJksXnRvYmh78w5xzxq6XzW',NULL,NULL,'8302b451-ce63-4a68-8d1f-eb2941cad47f','4f2980df-54e0-4830-96d9-06f9d0f21601',NULL,NULL,'83ec0719-ee63-4dfe-b304-16cd2fe2c0e4','2025-12-01 04:25:08','2025-12-19 19:06:45'),('57f433dc-fa10-4283-bc59-d42dff1b08e6','Tran Dinh Hien',NULL,NULL,NULL,'dinhhientran9998@gmail.com','$2b$10$yzLG1AMRPWplkH0Rhjuhre16E2NrB4NDTRjCecOdc/oFv6vFCBGVe',NULL,NULL,NULL,NULL,NULL,NULL,'c3ef0ab2-25f6-4217-9d90-bb1e53f0ff50','2025-12-01 04:22:49','2025-12-01 04:22:49'),('ad63e8f5-f8dc-49fa-b9e4-9cc2503ce5e5','Trần Đình Hiền','0328068046','152A Nguyễn Thị Tần, Phường 2, Quận 8','2001-02-11 00:00:00','dinhhientran998@gmail.com','$2b$10$RWAWeqkEPyYZcKrPM88NMOXFBdNDd5QXENzZwPLMyh/8YH8Z05Qse',NULL,NULL,NULL,NULL,NULL,NULL,'1ff199d5-7f30-47ac-9bfd-7cb5d853b39f','2025-12-19 19:12:40','2025-12-19 19:12:40'),('ae185ae0-31dc-4e3c-8a24-07eff6ef0f7d','Trần Đình Hiền','0328068046','152A Nguyễn Thị Tần, Phường 2, Quận 8','2025-12-11 00:00:00','dinhhientran789@gmail.com','$2b$10$QaZopO8wKhH7XNZ3Di6csemRlL3gCWa9qVOdsnh7U7s2oD1kVzq5e','2025-12-01 00:00:00','2025-12-20 00:00:00','8302b451-ce63-4a68-8d1f-eb2941cad47f','4f2980df-54e0-4830-96d9-06f9d0f21601','d1419556-fa5b-4b49-91b6-08d9683bc617',NULL,'7b514881-ce75-4840-afa8-aa507106472d','2025-12-12 16:03:08','2025-12-19 18:57:38');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
SET @@SESSION.SQL_LOG_BIN = @MYSQLDUMP_TEMP_LOG_BIN;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-12-27  9:58:16
SET FOREIGN_KEY_CHECKS=0;

SET @create_otps_sql := (
    SELECT CASE WHEN COUNT(*) = 0 THEN
        'CREATE TABLE `otps` (
            `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
            `email` varchar(255) NOT NULL,
            `otp` varchar(255) NOT NULL,
            `type` enum(\'verifyaccount\',\'forgotpassword\') NOT NULL,
            `createdAt` datetime NOT NULL,
            `updatedAt` datetime NOT NULL,
            PRIMARY KEY (`id`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci'
    ELSE 'SELECT 1' END
    FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME = 'otps'
);
PREPARE stmt FROM @create_otps_sql; EXECUTE stmt; DEALLOCATE PREPARE stmt;
ALTER TABLE classes DROP FOREIGN KEY classes_ibfk_69;
ALTER TABLE classes ADD CONSTRAINT classes_ibfk_69 FOREIGN KEY (facultyId) REFERENCES departments(id) ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE courses DROP FOREIGN KEY courses_ibfk_135;
ALTER TABLE courses ADD CONSTRAINT courses_ibfk_135 FOREIGN KEY (departmentId) REFERENCES departments(id) ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE courses DROP FOREIGN KEY courses_ibfk_136;
ALTER TABLE courses ADD CONSTRAINT courses_ibfk_136 FOREIGN KEY (majorId) REFERENCES majors(id) ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE opencourses DROP FOREIGN KEY opencourses_ibfk_247;
ALTER TABLE opencourses ADD CONSTRAINT opencourses_ibfk_247 FOREIGN KEY (courseId) REFERENCES courses(id) ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE opencourses DROP FOREIGN KEY opencourses_ibfk_248;
ALTER TABLE opencourses ADD CONSTRAINT opencourses_ibfk_248 FOREIGN KEY (departmentId) REFERENCES departments(id) ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE opencourses DROP FOREIGN KEY opencourses_ibfk_249;
ALTER TABLE opencourses ADD CONSTRAINT opencourses_ibfk_249 FOREIGN KEY (majorId) REFERENCES majors(id) ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE studentopencourses DROP FOREIGN KEY studentopencourses_ibfk_10;
ALTER TABLE studentopencourses ADD CONSTRAINT studentopencourses_ibfk_10 FOREIGN KEY (openCourseId) REFERENCES opencourses(id) ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE studentopencourses DROP FOREIGN KEY studentopencourses_ibfk_119;
ALTER TABLE studentopencourses ADD CONSTRAINT studentopencourses_ibfk_119 FOREIGN KEY (studentId) REFERENCES users(id) ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE users DROP FOREIGN KEY users_ibfk_278;
ALTER TABLE users ADD CONSTRAINT users_ibfk_278 FOREIGN KEY (departmentId) REFERENCES departments(id) ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE users DROP FOREIGN KEY users_ibfk_279;
ALTER TABLE users ADD CONSTRAINT users_ibfk_279 FOREIGN KEY (majorId) REFERENCES majors(id) ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE users DROP FOREIGN KEY users_ibfk_280;
ALTER TABLE users ADD CONSTRAINT users_ibfk_280 FOREIGN KEY (classId) REFERENCES classes(id) ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE attendance DROP FOREIGN KEY attendance_ibfk_2;
ALTER TABLE attendance DROP FOREIGN KEY attendance_ibfk_3;
ALTER TABLE attendance DROP FOREIGN KEY attendance_ibfk_4;
ALTER TABLE attendance DROP FOREIGN KEY attendance_ibfk_5;
ALTER TABLE attendance DROP FOREIGN KEY attendance_ibfk_6;
ALTER TABLE attendance DROP FOREIGN KEY attendance_ibfk_7;
ALTER TABLE attendance DROP FOREIGN KEY attendance_ibfk_8;
ALTER TABLE attendance DROP FOREIGN KEY attendance_ibfk_9;
ALTER TABLE attendance DROP FOREIGN KEY attendance_ibfk_10;
ALTER TABLE attendance ADD CONSTRAINT chk_attendance_values CHECK (sessionNumber >= 1 AND absentDays >= 0);
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_101;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_103;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_105;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_107;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_109;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_11;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_111;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_113;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_115;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_117;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_13;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_15;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_17;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_19;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_21;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_23;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_25;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_27;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_29;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_3;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_31;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_33;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_35;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_37;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_39;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_41;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_43;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_45;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_47;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_49;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_5;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_51;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_53;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_55;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_57;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_59;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_61;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_63;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_65;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_67;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_69;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_7;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_71;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_73;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_75;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_77;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_79;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_81;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_83;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_85;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_87;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_89;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_9;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_91;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_93;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_95;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_97;
ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_99;
ALTER TABLE classschedules ADD CONSTRAINT chk_classschedule_time CHECK (endTime > startTime);
ALTER TABLE classschedules ADD CONSTRAINT chk_classschedule_dates CHECK (endDate >= startDate);
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_101;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_103;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_105;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_107;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_109;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_11;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_111;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_113;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_115;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_117;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_13;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_15;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_17;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_19;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_21;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_23;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_25;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_27;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_29;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_3;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_31;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_33;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_35;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_37;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_39;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_41;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_43;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_45;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_47;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_49;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_5;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_51;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_53;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_55;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_57;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_59;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_61;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_63;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_65;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_67;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_69;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_7;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_71;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_73;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_75;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_77;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_79;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_81;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_83;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_85;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_87;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_89;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_9;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_91;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_93;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_95;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_97;
ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_99;
ALTER TABLE schedule ADD CONSTRAINT chk_schedule_time CHECK (endTime > startTime);
ALTER TABLE schedule ADD CONSTRAINT chk_schedule_dates CHECK (endDate >= startDate);
ALTER TABLE opencourses ADD CONSTRAINT chk_opencourses_capacity CHECK (maxStudents > 0);
ALTER TABLE opencourses ADD CONSTRAINT chk_opencourses_dates CHECK (endDate >= startDate);
ALTER TABLE departments ADD UNIQUE KEY uq_department_code (departmentCode);
ALTER TABLE majors ADD UNIQUE KEY uq_major_code (majorCode);
ALTER TABLE courses ADD UNIQUE KEY uq_course_code (courseCode);
ALTER TABLE classes ADD UNIQUE KEY uq_class_code (classCode);
ALTER TABLE users ADD UNIQUE KEY uq_user_email (email);
ALTER TABLE users ADD UNIQUE KEY uq_user_student_code (studentCode);
ALTER TABLE studentopencourses ADD UNIQUE KEY uq_student_open_course (studentId, openCourseId);
ALTER TABLE studentopencourses ADD CONSTRAINT chk_scores_range CHECK ((attendanceScore IS NULL OR (attendanceScore >= 0 AND attendanceScore <= 10)) AND (midtermScore IS NULL OR (midtermScore >= 0 AND midtermScore <= 10)) AND (finalScore IS NULL OR (finalScore >= 0 AND finalScore <= 10)) AND (totalScore IS NULL OR (totalScore >= 0 AND totalScore <= 10)));
SET FOREIGN_KEY_CHECKS=1;
DELIMITER $$

CREATE TRIGGER trg_opencourses_validate_ins
BEFORE INSERT ON opencourses
FOR EACH ROW
BEGIN
    DECLARE c_dept CHAR(36);
    DECLARE c_major CHAR(36);

    SELECT departmentId, majorId INTO c_dept, c_major
    FROM courses WHERE id = NEW.courseId;

    IF c_dept IS NULL OR c_major IS NULL THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'courseId không hợp lệ';
    END IF;

    IF NEW.departmentId <> c_dept OR NEW.majorId <> c_major THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'departmentId/majorId không khớp với môn học';
    END IF;
END$$

CREATE TRIGGER trg_opencourses_validate_upd
BEFORE UPDATE ON opencourses
FOR EACH ROW
BEGIN
    DECLARE c_dept CHAR(36);
    DECLARE c_major CHAR(36);

    SELECT departmentId, majorId INTO c_dept, c_major
    FROM courses WHERE id = NEW.courseId;

    IF c_dept IS NULL OR c_major IS NULL THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'courseId không hợp lệ';
    END IF;

    IF NEW.departmentId <> c_dept OR NEW.majorId <> c_major THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'departmentId/majorId không khớp với môn học';
    END IF;
END$$

CREATE TRIGGER trg_schedule_teacher_role_ins
BEFORE INSERT ON schedule
FOR EACH ROW
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM users u
        JOIN roles r ON r.id = u.roleId
        WHERE u.id = NEW.teacherId AND r.name = 'teacher'
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'teacherId phải là giáo viên';
    END IF;
END$$

CREATE TRIGGER trg_schedule_teacher_role_upd
BEFORE UPDATE ON schedule
FOR EACH ROW
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM users u
        JOIN roles r ON r.id = u.roleId
        WHERE u.id = NEW.teacherId AND r.name = 'teacher'
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'teacherId phải là giáo viên';
    END IF;
END$$

CREATE TRIGGER trg_classschedules_teacher_role_ins
BEFORE INSERT ON classschedules
FOR EACH ROW
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM users u
        JOIN roles r ON r.id = u.roleId
        WHERE u.id = NEW.teacherId AND r.name = 'teacher'
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'teacherId phải là giáo viên';
    END IF;
END$$

CREATE TRIGGER trg_classschedules_teacher_role_upd
BEFORE UPDATE ON classschedules
FOR EACH ROW
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM users u
        JOIN roles r ON r.id = u.roleId
        WHERE u.id = NEW.teacherId AND r.name = 'teacher'
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'teacherId phải là giáo viên';
    END IF;
END$$

CREATE TRIGGER trg_studentopencourses_capacity_ins
BEFORE INSERT ON studentopencourses
FOR EACH ROW
BEGIN
    DECLARE cap INT;
    DECLARE enrolled INT;

    SELECT maxStudents INTO cap
    FROM opencourses WHERE id = NEW.openCourseId;

    SELECT COUNT(*) INTO enrolled
    FROM studentopencourses
    WHERE openCourseId = NEW.openCourseId
      AND status IN ('registered','active');

    IF cap IS NULL THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'openCourseId không hợp lệ';
    END IF;

    IF enrolled >= cap THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Đã vượt sức chứa lớp';
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM users u
        JOIN roles r ON r.id = u.roleId
        WHERE u.id = NEW.studentId AND r.name = 'student'
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'studentId phải là sinh viên';
    END IF;

    IF NEW.attendanceScore IS NOT NULL
       AND NEW.midtermScore IS NOT NULL
       AND NEW.finalScore IS NOT NULL THEN
        SET NEW.totalScore =
            NEW.attendanceScore*0.1 +
            NEW.midtermScore*0.3 +
            NEW.finalScore*0.6;
    END IF;
END$$

CREATE TRIGGER trg_studentopencourses_capacity_upd
BEFORE UPDATE ON studentopencourses
FOR EACH ROW
BEGIN
    DECLARE cap INT;
    DECLARE enrolled INT;

    IF NEW.openCourseId <> OLD.openCourseId THEN
        SELECT maxStudents INTO cap
        FROM opencourses WHERE id = NEW.openCourseId;

        SELECT COUNT(*) INTO enrolled
        FROM studentopencourses
        WHERE openCourseId = NEW.openCourseId
          AND status IN ('registered','active');

        IF cap IS NULL THEN
            SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'openCourseId không hợp lệ';
        END IF;

        IF enrolled >= cap THEN
            SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Đã vượt sức chứa lớp';
        END IF;
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM users u
        JOIN roles r ON r.id = u.roleId
        WHERE u.id = NEW.studentId AND r.name = 'student'
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'studentId phải là sinh viên';
    END IF;

    IF NEW.attendanceScore IS NOT NULL
       AND NEW.midtermScore IS NOT NULL
       AND NEW.finalScore IS NOT NULL THEN
        SET NEW.totalScore =
            NEW.attendanceScore*0.1 +
            NEW.midtermScore*0.3 +
            NEW.finalScore*0.6;
    END IF;
END$$

DELIMITER ;

-- =====================================================================
-- CLEANUP: Reduce excessive indexes on `otps` to avoid ER_TOO_MANY_KEYS
-- Drops all non-PRIMARY indexes on `otps` and re-creates one composite
-- unique index on (email, type)
-- =====================================================================
SET FOREIGN_KEY_CHECKS=0;

SET @drop_otps_indexes_sql := (
    SELECT GROUP_CONCAT(CONCAT('DROP INDEX `', INDEX_NAME, '` ON `otps`') SEPARATOR '; ')
    FROM INFORMATION_SCHEMA.STATISTICS
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME = 'otps'
      AND INDEX_NAME <> 'PRIMARY'
);

SET @drop_otps_indexes_sql := COALESCE(@drop_otps_indexes_sql, 'SELECT 1');
PREPARE stmt FROM @drop_otps_indexes_sql; EXECUTE stmt; DEALLOCATE PREPARE stmt;

ALTER TABLE `otps` ADD CONSTRAINT `uq_otps_email_type` UNIQUE (`email`, `type`);

SET FOREIGN_KEY_CHECKS=1;

SET FOREIGN_KEY_CHECKS=0;

ALTER TABLE schedule DROP FOREIGN KEY schedule_ibfk_1;
ALTER TABLE schedule ADD CONSTRAINT schedule_opencourse_fk
FOREIGN KEY (openCourseId) REFERENCES opencourses(id)
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE classschedules DROP FOREIGN KEY classschedules_ibfk_1;
ALTER TABLE classschedules ADD CONSTRAINT classschedules_opencourse_fk
FOREIGN KEY (openCourseId) REFERENCES opencourses(id)
ON DELETE RESTRICT ON UPDATE CASCADE;

SET FOREIGN_KEY_CHECKS=1;

SET FOREIGN_KEY_CHECKS=0;

ALTER TABLE users ADD COLUMN status ENUM('active','inactive','left','suspended','graduated')
NOT NULL DEFAULT 'active';

SET FOREIGN_KEY_CHECKS=1;

DELIMITER $$

CREATE TRIGGER trg_users_teacher_status_upd
BEFORE UPDATE ON users
FOR EACH ROW
BEGIN
    IF EXISTS (
        SELECT 1 FROM roles r
        WHERE r.id = NEW.roleId AND r.name = 'teacher'
    ) THEN
        IF NEW.status IN ('left','inactive','suspended') AND EXISTS (
            SELECT 1 FROM schedule s
            WHERE s.teacherId = NEW.id
              AND s.status = 'active'
              AND CURDATE() BETWEEN s.startDate AND s.endDate
        ) THEN
            SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Giảng viên đang dạy, không thể nghỉ việc/tạm dừng';
        END IF;
    END IF;
END$$

CREATE TRIGGER trg_users_status_ins
BEFORE INSERT ON users
FOR EACH ROW
BEGIN
    IF NEW.status IN ('active','graduated') AND
       (NEW.startDate IS NOT NULL AND NEW.endDate IS NOT NULL AND NEW.endDate < NEW.startDate) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Ngày kết thúc không được trước ngày bắt đầu';
    END IF;
END$$

CREATE TRIGGER trg_users_status_upd
BEFORE UPDATE ON users
FOR EACH ROW
BEGIN
    IF NEW.status IN ('active','graduated') AND
       (NEW.startDate IS NOT NULL AND NEW.endDate IS NOT NULL AND NEW.endDate < NEW.startDate) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Ngày kết thúc không được trước ngày bắt đầu';
    END IF;
END$$

CREATE TRIGGER trg_schedule_teacher_active_ins
BEFORE INSERT ON schedule
FOR EACH ROW
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM users u
        WHERE u.id = NEW.teacherId AND u.status = 'active'
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Giảng viên không ở trạng thái hoạt động';
    END IF;
END$$

CREATE TRIGGER trg_schedule_teacher_active_upd
BEFORE UPDATE ON schedule
FOR EACH ROW
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM users u
        WHERE u.id = NEW.teacherId AND u.status = 'active'
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Giảng viên không ở trạng thái hoạt động';
    END IF;
END$$

CREATE TRIGGER trg_classschedules_teacher_active_ins
BEFORE INSERT ON classschedules
FOR EACH ROW
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM users u
        WHERE u.id = NEW.teacherId AND u.status = 'active'
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Giảng viên không ở trạng thái hoạt động';
    END IF;
END$$

CREATE TRIGGER trg_classschedules_teacher_active_upd
BEFORE UPDATE ON classschedules
FOR EACH ROW
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM users u
        WHERE u.id = NEW.teacherId AND u.status = 'active'
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Giảng viên không ở trạng thái hoạt động';
    END IF;
END$$

CREATE TRIGGER trg_opencourses_teacher_active_ins
BEFORE INSERT ON opencourses
FOR EACH ROW
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM users u
        WHERE u.id = NEW.teacherId AND u.status = 'active'
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Giảng viên mở học phần phải hoạt động';
    END IF;
END$$

CREATE TRIGGER trg_opencourses_teacher_active_upd
BEFORE UPDATE ON opencourses
FOR EACH ROW
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM users u
        WHERE u.id = NEW.teacherId AND u.status = 'active'
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Giảng viên mở học phần phải hoạt động';
    END IF;
END$$

CREATE TRIGGER trg_studentopencourses_student_active_ins
BEFORE INSERT ON studentopencourses
FOR EACH ROW
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM users u
        WHERE u.id = NEW.studentId AND u.status = 'active'
          AND (u.endDate IS NULL OR u.endDate >= CURDATE())
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Sinh viên không hoạt động hoặc đã kết thúc học';
    END IF;
END$$

CREATE TRIGGER trg_studentopencourses_student_active_upd
BEFORE UPDATE ON studentopencourses
FOR EACH ROW
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM users u
        WHERE u.id = NEW.studentId AND u.status = 'active'
          AND (u.endDate IS NULL OR u.endDate >= CURDATE())
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Sinh viên không hoạt động hoặc đã kết thúc học';
    END IF;
END$$

CREATE TRIGGER trg_schedule_overlap_ins
BEFORE INSERT ON schedule
FOR EACH ROW
BEGIN
    IF EXISTS (
        SELECT 1 FROM schedule s
        WHERE s.teacherId = NEW.teacherId
          AND s.dayOfWeek = NEW.dayOfWeek
          AND s.status <> 'cancelled'
          AND NOT (NEW.endTime <= s.startTime OR NEW.startTime >= s.endTime)
          AND NOT (NEW.endDate < s.startDate OR NEW.startDate > s.endDate)
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Trùng lịch giảng viên';
    END IF;

    IF EXISTS (
        SELECT 1 FROM schedule s
        WHERE s.room = NEW.room
          AND s.dayOfWeek = NEW.dayOfWeek
          AND s.status <> 'cancelled'
          AND NOT (NEW.endTime <= s.startTime OR NEW.startTime >= s.endTime)
          AND NOT (NEW.endDate < s.startDate OR NEW.startDate > s.endDate)
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Trùng phòng học';
    END IF;
END$$

CREATE TRIGGER trg_schedule_overlap_upd
BEFORE UPDATE ON schedule
FOR EACH ROW
BEGIN
    IF EXISTS (
        SELECT 1 FROM schedule s
        WHERE s.id <> NEW.id
          AND s.teacherId = NEW.teacherId
          AND s.dayOfWeek = NEW.dayOfWeek
          AND s.status <> 'cancelled'
          AND NOT (NEW.endTime <= s.startTime OR NEW.startTime >= s.endTime)
          AND NOT (NEW.endDate < s.startDate OR NEW.startDate > s.endDate)
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Trùng lịch giảng viên';
    END IF;

    IF EXISTS (
        SELECT 1 FROM schedule s
        WHERE s.id <> NEW.id
          AND s.room = NEW.room
          AND s.dayOfWeek = NEW.dayOfWeek
          AND s.status <> 'cancelled'
          AND NOT (NEW.endTime <= s.startTime OR NEW.startTime >= s.endTime)
          AND NOT (NEW.endDate < s.startDate OR NEW.startDate > s.endDate)
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Trùng phòng học';
    END IF;
END$$
CREATE TRIGGER trg_classschedule_overlap_ins
BEFORE INSERT ON classschedules
FOR EACH ROW
BEGIN
    IF EXISTS (
        SELECT 1 FROM classschedules s
        WHERE s.teacherId = NEW.teacherId
          AND s.dayOfWeek = NEW.dayOfWeek
          AND (s.status IS NULL OR s.status <> 'cancelled')
          AND NOT (NEW.endTime <= s.startTime OR NEW.startTime >= s.endTime)
          AND NOT (NEW.endDate < s.startDate OR NEW.startDate > s.endDate)
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Trùng lịch giảng viên';
    END IF;

    IF EXISTS (
        SELECT 1 FROM classschedules s
        WHERE s.room = NEW.room
          AND s.dayOfWeek = NEW.dayOfWeek
          AND (s.status IS NULL OR s.status <> 'cancelled')
          AND NOT (NEW.endTime <= s.startTime OR NEW.startTime >= s.endTime)
          AND NOT (NEW.endDate < s.startDate OR NEW.startDate > s.endDate)
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Trùng phòng học';
    END IF;
END$$

CREATE TRIGGER trg_classschedule_overlap_upd
BEFORE UPDATE ON classschedules
FOR EACH ROW
BEGIN
    IF EXISTS (
        SELECT 1 FROM classschedules s
        WHERE s.id <> NEW.id
          AND s.teacherId = NEW.teacherId
          AND s.dayOfWeek = NEW.dayOfWeek
          AND (s.status IS NULL OR s.status <> 'cancelled')
          AND NOT (NEW.endTime <= s.startTime OR NEW.startTime >= s.endTime)
          AND NOT (NEW.endDate < s.startDate OR NEW.startDate > s.endDate)
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Trùng lịch giảng viên';
    END IF;

    IF EXISTS (
        SELECT 1 FROM classschedules s
        WHERE s.id <> NEW.id
          AND s.room = NEW.room
          AND s.dayOfWeek = NEW.dayOfWeek
          AND (s.status IS NULL OR s.status <> 'cancelled')
          AND NOT (NEW.endTime <= s.startTime OR NEW.startTime >= s.endTime)
          AND NOT (NEW.endDate < s.startDate OR NEW.startDate > s.endDate)
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Trùng phòng học';
    END IF;
END$$

DELIMITER ;

DELIMITER $$

CREATE TRIGGER trg_opencourses_no_delete
BEFORE DELETE ON opencourses
FOR EACH ROW
BEGIN
    IF EXISTS (SELECT 1 FROM schedule s WHERE s.openCourseId = OLD.id)
       OR EXISTS (SELECT 1 FROM classschedules cs WHERE cs.openCourseId = OLD.id) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Không thể xóa học phần vì đang có lịch học phụ thuộc';
    END IF;
END$$

CREATE TRIGGER trg_schedule_no_delete_when_active
BEFORE DELETE ON schedule
FOR EACH ROW
BEGIN
    IF EXISTS (
        SELECT 1 FROM opencourses oc
        WHERE oc.id = OLD.openCourseId AND oc.status = 'active'
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Không thể xóa lịch học khi học phần đang hoạt động';
    END IF;
END$$

CREATE TRIGGER trg_users_no_delete_if_registered
BEFORE DELETE ON users
FOR EACH ROW
BEGIN
    IF EXISTS (
        SELECT 1 FROM studentopencourses soc WHERE soc.studentId = OLD.id
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Không thể xóa sinh viên vì đã đăng ký môn học';
    END IF;
END$$

DELIMITER ;
