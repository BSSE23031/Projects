import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: "us-east-1" });
const ddb = DynamoDBDocumentClient.from(client);

const getExam = async (req, res) => {
  try {
    const examId = req.query.examId;

    if (!examId) {
      return res.status(400).json({ message: "examId required" });
    }

    const data = await ddb.send(
      new GetCommand({
        TableName: "Exams",
        Key: { examId },
      })
    );

    if (!data.Item) {
      return res.status(404).json({ message: "Exam not found" });
    }

    return res.status(200).json(data.Item);
  } catch (err) {
    console.error("getExam error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

export default getExam;
