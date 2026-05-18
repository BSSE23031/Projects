import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: "us-east-1" });
const ddb = DynamoDBDocumentClient.from(client);

const createExam = async (req, res) => {
  try {
    const exam = req.body;

    if (!exam.examId || !exam.teacherId || !exam.title) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    await ddb.send(
      new PutCommand({
        TableName: "Exams",
        Item: exam,
      })
    );

    return res.status(200).json({
      success: true,
      message: "Exam created successfully",
    });
  } catch (error) {
    console.error("Create Exam Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create exam",
    });
  }
};

export default createExam;
