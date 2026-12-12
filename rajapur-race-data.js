// RAJAPUR, NATORE 100 KM Race Data - Part 1
const rajapurRaceData = {
    name: "RAJAPUR, NATORE 100 KM",
    date: "2025-11-27",
    location: "RAJAPUR, NATORE",
    distance: 100,
    releaseTime: "07:45",
    visibility: "CLEAR",
    season: "2025/2026",
    entries: []
};

// Entries data - will be added in parts
const entriesData = [
    { id: 1, position: 1, loftName: "SELIM LOFT", ringNumber: "25-53330C", culture: "blue", distance: 99.58, trappingTime: "09:04:21", totalTime: "1:19:21", second: 4761, minute: 79, velocity: 1372.4270, club: "CNRPA" },
    { id: 2, position: 2, loftName: "SELIM LOFT", ringNumber: "25-53344H", culture: "blue", distance: 99.58, trappingTime: "09:04:23", totalTime: "1:19:23", second: 4763, minute: 79, velocity: 1371.8507, club: "CNRPA" },
    { id: 3, position: 3, loftName: "SELIM LOFT", ringNumber: "23-08H", culture: "blue", distance: 99.58, trappingTime: "09:04:27", totalTime: "1:19:27", second: 4767, minute: 79, velocity: 1370.6996, club: "CNRPA" },
    { id: 4, position: 4, loftName: "SELIM LOFT", ringNumber: "23-51122H", culture: "chekr", distance: 99.58, trappingTime: "09:04:28", totalTime: "1:19:28", second: 4768, minute: 79, velocity: 1370.4121, club: "CNRPA" },
    { id: 5, position: 5, loftName: "SELIM LOFT", ringNumber: "24-52209H", culture: "blue", distance: 99.58, trappingTime: "09:04:29", totalTime: "1:19:29", second: 4769, minute: 79, velocity: 1370.1247, club: "CNRPA" },
    { id: 6, position: 6, loftName: "Rajib A Samad loft", ringNumber: "25-53113-H", culture: "blue", distance: 99.67, trappingTime: "09:04:37", totalTime: "1:19:37", second: 4777, minute: 79, velocity: 1369.0665, club: "CNRPA" },
    { id: 7, position: 7, loftName: "SELIM LOFT", ringNumber: "25-53380C", culture: "chekr", distance: 99.58, trappingTime: "09:04:37", totalTime: "1:19:37", second: 4777, minute: 79, velocity: 1367.8302, club: "CNRPA" },
    { id: 8, position: 8, loftName: "Rajib A Samad loft", ringNumber: "24-52104-H", culture: "blue", distance: 99.67, trappingTime: "09:05:17", totalTime: "1:20:17", second: 4817, minute: 80, velocity: 1357.6978, club: "CNRPA" },
    { id: 9, position: 9, loftName: "Sohidul Loft", ringNumber: "24-52831-C", culture: "mily", distance: 96.4, trappingTime: "09:02:56", totalTime: "1:17:56", second: 4676, minute: 77, velocity: 1352.7509, club: "CNRPA" },
    { id: 10, position: 10, loftName: "Rajib A Samad loft", ringNumber: "25-53122-C", culture: "grizzel", distance: 99.67, trappingTime: "09:05:41", totalTime: "1:20:41", second: 4841, minute: 80, velocity: 1350.9668, club: "CNRPA" },
    { id: 11, position: 11, loftName: "Sohidul Loft", ringNumber: "24-52350-H", culture: "chekr", distance: 96.4, trappingTime: "09:03:39", totalTime: "1:18:39", second: 4719, minute: 78, velocity: 1340.4245, club: "CNRPA" },
    { id: 12, position: 12, loftName: "Rajib A Samad loft", ringNumber: "25-53149-C", culture: "blue", distance: 99.67, trappingTime: "09:06:21", totalTime: "1:21:21", second: 4881, minute: 81, velocity: 1339.8956, club: "CNRPA" },
    { id: 13, position: 13, loftName: "Rajib A Samad loft", ringNumber: "24-52499-H", culture: "blue", distance: 99.67, trappingTime: "09:06:27", totalTime: "1:21:27", second: 4887, minute: 81, velocity: 1338.2506, club: "CNRPA" },
    { id: 14, position: 14, loftName: "BISMILLAH LOFT", ringNumber: "24-52777-C", culture: "blue", distance: 107.67, trappingTime: "09:14:04", totalTime: "1:29:04", second: 5344, minute: 89, velocity: 1322.0369, club: "CNRPA" },
    { id: 15, position: 15, loftName: "BISMILLAH LOFT", ringNumber: "25-53260-H", culture: "blue", distance: 107.67, trappingTime: "09:14:08", totalTime: "1:29:08", second: 5348, minute: 89, velocity: 1321.0481, club: "CNRPA" },
    { id: 16, position: 16, loftName: "Sohidul Loft", ringNumber: "25-53292-H", culture: "blue", distance: 96.4, trappingTime: "09:04:51", totalTime: "1:19:51", second: 4791, minute: 79, velocity: 1320.2804, club: "CNRPA" },
    { id: 17, position: 17, loftName: "Rajib A Samad loft", ringNumber: "24-52605-H", culture: "rchek", distance: 99.67, trappingTime: "09:08:14", totalTime: "1:23:14", second: 4994, minute: 83, velocity: 1309.5776, club: "CNRPA" },
    { id: 18, position: 18, loftName: "Rajib A Samad loft", ringNumber: "24-52228-H", culture: "blue", distance: 99.67, trappingTime: "09:08:16", totalTime: "1:23:16", second: 4996, minute: 83, velocity: 1309.0533, club: "CNRPA" },
    { id: 19, position: 19, loftName: "Rajib A Samad loft", ringNumber: "24-52611-C", culture: "chekr", distance: 99.67, trappingTime: "09:08:17", totalTime: "1:23:17", second: 4997, minute: 83, velocity: 1308.7914, club: "CNRPA" },
    { id: 20, position: 20, loftName: "RUBEL LOFT", ringNumber: "23-51029-C", culture: "chekr", distance: 102.16, trappingTime: "09:10:22", totalTime: "1:25:22", second: 5122, minute: 85, velocity: 1308.7498, club: "CNRPA" },
    { id: 21, position: 21, loftName: "Rajib A Samad loft", ringNumber: "24-52620-C", culture: "blue", distance: 99.67, trappingTime: "09:08:20", totalTime: "1:23:20", second: 5000, minute: 83, velocity: 1308.0061, club: "CNRPA" },
    { id: 22, position: 22, loftName: "Rajib A Samad loft", ringNumber: "24-52494-C", culture: "blue", distance: 99.67, trappingTime: "09:08:24", totalTime: "1:23:24", second: 5004, minute: 83, velocity: 1306.9605, club: "CNRPA" },
    { id: 23, position: 23, loftName: "SELIM LOFT", ringNumber: "24-52684H", culture: "blue", distance: 99.58, trappingTime: "09:08:23", totalTime: "1:23:23", second: 5003, minute: 83, velocity: 1306.0414, club: "CNRPA" },
    { id: 24, position: 24, loftName: "Rajib A Samad loft", ringNumber: "24-52495-C", culture: "piet", distance: 99.67, trappingTime: "09:08:28", totalTime: "1:23:28", second: 5008, minute: 83, velocity: 1305.9166, club: "CNRPA" },
    { id: 25, position: 25, loftName: "Rajib A Samad loft", ringNumber: "25-53114-H", culture: "blue", distance: 99.67, trappingTime: "09:08:28", totalTime: "1:23:28", second: 5008, minute: 83, velocity: 1305.9166, club: "CNRPA" }
];

