const { DynamoDBClient, PutItemCommand } = require("@aws-sdk/client-dynamodb");
const { marshall } = require("@aws-sdk/util-dynamodb");
const { v4: uuidv4 } = require('uuid');

exports.handler = async (event) => {
  const body = JSON.parse(event.body);
  const { name, email, phone, message, partner_locator } = body;

  if (!name || !email || !message) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: "Missing required fields: name, email, message" }),
    };
  }

  const client = new DynamoDBClient({ region: process.env.AWS_REGION });
  const command = new PutItemCommand({
    TableName: "contact-form-submissions",
    Item: marshall({
      id: uuidv4(),
      name,
      email,
      phone: phone || "",
      message,
      partner_locator: partner_locator || "",
      timestamp: new Date().toISOString(),
    }),
  });

  try {
    await client.send(command);
    return {
      statusCode: 200,
      headers: {
          "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ message: "Contact form submitted successfully!" }),
    };
  } catch (error) {
    console.error("Error writing to DynamoDB:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Error submitting contact form." }),
    };
  }
};
