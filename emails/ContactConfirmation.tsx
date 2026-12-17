import { Section, Text } from "@react-email/components";
import * as React from "react";
import { PHONE_CALL, PHONE_WHATSAPP, CALLS_ENABLED } from "@/config/site";
import { EmailLayout, emailStyles } from "./components/EmailLayout";

export type ContactConfirmationProps = {
  firstName: string;
  message: string;
};

export default function ContactConfirmation({ firstName, message }: ContactConfirmationProps) {
  return (
    <EmailLayout preview="We got your message — we'll reply shortly">
      <Text style={emailStyles.paragraph}>Hi {firstName || "there"},</Text>

      <Text style={emailStyles.paragraph}>
        Thanks for getting in touch! We have received your message and will usually get back to
        you within minutes. If your query is urgent,{" "}
        {CALLS_ENABLED ? `call us on ${PHONE_CALL.display} or ` : ""}message us on WhatsApp at{" "}
        {PHONE_WHATSAPP.display}.
      </Text>

      <Section style={emailStyles.summaryBox}>
        <Text style={emailStyles.summaryHeading}>Your message:</Text>
        <Text
          style={{
            color: "#1a1a1a",
            fontSize: "14px",
            lineHeight: 1.6,
            margin: 0,
            whiteSpace: "pre-wrap",
          }}
        >
          {message || "—"}
        </Text>
      </Section>

      <Text style={emailStyles.signOff}>
        Talk soon,
        <br />
        Shan
        <br />
        Photo Booth Hire Swansea
      </Text>
    </EmailLayout>
  );
}
