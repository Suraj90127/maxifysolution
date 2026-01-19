const Subscription = require("../models/Subscription");
const { sendGeneralEmail } = require("./emailService");

exports.sendToSubscribers = async ({ subject, message }) => {
  try {
    const subscribers = await Subscription.find();

    if (!subscribers.length) return;

    for (let sub of subscribers) {
      await sendGeneralEmail({
        email: sub.email,
        subject,
        message
      });
    }

  } catch (err) {
    console.log("Subscriber Email Error:", err);
  }
};
