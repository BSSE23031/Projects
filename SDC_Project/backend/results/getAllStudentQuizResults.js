import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: "us-east-1" });
const ddb = DynamoDBDocumentClient.from(client);

const getQuizResults = async (req, res) => {
  try {
    const quizId = req.query.quizId;

    if (!quizId) {
      return res.status(400).json({ message: "quizId required" });
    }

    const data = await ddb.send(
      new ScanCommand({
        TableName: "Results",
        FilterExpression: "quizId = :qid",
        ExpressionAttributeValues: {
          ":qid": quizId,
        },
      })
    );

    return res.status(200).json(data.Items || []);
  } catch (err) {
    console.error("Quiz Results Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

export default getQuizResults;