// Continue entries 26-50
entriesData.push(
    { id: 26, position: 26, loftName: "Rajib A Samad loft", ringNumber: "24-52497-C", culture: "rchek", distance: 99.67, trappingTime: "09:08:34", totalTime: "1:23:34", second: 5014, minute: 83, velocity: 1304.3539, club: "CNRPA" },
    { id: 27, position: 27, loftName: "Rajib A Samad loft", ringNumber: "24-52301-H", culture: "piet", distance: 99.67, trappingTime: "09:08:35", totalTime: "1:23:35", second: 5015, minute: 83, velocity: 1304.0938, club: "CNRPA" },
    { id: 28, position: 28, loftName: "SELIM LOFT", ringNumber: "25-53377H", culture: "blue", distance: 99.58, trappingTime: "09:08:39", totalTime: "1:23:39", second: 5019, minute: 83, velocity: 1301.8778, club: "CNRPA" },
    { id: 29, position: 29, loftName: "TORIQUL LOFT", ringNumber: "24-52863-C", culture: "chekr", distance: 109.42, trappingTime: "09:16:55", totalTime: "1:31:55", second: 5515, minute: 91, velocity: 1301.8667, club: "CNRPA" },
    { id: 30, position: 30, loftName: "Sohidul Loft", ringNumber: "24-52346-H", culture: "blue", distance: 96.4, trappingTime: "09:06:06", totalTime: "1:21:06", second: 4866, minute: 81, velocity: 1299.9308, club: "CNRPA" },
    { id: 31, position: 31, loftName: "Sohidul Loft", ringNumber: "25-53072-C", culture: "rchek", distance: 96.4, trappingTime: "09:06:07", totalTime: "1:21:07", second: 4867, minute: 81, velocity: 1299.6637, club: "CNRPA" },
    { id: 32, position: 32, loftName: "SELIM LOFT", ringNumber: "24-52210H", culture: "blue", distance: 99.58, trappingTime: "09:08:50", totalTime: "1:23:50", second: 5030, minute: 83, velocity: 1299.0308, club: "CNRPA" },
    { id: 33, position: 33, loftName: "SELIM LOFT", ringNumber: "25-53379C", culture: "blue", distance: 99.58, trappingTime: "09:08:55", totalTime: "1:23:55", second: 5035, minute: 83, velocity: 1297.7408, club: "CNRPA" },
    { id: 34, position: 34, loftName: "SELIM LOFT", ringNumber: "24-52378H", culture: "chekr", distance: 99.58, trappingTime: "09:08:59", totalTime: "1:23:59", second: 5039, minute: 83, velocity: 1296.7106, club: "CNRPA" },
    { id: 35, position: 35, loftName: "Sohidul Loft", ringNumber: "24-52213-C", culture: "piet", distance: 96.4, trappingTime: "09:06:35", totalTime: "1:21:35", second: 4895, minute: 81, velocity: 1292.2295, club: "CNRPA" },
    { id: 36, position: 36, loftName: "Sohidul Loft", ringNumber: "24-163328-C", culture: "piet", distance: 96.4, trappingTime: "09:06:35", totalTime: "1:21:35", second: 4895, minute: 81, velocity: 1292.2295, club: "CNRPA" },
    { id: 37, position: 37, loftName: "Sohidul Loft", ringNumber: "24-52861-C", culture: "chekr", distance: 96.4, trappingTime: "09:06:39", totalTime: "1:21:39", second: 4899, minute: 81, velocity: 1291.1744, club: "CNRPA" },
    { id: 38, position: 38, loftName: "Sohidul Loft", ringNumber: "25-53075-H", culture: "piet", distance: 96.4, trappingTime: "09:06:39", totalTime: "1:21:39", second: 4899, minute: 81, velocity: 1291.1744, club: "CNRPA" },
    { id: 39, position: 39, loftName: "Sohidul Loft", ringNumber: "25-53063-C", culture: "blue", distance: 96.4, trappingTime: "09:06:50", totalTime: "1:21:50", second: 4910, minute: 81, velocity: 1288.2817, club: "CNRPA" },
    { id: 40, position: 40, loftName: "SELIM LOFT", ringNumber: "24-52683H", culture: "blue", distance: 99.58, trappingTime: "09:09:38", totalTime: "1:24:38", second: 5078, minute: 84, velocity: 1286.7517, club: "CNRPA" },
    { id: 41, position: 41, loftName: "Sohidul Loft", ringNumber: "24-52835-H", culture: "chekr", distance: 96.4, trappingTime: "09:07:01", totalTime: "1:22:01", second: 4921, minute: 82, velocity: 1285.4020, club: "CNRPA" },
    { id: 42, position: 42, loftName: "SELIM LOFT", ringNumber: "25-53341H", culture: "blue", distance: 99.58, trappingTime: "09:09:53", totalTime: "1:24:53", second: 5093, minute: 84, velocity: 1282.9619, club: "CNRPA" },
    { id: 43, position: 43, loftName: "BISMILLAH LOFT", ringNumber: "24-52333-H", culture: "blue", distance: 107.67, trappingTime: "09:17:01", totalTime: "1:32:01", second: 5521, minute: 92, velocity: 1279.6532, club: "CNRPA" },
    { id: 44, position: 44, loftName: "RONY LOFT", ringNumber: "23-09-C", culture: "rchek", distance: 113.3, trappingTime: "09:21:55", totalTime: "1:36:55", second: 5815, minute: 96, velocity: 1278.4846, club: "CNRPA" },
    { id: 45, position: 45, loftName: "Rajib A Samad loft", ringNumber: "24-52490-H", culture: "chekr", distance: 99.67, trappingTime: "09:10:18", totalTime: "1:25:18", second: 5118, minute: 85, velocity: 1277.8489, club: "CNRPA" },
    { id: 46, position: 46, loftName: "Rajib A Samad loft", ringNumber: "25-53112-C", culture: "piet", distance: 99.67, trappingTime: "09:10:21", totalTime: "1:25:21", second: 5121, minute: 85, velocity: 1277.1003, club: "CNRPA" },
    { id: 47, position: 47, loftName: "Rajib A Samad loft", ringNumber: "24-52307-H", culture: "chekr", distance: 99.67, trappingTime: "09:10:28", totalTime: "1:25:28", second: 5128, minute: 85, velocity: 1275.3570, club: "CNRPA" },
    { id: 48, position: 48, loftName: "BISMILLAH LOFT", ringNumber: "25-53257-H", culture: "chekr", distance: 107.67, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 49, position: 49, loftName: "RIZWAN LOFT", ringNumber: "25-53031-C", culture: "blue", distance: 114.89, trappingTime: "09:23:42", totalTime: "1:38:42", second: 5922, minute: 98, velocity: 1273.0022, club: "CNRPA" },
    { id: 50, position: 50, loftName: "RIZWAN LOFT", ringNumber: "25-53021-H", culture: "blue", distance: 114.89, trappingTime: "09:23:57", totalTime: "1:38:57", second: 5937, minute: 98, velocity: 1269.7859, club: "CNRPA" }
);

