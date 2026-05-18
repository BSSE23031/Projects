import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  ScanCommand,
} from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: "us-east-1" });
const ddb = DynamoDBDocumentClient.from(client);

const submitExam = async (req, res) => {
  try {
    const { examId, studentId, answers } = req.body;

    // 🔒 prevent re-attempt
    const existing = await ddb.send(
      new ScanCommand({
        TableName: "Results",
        FilterExpression: "examId = :e AND studentId = :s AND #t = :type",
        ExpressionAttributeNames: { "#t": "type" },
        ExpressionAttributeValues: {
          ":e": examId,
          ":s": studentId,
          ":type": "subjective",
        },
      })
    );

    if (existing.Items.length > 0) {
      return res.status(403).json({ message: "Exam already attempted" });
    }

    // 📘 get exam
    const examData = await ddb.send(
      new GetCommand({
        TableName: "Exams",
        Key: { examId },
      })
    );

    const exam = examData.Item;

    let obtainedMarks = 0;
    let totalMarks = 0;

    exam.questions.forEach((q) => {
      totalMarks += q.marks;

      const ans = answers.find((a) => a.questionId === q.questionId);
      if (!ans) return;

      let matched = 0;
      q.keywords.forEach((k) => {
        if (ans.answer.toLowerCase().includes(k.toLowerCase())) {
          matched++;
        }
      });

      obtainedMarks += Math.round((matched / q.keywords.length) * q.marks);
    });

    // 💾 save result
    await ddb.send(
      new PutCommand({
        TableName: "Results",
        Item: {
          resultId: `RES_${Date.now()}`,
          examId,
          studentId,
          obtainedMarks,
          totalMarks,
          type: "subjective",
          submittedAt: new Date().toISOString(),
        },
      })
    );

    return res.status(200).json({
      success: true,
      obtainedMarks,
      totalMarks,
    });
  } catch (err) {
    console.error("submitExam error:", err);
    return res.status(500).json({ message: "Submit failed" });
  }
};

export default submitExam;
