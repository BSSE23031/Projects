import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  GetCommand,
  ScanCommand,
} from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: "us-east-1" });
const ddb = DynamoDBDocumentClient.from(client);

const getAvailableExams = async (req, res) => {
  try {
    const studentId = req.query.studentId;

    if (!studentId) {
      return res.status(400).json({ message: "studentId required" });
    }

    // 1️⃣ get student
    const studentRes = await ddb.send(
      new GetCommand({
        TableName: "Users",
        Key: { userId: studentId },
      })
    );

    if (!studentRes.Item) {
      return res.status(404).json({ message: "Student not found" });
    }

    const batch = String(studentRes.Item.batch).trim();
    const section = String(studentRes.Item.section).trim();
    const studentClass = `${batch}-${section}`;

    // 2️⃣ get all exams
    const examsRes = await ddb.send(
      new ScanCommand({
        TableName: "Exams",
      })
    );

    // 3️⃣ manual filter
    const availableExams = (examsRes.Items || []).filter(
      (exam) => exam.class && exam.class.trim() === studentClass
    );

    return res.status(200).json(availableExams);
  } catch (err) {
    console.error("getAvailableExams Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

export default getAvailableExams;
