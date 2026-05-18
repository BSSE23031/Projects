import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: "us-east-1" });
const ddb = DynamoDBDocumentClient.from(client);

const createQuiz = async (req, res) => {
  try {
    const quiz = req.body;

    // basic validation
    if (!quiz.quizId || !quiz.teacherId || !quiz.title) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    await ddb.send(
      new PutCommand({
        TableName: "Quizzes",
        Item: quiz,
      })
    );

    return res.status(200).json({
      success: true,
      message: "Quiz created successfully",
    });
  } catch (error) {
    console.error("Create Quiz Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create quiz",
    });
  }
};

export default createQuiz;
