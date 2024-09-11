// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";
type Data = {
  name: string;
  emailId: string;
  subject: string;
  message: string;
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<any>
) {
  try {
    sendEmail(
      req.body.name,
      req.body.emailId,
      req.body.subject,
      req.body.message
    );
    res.status(200).json({ message: "Success" });
  } catch (error) {
    res.status(401).json({ message: "Failed" });
  }
}
const sendEmail = (
  name: string,
  emailId: string,
  subject: string,
  message: string
) => {
  var transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "balasubramaniamb017@gmail.com",
      pass: "pois umnk aksr gsen",
    },
  });

  var mailOptions = {
    from: emailId,
    to: "balasubramaniamb017@gmail.com",
    subject: name +": "+ subject ,
    text: message + "   Regards, "+name+" | "+emailId,
  };

  transporter.sendMail(mailOptions, function (error, info) {
    if (error) {
      console.log(error);
    } else {
      console.log("Email sent: " + info.response);
    }
  });
};
