import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: "us-east-1" });
const ddb = DynamoDBDocumentClient.from(client);

const getTeacherQuizzes = async (req, res) => {
  try {
    const teacherId = req.query.teacherId;

    if (!teacherId) {
      return res.status(400).json({ message: "teacherId required" });
    }

    const data = await ddb.send(
      new ScanCommand({
        TableName: "Quizzes",
        FilterExpression: "teacherId = :tid",
        ExpressionAttributeValues: {
          ":tid": teacherId,
        },
      })
    );

    return res.status(200).json(data.Items || []);
  } catch (error) {
    console.error("Get Teacher Quizzes Error:", error);
    return res.status(500).json({ message: "Failed to fetch quizzes" });
  }
};

export default getTeacherQuizzes;
