import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: "us-east-1" });
const ddb = DynamoDBDocumentClient.from(client);

const getTeacherExams = async (req, res) => {
  try {
    const teacherId = req.query.teacherId;

    if (!teacherId) {
      return res.status(400).json({ message: "teacherId required" });
    }

    const data = await ddb.send(
      new ScanCommand({
        TableName: "Exams",
        FilterExpression: "teacherId = :tid",
        ExpressionAttributeValues: {
          ":tid": teacherId,
        },
      })
    );

    return res.status(200).json(data.Items || []);
  } catch (err) {
    console.error("getTeacherExams error:", err);
    return res.status(500).json({ message: "Error fetching exams" });
  }
};

export default getTeacherExams;
