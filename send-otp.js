exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ return: false, message: "Method Not Allowed" }) };
  }

  try {
    const { mobile, otp } = JSON.parse(event.body || "{}");
    const apiKey = process.env.FAST2SMS_API_KEY || "Dhkny628GWgzYpTGhKQoQFdFBJ3xKY5JhiCOVOSuQINOzTtWfna0fXEpxwPvj9FArSqCw1TyiZIbOvE1";

    let response = await fetch("https://www.fast2sms.com/dev/bulkV2", {
      method: "POST",
      headers: {
        "authorization": apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        route: "otp",
        variables_values: otp,
        numbers: mobile
      })
    });
    let data = await response.json();

    if (data.return === true) {
      return { statusCode: 200, body: JSON.stringify(data) };
    }

    let qRes = await fetch("https://www.fast2sms.com/dev/bulkV2", {
      method: "POST",
      headers: {
        "authorization": apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        route: "q",
        message: `Live Ahmedabad News Verification OTP is ${otp}.`,
        flash: 0,
        numbers: mobile
      })
    });
    let qData = await qRes.json();

    return {
      statusCode: 200,
      body: JSON.stringify(qData)
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ return: false, message: err.message })
    };
  }
};
