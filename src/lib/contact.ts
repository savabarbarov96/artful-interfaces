interface ContactSubmission {
  name: string;
  email: string;
  phone: string;
  message: string;
  service?: string;
}

export async function submitContact(submission: ContactSubmission) {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(submission),
  });

  if (!response.ok || (await response.json()).success !== true) {
    throw new Error("Contact submission failed");
  }
}
