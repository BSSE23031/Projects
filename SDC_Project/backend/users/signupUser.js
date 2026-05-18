import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: "us-east-1" });
const ddb = DynamoDBDocumentClient.from(client);

const signup = async (req, res) => {
  try {
    console.log("REQ BODY:", req.body);

    const body = req.body;

    if (!body.email || !body.password || !body.role || !body.name) {
      return res.status(400).json({
        message: "Missing required fields",
      });
    }

    // ✅ BACKEND GENERATED USER ID
    const userId = (body.role === "student" ? "STD_" : "TCH_") + Date.now();

    const userItem = {
      userId,
      name: body.name,
      email: body.email,
      password: body.password,
      role: body.role,
      createdAt: new Date().toISOString(),
    };

    if (body.role === "student") {
      userItem.rollNo = body.rollNo;
      userItem.batch = body.batch;
      userItem.section = body.section;
    } else {
      userItem.rollNo = null;
      userItem.batch = null;
      userItem.section = null;
    }

    await ddb.send(
      new PutCommand({
        TableName: "Users",
        Item: userItem,
      })
    );

    return res.status(200).json({
      message: "User registered successfully",
      userId,
    });
  } catch (error) {
    console.error("Signup Error:", error);
    return res.status(500).json({
      message: "Signup failed",
      error: error.message,
    });
  }
};

export default signup;
