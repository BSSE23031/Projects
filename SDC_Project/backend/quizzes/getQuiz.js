import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: "us-east-1" });
const ddb = DynamoDBDocumentClient.from(client);

const getQuiz = async (req, res) => {
  try {
    const quizId = req.query.quizId;

    if (!quizId) {
      return res.status(400).json({ message: "quizId required" });
    }

    const data = await ddb.send(
      new GetCommand({
        TableName: "Quizzes",
        Key: { quizId },
      })
    );

    if (!data.Item) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    const quiz = data.Item;

    // ❌ Remove correct answers
    const safeQuiz = {
      quizId: quiz.quizId,
      title: quiz.title,
      time: quiz.time,
      questions: quiz.questions.map((q) => ({
        question: q.question,
        options: q.options,
      })),
    };

    return res.status(200).json(safeQuiz);
  } catch (err) {
    console.error("getQuiz Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

export default getQuiz;
