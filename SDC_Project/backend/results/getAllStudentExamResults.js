import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: "us-east-1" });
const ddb = DynamoDBDocumentClient.from(client);

const getExamResults = async (req, res) => {
  try {
    const examId = req.query.examId;

    if (!examId) {
      return res.status(400).json({ message: "examId is required" });
    }

    const data = await ddb.send(
      new ScanCommand({
        TableName: "Results",
        FilterExpression: "examId = :eid AND #t = :type",
        ExpressionAttributeNames: {
          "#t": "type",
        },
        ExpressionAttributeValues: {
          ":eid": examId,
          ":type": "subjective",
        },
      })
    );

    return res.status(200).json(data.Items || []);
  } catch (err) {
    console.error("Get Exam Results Error:", err);
    return res.status(500).json({ message: "Error fetching exam results" });
  }
};

export default getExamResults;
