import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: "us-east-1" });
const ddb = DynamoDBDocumentClient.from(client);

const login = async (req, res) => {
  try {
    console.log("REQ BODY:", req.body);

    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required",
      });
    }

    const result = await ddb.send(
      new ScanCommand({
        TableName: "Users",
        FilterExpression: "email = :e AND password = :p",
        ExpressionAttributeValues: {
          ":e": email,
          ":p": password,
        },
      })
    );

    if (!result.Items || result.Items.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const user = result.Items[0];

    return res.status(200).json({
      success: true,
      userId: user.userId,
      role: user.role,
      name: user.name,
    });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export default login;