// Continue entries 51-100
entriesData.push(
    { id: 51, position: 51, loftName: "RIZWAN LOFT", ringNumber: "24-52826-H", culture: "blue", distance: 114.89, trappingTime: "09:24:24", totalTime: "1:39:24", second: 5964, minute: 99, velocity: 1264.0373, club: "CNRPA" },
    { id: 52, position: 52, loftName: "TORIQUL LOFT", ringNumber: "25-53318-H", culture: "blue", distance: 109.42, trappingTime: "09:19:48", totalTime: "1:34:48", second: 5688, minute: 94, velocity: 1262.2705, club: "CNRPA" },
    { id: 53, position: 53, loftName: "JAHAN LOFT", ringNumber: "25-52422-C", culture: "blue", distance: 96.12, trappingTime: "09:08:17", totalTime: "1:23:17", second: 4997, minute: 83, velocity: 1262.1754, club: "CNRPA" },
    { id: 54, position: 54, loftName: "TORIQUL LOFT", ringNumber: "25-53295-C", culture: "chekr", distance: 109.42, trappingTime: "09:19:54", totalTime: "1:34:54", second: 5694, minute: 94, velocity: 1260.9404, club: "CNRPA" },
    { id: 55, position: 55, loftName: "RONY LOFT", ringNumber: "24-52240-H", culture: "blue", distance: 113.3, trappingTime: "09:23:16", totalTime: "1:38:16", second: 5896, minute: 98, velocity: 1260.9206, club: "CNRPA" },
    { id: 56, position: 56, loftName: "RIZWAN LOFT", ringNumber: "25-53016-C", culture: "chekr", distance: 114.89, trappingTime: "09:24:48", totalTime: "1:39:48", second: 5988, minute: 99, velocity: 1258.9711, club: "CNRPA" },
    { id: 57, position: 57, loftName: "JAHAN LOFT", ringNumber: "24-52297-H", culture: "chekr", distance: 96.12, trappingTime: "09:08:31", totalTime: "1:23:31", second: 5011, minute: 83, velocity: 1258.6491, club: "CNRPA" },
    { id: 58, position: 58, loftName: "JAHAN LOFT", ringNumber: "24-52311-C", culture: "blue", distance: 96.12, trappingTime: "09:08:35", totalTime: "1:23:35", second: 5015, minute: 83, velocity: 1257.6452, club: "CNRPA" },
    { id: 59, position: 59, loftName: "Rajib A Samad loft", ringNumber: "24-52602-C", culture: "chekr", distance: 99.67, trappingTime: "09:11:47", totalTime: "1:26:47", second: 5207, minute: 86, velocity: 1256.0074, club: "CNRPA" },
    { id: 60, position: 60, loftName: "JAHAN LOFT", ringNumber: "25-53082-H", culture: "blue", distance: 96.12, trappingTime: "09:08:44", totalTime: "1:23:44", second: 5024, minute: 83, velocity: 1255.3922, club: "CNRPA" },
    { id: 61, position: 61, loftName: "HASAN LOFT", ringNumber: "24-52606-C", culture: "blue", distance: 109.88, trappingTime: "09:20:48", totalTime: "1:35:48", second: 5748, minute: 95, velocity: 1254.3456, club: "CNRPA" },
    { id: 62, position: 62, loftName: "BISMILLAH LOFT", ringNumber: "24-52036-H", culture: "blue", distance: 107.67, trappingTime: "09:18:53", totalTime: "1:33:53", second: 5633, minute: 93, velocity: 1254.2100, club: "CNRPA" },
    { id: 63, position: 63, loftName: "ARIYAN LOFT", ringNumber: "23-048-c", culture: "blue", distance: 106.43, trappingTime: "09:17:52", totalTime: "1:32:52", second: 5572, minute: 92, velocity: 1253.3382, club: "CNRPA" },
    { id: 64, position: 64, loftName: "Rajib A Samad loft", ringNumber: "25-53121-C", culture: "grizzel", distance: 99.67, trappingTime: "09:11:59", totalTime: "1:26:59", second: 5219, minute: 86, velocity: 1253.1195, club: "CNRPA" },
    { id: 65, position: 65, loftName: "JAHAN LOFT", ringNumber: "25-34-C", culture: "blue", distance: 96.12, trappingTime: "09:09:38", totalTime: "1:24:38", second: 5078, minute: 84, velocity: 1242.0423, club: "CNRPA" },
    { id: 66, position: 66, loftName: "ARIYAN LOFT", ringNumber: "23-029-C", culture: "blue", distance: 106.43, trappingTime: "09:18:56", totalTime: "1:33:56", second: 5636, minute: 93, velocity: 1239.1058, club: "CNRPA" },
    { id: 67, position: 67, loftName: "Rajib A Samad loft", ringNumber: "24-52305-C", culture: "blue", distance: 99.67, trappingTime: "09:13:00", totalTime: "1:28:00", second: 5280, minute: 88, velocity: 1238.6421, club: "CNRPA" },
    { id: 68, position: 68, loftName: "ARIYAN LOFT", ringNumber: "25-53165-H", culture: "blue", distance: 106.43, trappingTime: "09:19:09", totalTime: "1:34:09", second: 5649, minute: 94, velocity: 1236.2543, club: "CNRPA" },
    { id: 69, position: 69, loftName: "RUBEL LOFT", ringNumber: "23-51028-H", culture: "piet", distance: 102.16, trappingTime: "09:15:25", totalTime: "1:30:25", second: 5425, minute: 90, velocity: 1235.6528, club: "CNRPA" },
    { id: 70, position: 70, loftName: "Sohidul Loft", ringNumber: "23-51190-H", culture: "chekr", distance: 96.4, trappingTime: "09:10:45", totalTime: "1:25:45", second: 5145, minute: 85, velocity: 1229.4389, club: "CNRPA" },
    { id: 71, position: 71, loftName: "ARIYAN LOFT", ringNumber: "25-53167-C", culture: "blue", distance: 106.43, trappingTime: "09:19:49", totalTime: "1:34:49", second: 5689, minute: 94, velocity: 1227.5620, club: "CNRPA" },
    { id: 72, position: 72, loftName: "JAHAN LOFT", ringNumber: "24-52626-H", culture: "chekr", distance: 96.12, trappingTime: "09:10:40", totalTime: "1:25:40", second: 5140, minute: 85, velocity: 1227.0604, club: "CNRPA" },
    { id: 73, position: 73, loftName: "JAHAN LOFT", ringNumber: "24-52438-H", culture: "chekr", distance: 96.12, trappingTime: "09:10:40", totalTime: "1:25:40", second: 5140, minute: 85, velocity: 1227.0604, club: "CNRPA" },
    { id: 74, position: 74, loftName: "RIZWAN LOFT", ringNumber: "25-53032-H", culture: "blue", distance: 114.89, trappingTime: "09:27:25", totalTime: "1:42:25", second: 6145, minute: 102, velocity: 1226.8053, club: "CNRPA" },
    { id: 75, position: 75, loftName: "JAHAN LOFT", ringNumber: "25-53076-H", culture: "blue", distance: 96.12, trappingTime: "09:10:43", totalTime: "1:25:43", second: 5143, minute: 85, velocity: 1226.3447, club: "CNRPA" },
    { id: 76, position: 76, loftName: "JAHAN LOFT", ringNumber: "25-53084-H", culture: "blue", distance: 96.12, trappingTime: "09:10:45", totalTime: "1:25:45", second: 5145, minute: 85, velocity: 1225.8680, club: "CNRPA" },
    { id: 77, position: 77, loftName: "JAHAN LOFT", ringNumber: "25-53079-H", culture: "chekr", distance: 96.12, trappingTime: "09:10:47", totalTime: "1:25:47", second: 5147, minute: 85, velocity: 1225.3916, club: "CNRPA" },
    { id: 78, position: 78, loftName: "ARIYAN LOFT", ringNumber: "23-050-C", culture: "blue", distance: 106.43, trappingTime: "09:20:01", totalTime: "1:35:01", second: 5701, minute: 95, velocity: 1224.9781, club: "CNRPA" },
    { id: 79, position: 79, loftName: "BISMILLAH LOFT", ringNumber: "25-53256-H", culture: "chekr", distance: 107.67, trappingTime: "09:21:19", totalTime: "1:36:19", second: 5779, minute: 96, velocity: 1222.5238, club: "CNRPA" },
    { id: 80, position: 80, loftName: "BISMILLAH LOFT", ringNumber: "24-52778-H", culture: "chekr", distance: 107.67, trappingTime: "09:22:15", totalTime: "1:37:15", second: 5835, minute: 97, velocity: 1210.7909, club: "CNRPA" },
    { id: 81, position: 81, loftName: "TORIQUL LOFT", ringNumber: "24-52344-H", culture: "blue", distance: 109.42, trappingTime: "09:23:51", totalTime: "1:38:51", second: 5931, minute: 98, velocity: 1210.5538, club: "CNRPA" },
    { id: 82, position: 82, loftName: "Sohidul Loft", ringNumber: "24-52405-H", culture: "blue", distance: 96.4, trappingTime: "09:12:09", totalTime: "1:27:09", second: 5229, minute: 87, velocity: 1209.6889, club: "CNRPA" },
    { id: 83, position: 83, loftName: "BISMILLAH LOFT", ringNumber: "24-52030-H", culture: "piet", distance: 107.67, trappingTime: "09:22:35", totalTime: "1:37:35", second: 5855, minute: 97, velocity: 1206.6550, club: "CNRPA" },
    { id: 84, position: 84, loftName: "JAHAN LOFT", ringNumber: "25-53047-H", culture: "chekr", distance: 96.12, trappingTime: "09:12:32", totalTime: "1:27:32", second: 5252, minute: 87, velocity: 1200.8931, club: "CNRPA" },
    { id: 85, position: 85, loftName: "RIZWAN LOFT", ringNumber: "25-53020-C", culture: "chekr", distance: 114.89, trappingTime: "09:29:46", totalTime: "1:44:46", second: 6286, minute: 104, velocity: 1199.2871, club: "CNRPA" },
    { id: 86, position: 86, loftName: "MASUD LOFT", ringNumber: "22-106076-C", culture: "blue", distance: 111.66, trappingTime: "09:26:51", totalTime: "1:41:51", second: 6111, minute: 101, velocity: 1198.9488, club: "CNRPA" },
    { id: 87, position: 87, loftName: "RIZWAN LOFT", ringNumber: "25-53027-C", culture: "blue", distance: 114.89, trappingTime: "09:29:48", totalTime: "1:44:48", second: 6288, minute: 104, velocity: 1198.9057, club: "CNRPA" },
    { id: 88, position: 88, loftName: "Rajib A Samad loft", ringNumber: "24-52618-C", culture: "black", distance: 99.67, trappingTime: "09:15:57", totalTime: "1:30:57", second: 5457, minute: 90, velocity: 1198.4663, club: "CNRPA" },
    { id: 89, position: 89, loftName: "RIZWAN LOFT", ringNumber: "25-53026-H", culture: "piet", distance: 114.89, trappingTime: "09:29:54", totalTime: "1:44:54", second: 6294, minute: 104, velocity: 1197.7627, club: "CNRPA" },
    { id: 90, position: 90, loftName: "RIZWAN LOFT", ringNumber: "23-511178-H", culture: "mily", distance: 114.89, trappingTime: "09:30:06", totalTime: "1:45:06", second: 6306, minute: 105, velocity: 1195.4835, club: "CNRPA" },
    { id: 91, position: 91, loftName: "HASAN LOFT", ringNumber: "24-52536-H", culture: "rchek", distance: 109.88, trappingTime: "09:25:32", totalTime: "1:40:32", second: 6032, minute: 100, velocity: 1195.2882, club: "CNRPA" },
    { id: 92, position: 92, loftName: "RIZWAN LOFT", ringNumber: "24-52820-H", culture: "piet", distance: 114.89, trappingTime: "09:30:34", totalTime: "1:45:34", second: 6334, minute: 105, velocity: 1190.1987, club: "CNRPA" },
    { id: 93, position: 93, loftName: "BISMILLAH LOFT", ringNumber: "22-071348-H", culture: "white", distance: 107.67, trappingTime: "09:24:13", totalTime: "1:39:13", second: 5953, minute: 99, velocity: 1186.7907, club: "CNRPA" },
    { id: 94, position: 94, loftName: "RONY LOFT", ringNumber: "24-52741-C", culture: "rchek", distance: 113.3, trappingTime: "09:29:26", totalTime: "1:44:26", second: 6266, minute: 104, velocity: 1186.4647, club: "CNRPA" },
    { id: 95, position: 95, loftName: "BISMILLAH LOFT", ringNumber: "23-19-H", culture: "mily", distance: 107.67, trappingTime: "09:24:15", totalTime: "1:39:15", second: 5955, minute: 99, velocity: 1186.3921, club: "CNRPA" },
    { id: 96, position: 96, loftName: "TORIQUL LOFT", ringNumber: "24-52119-C", culture: "grizzel", distance: 109.42, trappingTime: "09:27:18", totalTime: "1:42:18", second: 6138, minute: 102, velocity: 1169.7287, club: "CNRPA" },
    { id: 97, position: 97, loftName: "TORIQUL LOFT", ringNumber: "24-52843-H", culture: "piet", distance: 109.42, trappingTime: "09:27:18", totalTime: "1:42:18", second: 6138, minute: 102, velocity: 1169.7287, club: "CNRPA" },
    { id: 98, position: 98, loftName: "MASUD LOFT", ringNumber: "24-52697-C", culture: "chekr", distance: 111.66, trappingTime: "09:30:03", totalTime: "1:45:03", second: 6303, minute: 105, velocity: 1162.4268, club: "CNRPA" },
    { id: 99, position: 99, loftName: "ARIYAN LOFT", ringNumber: "24-52467-h", culture: "blue", distance: 106.43, trappingTime: "09:25:26", totalTime: "1:40:26", second: 6026, minute: 100, velocity: 1158.9114, club: "CNRPA" },
    { id: 100, position: 100, loftName: "SELIM LOFT", ringNumber: "24-52682C", culture: "chekr", distance: 99.58, trappingTime: "09:19:36", totalTime: "1:34:36", second: 5676, minute: 94, velocity: 1151.1848, club: "CNRPA" }
);

