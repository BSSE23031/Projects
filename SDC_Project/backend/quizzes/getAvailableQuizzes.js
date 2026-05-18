import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  GetCommand,
  ScanCommand,
} from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: "us-east-1" });
const ddb = DynamoDBDocumentClient.from(client);

const getAvailableQuizzes = async (req, res) => {
  try {
    const studentId = req.query.studentId;

    if (!studentId) {
      return res.status(400).json({ message: "studentId required" });
    }

    // 1️⃣ Get student
    const studentData = await ddb.send(
      new GetCommand({
        TableName: "Users",
        Key: { userId: studentId },
      })
    );

    if (!studentData.Item) {
      return res.status(404).json({ message: "Student not found" });
    }

    const { batch, section } = studentData.Item;

    // 2️⃣ Get quizzes for same batch + section
    const quizzesData = await ddb.send(
      new ScanCommand({
        TableName: "Quizzes",
        FilterExpression: "#b = :b AND #s = :s",
        ExpressionAttributeNames: {
          "#b": "batch",
          "#s": "section",
        },
        ExpressionAttributeValues: {
          ":b": batch,
          ":s": section,
        },
      })
    );

    // 3️⃣ Get attempted quizzes
    const resultsData = await ddb.send(
      new ScanCommand({
        TableName: "Results",
        FilterExpression: "studentId = :sid AND #t = :type",
        ExpressionAttributeNames: {
          "#t": "type",
        },
        ExpressionAttributeValues: {
          ":sid": studentId,
          ":type": "quiz",
        },
      })
    );

    const attemptedQuizIds = new Set(
      (resultsData.Items || []).map((r) => r.quizId)
    );

    // 4️⃣ Remove attempted quizzes
    const availableQuizzes = (quizzesData.Items || []).filter(
      (q) => !attemptedQuizIds.has(q.quizId)
    );

    return res.status(200).json(availableQuizzes);
  } catch (error) {
    console.error("getAvailableQuizzes Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export default getAvailableQuizzes;
