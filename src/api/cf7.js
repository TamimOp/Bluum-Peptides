// Contact Form 7 REST API client.
//
// CF7 exposes every form at:
//   POST /wp-json/contact-form-7/v1/contact-forms/{FORM_ID}/feedback
// Body must be multipart/form-data with field names matching the CF7 form.
//
// 👉 Replace these IDs with the ones from your WP Admin → Contact → Contact Forms.
export const CF7_FORM_IDS = {
  contact: 11456,
  newsletter: 13846,
};

const submitCF7 = async (formId, fields) => {
  const body = new FormData();
  Object.entries(fields).forEach(([k, v]) => body.append(k, v ?? ""));

  // CF7 meta fields — the rendered form embeds these as hidden inputs.
  // Submitting headlessly we must include them or CF7 rejects with
  // "There is no valid unit tag."
  body.append("_wpcf7", String(formId));
  body.append("_wpcf7_version", "5.9");
  body.append("_wpcf7_locale", "en_US");
  body.append("_wpcf7_unit_tag", `wpcf7-f${formId}-o1`);
  body.append("_wpcf7_container_post", "0");
  body.append("_wpcf7_posted_data_hash", "");

  const res = await fetch(
    `/wp-json/contact-form-7/v1/contact-forms/${formId}/feedback`,
    { method: "POST", body },
  );

  const data = await res.json().catch(() => ({}));

  // CF7 always returns 200; success is signalled by data.status
  // Possible statuses: mail_sent, mail_failed, validation_failed, spam, aborted
  if (data.status !== "mail_sent") {
    const msg =
      data.message ||
      (data.invalid_fields?.[0]?.message ?? "Submission failed");
    throw new Error(msg);
  }
  return data;
};

export const submitContactForm = ({ name, email, message }) =>
  submitCF7(CF7_FORM_IDS.contact, {
    "your-name": name,
    "your-email": email,
    "your-message": message,
  });

export const subscribeNewsletter = (email) =>
  submitCF7(CF7_FORM_IDS.newsletter, {
    "your-email": email,
  });