// Continue entries 101-150
entriesData.push(
    { id: 101, position: 101, loftName: "BISMILLAH LOFT", ringNumber: "23-51018-C", culture: "blue", distance: 107.67, trappingTime: "09:27:27", totalTime: "1:42:27", second: 6147, minute: 102, velocity: 1149.3355, club: "CNRPA" },
    { id: 102, position: 102, loftName: "Rajib A Samad loft", ringNumber: "25-53107-C", culture: "blue", distance: 99.67, trappingTime: "09:20:44", totalTime: "1:35:44", second: 5744, minute: 95, velocity: 1138.5847, club: "CNRPA" },
    { id: 103, position: 103, loftName: "RONY LOFT", ringNumber: "23-12-C", culture: "chekr", distance: 113.3, trappingTime: "09:33:52", totalTime: "1:48:52", second: 6532, minute: 108, velocity: 1138.1488, club: "CNRPA" },
    { id: 104, position: 104, loftName: "Rajib A Samad loft", ringNumber: "24-52496-C", culture: "chekr", distance: 99.67, trappingTime: "09:21:02", totalTime: "1:36:02", second: 5762, minute: 96, velocity: 1135.0278, club: "CNRPA" },
    { id: 105, position: 105, loftName: "JAHAN LOFT", ringNumber: "24-52434-C", culture: "chekr", distance: 96.12, trappingTime: "09:17:43", totalTime: "1:32:43", second: 5563, minute: 92, velocity: 1133.7571, club: "CNRPA" },
    { id: 106, position: 106, loftName: "Sohidul Loft", ringNumber: "25-53074-H", culture: "mily", distance: 96.4, trappingTime: "09:18:10", totalTime: "1:33:10", second: 5590, minute: 93, velocity: 1131.5677, club: "CNRPA" },
    { id: 107, position: 107, loftName: "RONY LOFT", ringNumber: "24-52596-C", culture: "blue", distance: 113.3, trappingTime: "09:36:06", totalTime: "1:51:06", second: 6666, minute: 111, velocity: 1115.2697, club: "CNRPA" },
    { id: 108, position: 108, loftName: "ARIYAN LOFT", ringNumber: "23-502570-C", culture: "blue", distance: 106.43, trappingTime: "09:29:47", totalTime: "1:44:47", second: 6287, minute: 104, velocity: 1110.8001, club: "CNRPA" },
    { id: 109, position: 109, loftName: "RIZWAN LOFT", ringNumber: "25-53025-H", culture: "blue", distance: 114.89, trappingTime: "09:38:30", totalTime: "1:53:30", second: 6810, minute: 113, velocity: 1107.0072, club: "CNRPA" },
    { id: 110, position: 110, loftName: "RIZWAN LOFT", ringNumber: "24-52824-C", culture: "mily", distance: 114.89, trappingTime: "09:38:30", totalTime: "1:53:30", second: 6810, minute: 113, velocity: 1107.0072, club: "CNRPA" },
    { id: 111, position: 111, loftName: "RIZWAN LOFT", ringNumber: "25-53018-C", culture: "blue", distance: 114.89, trappingTime: "09:38:32", totalTime: "1:53:32", second: 6812, minute: 113, velocity: 1106.6821, club: "CNRPA" },
    { id: 112, position: 112, loftName: "RUBEL LOFT", ringNumber: "24-52413-H", culture: "blue", distance: 102.16, trappingTime: "09:25:58", totalTime: "1:40:58", second: 6058, minute: 100, velocity: 1106.5395, club: "CNRPA" },
    { id: 113, position: 113, loftName: "RONY LOFT", ringNumber: "24-52695-H", culture: "grizzel", distance: 113.3, trappingTime: "09:37:30", totalTime: "1:52:30", second: 6750, minute: 112, velocity: 1101.3908, club: "CNRPA" },
    { id: 114, position: 114, loftName: "SELIM LOFT", ringNumber: "25-53349C", culture: "grizzel", distance: 99.58, trappingTime: "09:25:05", totalTime: "1:40:05", second: 6005, minute: 100, velocity: 1088.1141, club: "CNRPA" },
    { id: 115, position: 115, loftName: "SELIM LOFT", ringNumber: "24-52681H", culture: "chekr", distance: 99.58, trappingTime: "09:25:29", totalTime: "1:40:29", second: 6029, minute: 100, velocity: 1083.7825, club: "CNRPA" },
    { id: 116, position: 116, loftName: "MASUD LOFT", ringNumber: "25-53253-C", culture: "chekr", distance: 111.66, trappingTime: "09:37:57", totalTime: "1:52:57", second: 6777, minute: 112, velocity: 1081.1239, club: "CNRPA" },
    { id: 117, position: 117, loftName: "MASUD LOFT", ringNumber: "25-530071-H", culture: "chekr", distance: 111.66, trappingTime: "09:38:04", totalTime: "1:53:04", second: 6784, minute: 113, velocity: 1080.0083, club: "CNRPA" },
    { id: 118, position: 118, loftName: "SELIM LOFT", ringNumber: "25-53331C", culture: "blue", distance: 99.58, trappingTime: "09:26:24", totalTime: "1:41:24", second: 6084, minute: 101, velocity: 1073.9850, club: "CNRPA" },
    { id: 119, position: 119, loftName: "MASUD LOFT", ringNumber: "25-53054-C", culture: "chekr", distance: 111.66, trappingTime: "09:40:16", totalTime: "1:55:16", second: 6916, minute: 115, velocity: 1059.3951, club: "CNRPA" },
    { id: 120, position: 120, loftName: "RUBEL LOFT", ringNumber: "23-742423-C", culture: "chekr", distance: 102.16, trappingTime: "09:30:57", totalTime: "1:45:57", second: 6357, minute: 105, velocity: 1054.4937, club: "CNRPA" },
    { id: 121, position: 121, loftName: "RUBEL LOFT", ringNumber: "24-52837-C", culture: "chekr", distance: 102.16, trappingTime: "09:33:51", totalTime: "1:48:51", second: 6531, minute: 108, velocity: 1026.3997, club: "CNRPA" },
    { id: 122, position: 122, loftName: "Rajib A Samad loft", ringNumber: "24-52493-C", culture: "chekr", distance: 99.67, trappingTime: "09:31:31", totalTime: "1:46:31", second: 6391, minute: 106, velocity: 1023.3188, club: "CNRPA" },
    { id: 123, position: 123, loftName: "Rajib A Samad loft", ringNumber: "25-53102-H", culture: "chekr", distance: 99.67, trappingTime: "09:32:01", totalTime: "1:47:01", second: 6421, minute: 107, velocity: 1018.5377, club: "CNRPA" },
    { id: 124, position: 124, loftName: "RIZWAN LOFT", ringNumber: "25-53022-C", culture: "blue", distance: 114.89, trappingTime: "09:48:50", totalTime: "2:03:50", second: 7430, minute: 123, velocity: 1014.6324, club: "CNRPA" },
    { id: 125, position: 125, loftName: "TORIQUL LOFT", ringNumber: "23-51187-H", culture: "blue", distance: 109.42, trappingTime: "09:43:41", totalTime: "1:58:41", second: 7121, minute: 118, velocity: 1008.2565, club: "CNRPA" },
    { id: 126, position: 126, loftName: "RIZWAN LOFT", ringNumber: "25-53023-C", culture: "chekr", distance: 114.89, trappingTime: "09:50:38", totalTime: "2:05:38", second: 7538, minute: 125, velocity: 1000.0953, club: "CNRPA" },
    { id: 127, position: 127, loftName: "BISMILLAH LOFT", ringNumber: "24-52785-H", culture: "chekr", distance: 107.67, trappingTime: "09:42:48", totalTime: "1:57:48", second: 7068, minute: 117, velocity: 999.5706, club: "CNRPA" },
    { id: 128, position: 128, loftName: "TORIQUL LOFT", ringNumber: "25-53395-H", culture: "chekr", distance: 109.42, trappingTime: "09:44:45", totalTime: "1:59:45", second: 7185, minute: 119, velocity: 999.2755, club: "CNRPA" },
    { id: 129, position: 129, loftName: "MERAJUL LOFT", ringNumber: "25-733069-H", culture: "blue", distance: 53.79, trappingTime: "08:43:59", totalTime: "0:58:59", second: 3539, minute: 58, velocity: 997.3241, club: "CNRPA" },
    { id: 130, position: 130, loftName: "ARIYAN LOFT", ringNumber: "24-52464-H", culture: "chekr", distance: 106.43, trappingTime: "09:42:01", totalTime: "1:57:01", second: 7021, minute: 117, velocity: 994.6732, club: "CNRPA" },
    { id: 131, position: 131, loftName: "MASUD LOFT", ringNumber: "24-52700-C", culture: "blue", distance: 111.66, trappingTime: "09:49:10", totalTime: "2:04:10", second: 7450, minute: 124, velocity: 983.4599, club: "CNRPA" },
    { id: 132, position: 132, loftName: "MASUD LOFT", ringNumber: "24-52800-C", culture: "rchek", distance: 111.66, trappingTime: "09:50:13", totalTime: "2:05:13", second: 7513, minute: 125, velocity: 975.2131, club: "CNRPA" },
    { id: 133, position: 133, loftName: "RUBEL LOFT", ringNumber: "24-52015-C", culture: "chekr", distance: 102.16, trappingTime: "09:40:01", totalTime: "1:55:01", second: 6901, minute: 115, velocity: 971.3688, club: "CNRPA" },
    { id: 134, position: 134, loftName: "Sohidul Loft", ringNumber: "24-52862-H", culture: "blue", distance: 96.4, trappingTime: "09:33:52", totalTime: "1:48:52", second: 6532, minute: 108, velocity: 968.3808, club: "CNRPA" },
    { id: 135, position: 135, loftName: "JAHAN LOFT", ringNumber: "23-1241-c", culture: "blue", distance: 96.12, trappingTime: "09:33:54", totalTime: "1:48:54", second: 6534, minute: 108, velocity: 965.2725, club: "CNRPA" },
    { id: 136, position: 136, loftName: "ARIYAN LOFT", ringNumber: "24-52571-H", culture: "blue", distance: 106.43, trappingTime: "09:46:40", totalTime: "2:01:40", second: 7300, minute: 121, velocity: 956.6576, club: "CNRPA" },
    { id: 137, position: 137, loftName: "JAHAN LOFT", ringNumber: "25-53081-H", culture: "chekr", distance: 96.12, trappingTime: "09:35:53", totalTime: "1:50:53", second: 6653, minute: 110, velocity: 948.0070, club: "CNRPA" },
    { id: 138, position: 138, loftName: "RUBEL LOFT", ringNumber: "24-52836-H", culture: "chekr", distance: 102.16, trappingTime: "09:43:31", totalTime: "1:58:31", second: 7111, minute: 118, velocity: 942.6827, club: "CNRPA" },
    { id: 139, position: 139, loftName: "JAHAN LOFT", ringNumber: "23-51158-H", culture: "chekr", distance: 96.12, trappingTime: "09:36:31", totalTime: "1:51:31", second: 6691, minute: 111, velocity: 942.6230, club: "CNRPA" },
    { id: 140, position: 140, loftName: "TAJIMUL LOFT", ringNumber: "24-52251-H", culture: "blue", distance: 102.29, trappingTime: "09:43:59", totalTime: "1:58:59", second: 7139, minute: 118, velocity: 940.1802, club: "CNRPA" },
    { id: 141, position: 141, loftName: "NILOY LOFT", ringNumber: "24-52482-C", culture: "mily", distance: 69.2, trappingTime: "09:06:23", totalTime: "1:21:23", second: 4883, minute: 81, velocity: 929.8966, club: "CNRPA" },
    { id: 142, position: 142, loftName: "JAHAN LOFT", ringNumber: "25-14-C", culture: "grizzel", distance: 96.12, trappingTime: "09:38:49", totalTime: "1:53:49", second: 6829, minute: 113, velocity: 923.5746, club: "CNRPA" },
    { id: 143, position: 143, loftName: "JAHAN LOFT", ringNumber: "25-33-C", culture: "blue", distance: 96.12, trappingTime: "09:39:43", totalTime: "1:54:43", second: 6883, minute: 114, velocity: 916.3287, club: "CNRPA" },
    { id: 144, position: 144, loftName: "Rajib A Samad loft", ringNumber: "24-52612-H", culture: "chekr", distance: 99.67, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 145, position: 145, loftName: "TAJIMUL LOFT", ringNumber: "24-52248-CFF", culture: "chekr", distance: 102.29, trappingTime: "09:49:59", totalTime: "2:04:59", second: 7499, minute: 124, velocity: 895.0455, club: "CNRPA" },
    { id: 146, position: 146, loftName: "RIZWAN LOFT", ringNumber: "25-53034-C", culture: "blue", distance: 114.89, trappingTime: "10:07:27", totalTime: "2:22:27", second: 8547, minute: 142, velocity: 882.0310, club: "CNRPA" },
    { id: 147, position: 147, loftName: "MONIRUL LOFT", ringNumber: "25-733006-C", culture: "chekr", distance: 53.77, trappingTime: "08:51:59", totalTime: "1:06:59", second: 4019, minute: 66, velocity: 877.8844, club: "CNRPA" },
    { id: 148, position: 148, loftName: "MONIRUL LOFT", ringNumber: "25-733008-C", culture: "grizzel", distance: 53.77, trappingTime: "08:51:59", totalTime: "1:06:59", second: 4019, minute: 66, velocity: 877.8844, club: "CNRPA" },
    { id: 149, position: 149, loftName: "TORIQUL LOFT", ringNumber: "25-53397-H", culture: "chekr", distance: 109.42, trappingTime: "10:05:12", totalTime: "2:20:12", second: 8412, minute: 140, velocity: 853.5181, club: "CNRPA" },
    { id: 150, position: 150, loftName: "RONY LOFT", ringNumber: "24-52742-C", culture: "mily", distance: 113.3, trappingTime: "10:12:25", totalTime: "2:27:25", second: 8845, minute: 147, velocity: 840.5187, club: "CNRPA" }
);

