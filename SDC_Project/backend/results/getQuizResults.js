import { ScanCommand } from "@aws-sdk/lib-dynamodb";
import { ddb } from "../db.js";

const getStudentQuizResults = async (req, res) => {
  try {
    const studentId = req.query.studentId;

    if (!studentId) {
      return res.status(400).json({ message: "studentId required" });
    }

    const data = await ddb.send(
      new ScanCommand({
        TableName: "Results",
        FilterExpression: "studentId = :sid AND #t = :quizType",
        ExpressionAttributeNames: {
          "#t": "type",
        },
        ExpressionAttributeValues: {
          ":sid": studentId,
          ":quizType": "quiz",
        },
      })
    );

    return res.status(200).json(data.Items || []);
  } catch (error) {
    console.error("getStudentQuizResults error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export default getStudentQuizResults;
