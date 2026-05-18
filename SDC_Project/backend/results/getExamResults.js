import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: "us-east-1" });
const ddb = DynamoDBDocumentClient.from(client);

const getStudentSubjectiveResults = async (req, res) => {
  try {
    const studentId = req.query.studentId;

    if (!studentId) {
      return res.status(400).json({ message: "studentId required" });
    }

    const data = await ddb.send(
      new ScanCommand({
        TableName: "Results",
        FilterExpression: "studentId = :sid AND #t = :type",
        ExpressionAttributeNames: {
          "#t": "type",
        },
        ExpressionAttributeValues: {
          ":sid": studentId,
          ":type": "subjective",
        },
      })
    );

    return res.status(200).json(data.Items || []);
  } catch (err) {
    console.error("getStudentSubjectiveResults error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

export default getStudentSubjectiveResults;