// Continue entries 151-198 (returned pigeons)
entriesData.push(
    { id: 151, position: 151, loftName: "MONIRUL LOFT", ringNumber: "25-733007-C", culture: "chekr", distance: 53.77, trappingTime: "08:56:59", totalTime: "1:11:59", second: 4319, minute: 71, velocity: 816.9061, club: "CNRPA" },
    { id: 152, position: 152, loftName: "MONIRUL LOFT", ringNumber: "25-733005-C", culture: "chekr", distance: 53.77, trappingTime: "08:57:59", totalTime: "1:12:59", second: 4379, minute: 72, velocity: 805.7131, club: "CNRPA" },
    { id: 153, position: 153, loftName: "RONY LOFT", ringNumber: "23-51055-C", culture: "piet", distance: 113.3, trappingTime: "10:20:03", totalTime: "2:35:03", second: 9303, minute: 155, velocity: 799.1388, club: "CNRPA" },
    { id: 154, position: 154, loftName: "MONIRUL LOFT", ringNumber: "25-08-C", culture: "piet", distance: 53.77, trappingTime: "08:58:59", totalTime: "1:13:59", second: 4439, minute: 73, velocity: 794.8226, club: "CNRPA" },
    { id: 155, position: 155, loftName: "MONIRUL LOFT", ringNumber: "24-08-C", culture: "piet", distance: 53.77, trappingTime: "08:58:59", totalTime: "1:13:59", second: 4439, minute: 73, velocity: 794.8226, club: "CNRPA" },
    { id: 156, position: 156, loftName: "JAHAN LOFT", ringNumber: "24-52623-C", culture: "blue", distance: 96.12, trappingTime: "09:58:34", totalTime: "2:13:34", second: 8014, minute: 133, velocity: 787.0091, club: "CNRPA" },
    { id: 157, position: 157, loftName: "SELIM LOFT", ringNumber: "25-53378H", culture: "blue", distance: 99.98, trappingTime: "10:05:54", totalTime: "2:20:54", second: 8454, minute: 140, velocity: 776.0080, club: "CNRPA" },
    { id: 158, position: 158, loftName: "MERAJUL LOFT", ringNumber: "24-750982-C", culture: "blue", distance: 53.79, trappingTime: "09:00:59", totalTime: "1:15:59", second: 4559, minute: 75, velocity: 774.1895, club: "CNRPA" },
    { id: 159, position: 159, loftName: "MERAJUL LOFT", ringNumber: "25-733009-H", culture: "blue", distance: 53.79, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 160, position: 160, loftName: "Sohidul Loft", ringNumber: "25-53061-C", culture: "piet", distance: 96.4, trappingTime: "10:03:57", totalTime: "2:18:57", second: 8337, minute: 138, velocity: 758.7218, club: "CNRPA" },
    { id: 161, position: 161, loftName: "Rajib A Samad loft", ringNumber: "24-52604-c", culture: "piet", distance: 99.67, trappingTime: "10:11:05", totalTime: "2:26:05", second: 8765, minute: 146, velocity: 746.1529, club: "CNRPA" },
    { id: 162, position: 162, loftName: "JAHAN LOFT", ringNumber: "24-52437-C", culture: "chekr", distance: 96.12, trappingTime: "10:06:32", totalTime: "2:21:32", second: 8492, minute: 141, velocity: 742.7097, club: "CNRPA" },
    { id: 163, position: 163, loftName: "ALPO ARSALAN LOFT", ringNumber: "26-733114-C", culture: "chekr", distance: 53.62, trappingTime: "09:03:59", totalTime: "1:18:59", second: 4739, minute: 78, velocity: 742.4298, club: "CNRPA" },
    { id: 164, position: 164, loftName: "MASUD LOFT", ringNumber: "24-52801-H", culture: "grizzel", distance: 111.66, trappingTime: "10:32:05", totalTime: "2:47:05", second: 10025, minute: 167, velocity: 730.8505, club: "CNRPA" },
    { id: 165, position: 165, loftName: "TAJIMUL LOFT", ringNumber: "24-52774-H", culture: "mily", distance: 102.29, trappingTime: "10:21:59", totalTime: "2:36:59", second: 9419, minute: 156, velocity: 712.5965, club: "CNRPA" },
    { id: 166, position: 166, loftName: "NILOY LOFT", ringNumber: "22-3382-H", culture: "white", distance: 69.2, trappingTime: "09:32:02", totalTime: "1:47:02", second: 6422, minute: 107, velocity: 707.0516, club: "CNRPA" },
    { id: 167, position: 167, loftName: "NILOY LOFT", ringNumber: "24-52508-C", culture: "piet", distance: 69.2, trappingTime: "09:33:08", totalTime: "1:48:08", second: 6488, minute: 108, velocity: 699.8590, club: "CNRPA" },
    { id: 168, position: 168, loftName: "NILOY LOFT", ringNumber: "22-2283-C", culture: "chekr", distance: 69.2, trappingTime: "09:34:07", totalTime: "1:49:07", second: 6547, minute: 109, velocity: 693.5521, club: "CNRPA" },
    { id: 169, position: 169, loftName: "JAHAN LOFT", ringNumber: "25-43-H", culture: "blue", distance: 96.12, trappingTime: "10:19:07", totalTime: "2:34:07", second: 9247, minute: 154, velocity: 682.0689, club: "CNRPA" },
    { id: 170, position: 170, loftName: "JAHAN LOFT", ringNumber: "25-30-H", culture: "blue", distance: 96.12, trappingTime: "10:19:31", totalTime: "2:34:31", second: 9271, minute: 154, velocity: 680.3032, club: "CNRPA" },
    { id: 171, position: 171, loftName: "RONY LOFT", ringNumber: "25-53265-H", culture: "rchek", distance: 113.3, trappingTime: "10:47:37", totalTime: "3:02:37", second: 10957, minute: 182, velocity: 678.5058, club: "CNRPA" },
    { id: 172, position: 172, loftName: "Rajib A Samad loft", ringNumber: "25-53125-C", culture: "rchek", distance: 99.67, trappingTime: "10:26:51", totalTime: "2:41:51", second: 9711, minute: 161, velocity: 673.4662, club: "CNRPA" },
    { id: 173, position: 173, loftName: "NILOY LOFT", ringNumber: "21-038-C", culture: "mily", distance: 69.2, trappingTime: "09:37:33", totalTime: "1:52:33", second: 6753, minute: 112, velocity: 672.3953, club: "CNRPA" },
    { id: 174, position: 174, loftName: "JAHAN LOFT", ringNumber: "25-29-H", culture: "blue", distance: 96.12, trappingTime: "10:21:43", totalTime: "2:36:43", second: 9403, minute: 156, velocity: 670.7530, club: "CNRPA" },
    { id: 175, position: 175, loftName: "ALPO ARSALAN LOFT", ringNumber: "25-38-C", culture: "blue", distance: 53.62, trappingTime: "09:12:59", totalTime: "1:27:59", second: 5279, minute: 87, velocity: 666.4851, club: "CNRPA" },
    { id: 176, position: 176, loftName: "MERAJUL LOFT", ringNumber: "25-733066-H", culture: "grizzel", distance: 53.79, trappingTime: "09:16:59", totalTime: "1:31:59", second: 5519, minute: 91, velocity: 639.5234, club: "CNRPA" },
    { id: 177, position: 177, loftName: "RONY LOFT", ringNumber: "53059-H", culture: "chekr", distance: 113.3, trappingTime: "11:00:19", totalTime: "3:15:19", second: 11719, minute: 195, velocity: 634.3876, club: "CNRPA" },
    { id: 178, position: 178, loftName: "NILOY LOFT", ringNumber: "23-51163-H", culture: "chekr", distance: 69.2, trappingTime: "09:44:56", totalTime: "1:59:56", second: 7196, minute: 119, velocity: 631.0013, club: "CNRPA" },
    { id: 179, position: 179, loftName: "ARIYAN LOFT", ringNumber: "25-53166-C", culture: "blue", distance: 106.43, trappingTime: "10:53:33", totalTime: "3:08:33", second: 11313, minute: 188, velocity: 617.3075, club: "CNRPA" },
    { id: 180, position: 180, loftName: "JAHAN LOFT", ringNumber: "25-53045-H", culture: "chekr", distance: 96.12, trappingTime: "10:35:56", totalTime: "2:50:56", second: 10256, minute: 170, velocity: 614.9659, club: "CNRPA" },
    { id: 181, position: 181, loftName: "RUBEL LOFT", ringNumber: "23-51188-H", culture: "piet", distance: 102.16, trappingTime: "10:53:26", totalTime: "3:08:26", second: 11306, minute: 188, velocity: 592.9079, club: "CNRPA" },
    { id: 182, position: 182, loftName: "Rajib A Samad loft", ringNumber: "25-53123-H", culture: "chekr", distance: 99.67, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 183, position: 183, loftName: "RONY LOFT", ringNumber: "24-52693-C", culture: "mily", distance: 113.3, trappingTime: "11:17:39", totalTime: "3:32:39", second: 12759, minute: 212, velocity: 582.6780, club: "CNRPA" },
    { id: 184, position: 184, loftName: "NILOY LOFT", ringNumber: "24-52510-C", culture: "blue", distance: 69.2, trappingTime: "09:57:01", totalTime: "2:12:01", second: 7921, minute: 132, velocity: 573.2465, club: "CNRPA" },
    { id: 185, position: 185, loftName: "RUBEL LOFT", ringNumber: "25-53184-H", culture: "chekr", distance: 102.16, trappingTime: "11:06:55", totalTime: "3:21:55", second: 12115, minute: 201, velocity: 553.3154, club: "CNRPA" },
    { id: 186, position: 186, loftName: "SELIM LOFT", ringNumber: "25-53353H", culture: "mily", distance: 99.58, trappingTime: "11:14:36", totalTime: "3:29:36", second: 12576, minute: 209, velocity: 519.5710, club: "CNRPA" },
    { id: 187, position: 187, loftName: "JAHAN LOFT", ringNumber: "25-53050-C", culture: "chekr", distance: 96.12, trappingTime: "11:08:42", totalTime: "3:23:42", second: 12222, minute: 203, velocity: 516.0441, club: "CNRPA" },
    { id: 188, position: 188, loftName: "Rajib A Samad loft", ringNumber: "25-53150-C", culture: "chekr", distance: 99.67, trappingTime: "11:22:01", totalTime: "3:37:01", second: 13021, minute: 217, velocity: 502.2679, club: "CNRPA" },
    { id: 189, position: 189, loftName: "TAJIMUL LOFT", ringNumber: "25-53048-H", culture: "grizzel", distance: 102.29, trappingTime: "11:29:59", totalTime: "3:44:59", second: 13499, minute: 224, velocity: 497.2181, club: "CNRPA" },
    { id: 190, position: 190, loftName: "NILOY LOFT", ringNumber: "24-52880-H", culture: "chekr", distance: 69.2, trappingTime: "10:19:35", totalTime: "2:34:35", second: 9275, minute: 154, velocity: 489.5618, club: "CNRPA" },
    { id: 191, position: 191, loftName: "TAJIMUL LOFT", ringNumber: "25-53193-C", culture: "chekr", distance: 102.29, trappingTime: "11:59:59", totalTime: "4:14:59", second: 15299, minute: 254, velocity: 438.7180, club: "CNRPA" },
    { id: 192, position: 192, loftName: "SELIM LOFT", ringNumber: "24-52828H", culture: "white", distance: 99.58, trappingTime: "11:58:01", totalTime: "4:13:01", second: 15181, minute: 253, velocity: 430.4147, club: "CNRPA" },
    { id: 193, position: 193, loftName: "JAHAN LOFT", ringNumber: "25-52-H", culture: "grizzel", distance: 96.12, trappingTime: "11:56:11", totalTime: "4:11:11", second: 15071, minute: 251, velocity: 418.4918, club: "CNRPA" },
    { id: 194, position: 194, loftName: "ARIYAN LOFT", ringNumber: "25-53263-H", culture: "chekr", distance: 106.43, trappingTime: "13:12:03", totalTime: "5:27:03", second: 19623, minute: 327, velocity: 355.8885, club: "CNRPA" },
    { id: 195, position: 195, loftName: "JAHAN LOFT", ringNumber: "25-48-C", culture: "blue", distance: 96.12, trappingTime: "13:11:02", totalTime: "5:26:02", second: 19562, minute: 326, velocity: 322.4154, club: "CNRPA" },
    { id: 196, position: 196, loftName: "TORIQUL LOFT", ringNumber: "24-52404-H", culture: "chekr", distance: 109.42, trappingTime: "14:12:51", totalTime: "6:27:51", second: 23271, minute: 387, velocity: 308.5297, club: "CNRPA" },
    { id: 197, position: 197, loftName: "NILOY LOFT", ringNumber: "24-52764-C", culture: "piet", distance: 69.2, trappingTime: "13:06:38", totalTime: "5:21:38", second: 19298, minute: 321, velocity: 235.2931, club: "CNRPA" },
    { id: 198, position: 198, loftName: "ALPO ARSALAN LOFT", ringNumber: "26-733110-C", culture: "chekr", distance: 53.62, trappingTime: "12:10:59", totalTime: "4:25:59", second: 15959, minute: 265, velocity: 220.4634, club: "CNRPA" }
);

