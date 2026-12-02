function validate(data) {
  const required = [
    "name",
    "email",
    "phone",
    "message",
    "contactMethod",
    "inquiryType"
  ];

  if (!required.every((key) => data[key]?.trim())) {
    return "All required fields must be completed.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return "Enter a valid email address.";
  }

  if (!/^\d{10}$/.test(data.phone)) {
    return "The phone number must contain exactly 10 digits.";
  }

  if (!["Email", "Phone", "Both"].includes(data.contactMethod)) {
    return "Select a valid contact method.";
  }

  if (!["General Inquiry", "Support Request", "Feedback"].includes(data.inquiryType)) {
    return "Select a valid inquiry type.";
  }

  return null;
}

export async function onRequestPost({ request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  const error = validate(data);

  if (error) {
    return Response.json(
      { ok: false, message: error },
      { status: 400 }
    );
  }

  return Response.json({
    ok: true,
    message: "Your message was received successfully through POST."
  });
}
