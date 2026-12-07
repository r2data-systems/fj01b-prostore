import { Resend } from "resend";
import { SENDER_EMAIL, APP_NAME } from "@/lib/constants";
import { Order } from "@/types";

//require('dotenv').config(); -- replace with import equivalent
import dotenv from "dotenv";
dotenv.config();

import PurchaseReceiptEmail from "./purchase-receipt";

const resend = new Resend(process.env.RESEND_API_KEY as string);

console.log("RESEND DEBUG: Starting email");

console.log("RESEND DEBUG: API key configured:",
  !!process.env.RESEND_API_KEY
);

console.log("RESEND DEBUG: Sender:",
  process.env.SENDER_EMAIL
);

export const sendPurchaseReceipt = async ({order}: {order: Order}) => {
	console.log("RESEND DEBUG: Order User E-Mail:",
		order.user.email
	);

	const { data, error } = await resend.emails.send({
		from: `${APP_NAME} <${SENDER_EMAIL}>`,
		to: order.user.email,
		subject: `Order Confirmation ${order.id}`,
		react: <PurchaseReceiptEmail order={order}/>
	});

	console.log("RESEND DEBUG: Result:", {
		emailId: data?.id,
		error: error
	});
};