// Missing pigeons (199-219)
entriesData.push(
    { id: 199, position: 199, loftName: "HASAN LOFT", ringNumber: "25-53277-", culture: "chekr", distance: 100, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 200, position: 200, loftName: "SELIM LOFT", ringNumber: "24-52321C", culture: "blue", distance: 99.58, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 201, position: 201, loftName: "SELIM LOFT", ringNumber: "24-52888C", culture: "blue", distance: 99.58, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 202, position: 202, loftName: "HASAN LOFT", ringNumber: "25-53394-", culture: "grizzel", distance: 109.44, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 203, position: 203, loftName: "HASAN LOFT", ringNumber: "24-52776-C", culture: "mily", distance: 109.44, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 204, position: 204, loftName: "HASAN LOFT", ringNumber: "24-52235-H", culture: "grizzel", distance: 109.44, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 205, position: 205, loftName: "HASAN LOFT", ringNumber: "24-52613-", culture: "blue", distance: 109.44, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 206, position: 206, loftName: "JAHAN LOFT", ringNumber: "25-53049-H", culture: "chekr", distance: 96.12, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 207, position: 207, loftName: "JAHAN LOFT", ringNumber: "25-10-H", culture: "blue", distance: 96.12, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 208, position: 208, loftName: "MASUD LOFT", ringNumber: "24-52593-H", culture: "mily", distance: 100, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 209, position: 209, loftName: "MASUD LOFT", ringNumber: "25-53246-H", culture: "chekr", distance: 100, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 210, position: 210, loftName: "MASUD LOFT", ringNumber: "24-52600-C", culture: "blue", distance: 100, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 211, position: 211, loftName: "MASUD LOFT", ringNumber: "24-52236-C", culture: "rchek", distance: 100, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 212, position: 212, loftName: "MASUD LOFT", ringNumber: "24-514045-H", culture: "blue", distance: 100, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 213, position: 213, loftName: "MASUD LOFT", ringNumber: "24-52133-C", culture: "blue", distance: 100, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 214, position: 214, loftName: "NILOY LOFT", ringNumber: "24-52502-H", culture: "mily", distance: 100, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 215, position: 215, loftName: "RONY LOFT", ringNumber: "24-52595-C", culture: "blue", distance: 100, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 216, position: 216, loftName: "RONY LOFT", ringNumber: "24-52691-H", culture: "piet", distance: 100, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 217, position: 217, loftName: "RONY LOFT", ringNumber: "24-52694-H", culture: "blue", distance: 100, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 218, position: 218, loftName: "MERAJUL LOFT", ringNumber: "24-734344-C", culture: "grizzel", distance: 53.79, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" },
    { id: 219, position: 219, loftName: "TAJIMUL LOFT", ringNumber: "25-53236-C", culture: "chekr", distance: 102.29, trappingTime: null, totalTime: "--:--:--", second: 0, minute: 0, velocity: 0, club: "CNRPA" }
);

// Add all entries to race data
rajapurRaceData.entries = entriesData;

// Restore function
async function restoreRace() {
    const statusDiv = document.getElementById('status');
    const restoreBtn = document.getElementById('restoreBtn');
    
    try {
        restoreBtn.disabled = true;
        statusDiv.className = 'info';
        statusDiv.textContent = 'Restoring race data to Firebase...';
        statusDiv.style.display = 'block';
        
        // Add race to Firebase
        const raceId = await window.firebaseService.addRace(rajapurRaceData);
        
        statusDiv.className = 'success';
        statusDiv.textContent = `✅ Success! Race restored with ${rajapurRaceData.entries.length} entries. Race ID: ${raceId}`;
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
        
    } catch (error) {
        console.error('Error restoring race:', error);
        statusDiv.className = 'error';
        statusDiv.textContent = '❌ Error: ' + error.message;
        restoreBtn.disabled = false;
    }
}
