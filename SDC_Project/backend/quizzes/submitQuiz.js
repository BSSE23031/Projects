import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  ScanCommand,
} from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: "us-east-1" });
const ddb = DynamoDBDocumentClient.from(client);

const submitQuiz = async (req, res) => {
  try {
    const { quizId, studentId, answers } = req.body;

    if (!quizId || !studentId || !answers) {
      return res.status(400).json({ message: "Missing fields" });
    }

    // 🚫 Prevent re-attempt
    const existing = await ddb.send(
      new ScanCommand({
        TableName: "Results",
        FilterExpression: "quizId = :q AND studentId = :s AND #t = :type",
        ExpressionAttributeNames: { "#t": "type" },
        ExpressionAttributeValues: {
          ":q": quizId,
          ":s": studentId,
          ":type": "quiz",
        },
      })
    );

    if (existing.Items.length > 0) {
      return res.status(403).json({ message: "Quiz already attempted" });
    }

    // 📘 Get quiz
    const quizData = await ddb.send(
      new GetCommand({
        TableName: "Quizzes",
        Key: { quizId },
      })
    );

    const quiz = quizData.Item;

    let obtainedMarks = 0;
    const totalMarks = quiz.questions.length;

    quiz.questions.forEach((q, i) => {
      const ans = answers.find((a) => a.questionIndex === i);
      if (ans && ans.selectedOption === q.correct) {
        obtainedMarks++;
      }
    });

    // 💾 Save result
    await ddb.send(
      new PutCommand({
        TableName: "Results",
        Item: {
          resultId: `RES_${Date.now()}`,
          studentId,
          quizId,
          quizTitle: quiz.title,
          obtainedMarks,
          totalMarks,
          type: "quiz",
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
    console.error("Submit Quiz Error:", err);
    return res.status(500).json({ message: "Submit failed" });
  }
};

export default submitQuiz;
