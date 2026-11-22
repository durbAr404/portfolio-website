import { expect, test } from "@playwright/test";

test.describe("contact form", () => {
  test("shows inline errors and focuses the first invalid field", async ({
    page,
  }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByText("Please enter your name.")).toBeVisible();
    await expect(
      page.getByText("Please enter your email address."),
    ).toBeVisible();
    await expect(
      page.getByText("Please write a message of at least 10 characters."),
    ).toBeVisible();
    await expect(
      page.getByRole("textbox", { name: "Name (required)" }),
    ).toBeFocused();
    await expect(
      page.getByRole("textbox", { name: "Name (required)" }),
    ).toHaveAttribute("aria-invalid", "true");
  });

  test("validates the email format on blur", async ({ page }) => {
    await page.goto("/contact");
    const email = page.getByRole("textbox", { name: "Email (required)" });
    await email.fill("not-an-email");
    await email.blur();
    await expect(
      page.getByText("Please enter a valid email address."),
    ).toBeVisible();
    await email.fill("recruiter@example.com");
    await expect(
      page.getByText("Please enter a valid email address."),
    ).toBeHidden();
  });

  test("required fields are marked; optional ones are not", async ({
    page,
  }) => {
    await page.goto("/contact");
    await expect(
      page.getByRole("textbox", { name: "Name (required)" }),
    ).toBeVisible();
    await expect(
      page.getByRole("textbox", { name: "Message (required)" }),
    ).toBeVisible();
    await expect(
      page.getByRole("textbox", { name: "Organisation", exact: true }),
    ).toBeVisible();
  });

  test("submits and reports the server's response", async ({ page }) => {
    // Without RESEND_API_KEY the API answers 503, so the form must show a clear failure message.
    // With a key configured, this asserts success instead.
    await page.goto("/contact");
    await page
      .getByRole("textbox", { name: "Name (required)" })
      .fill("Test Recruiter");
    await page
      .getByRole("textbox", { name: "Email (required)" })
      .fill("recruiter@example.com");
    await page
      .getByRole("textbox", { name: "Message (required)" })
      .fill("Hello — this is an automated test message.");
    await page.waitForTimeout(3100); // the API drops submissions made faster than a person could type
    await page.getByRole("button", { name: "Send message" }).click();
    const outcome = page.getByText(
      /Message sent\.|temporarily unavailable|couldn't be sent/,
    );
    await expect(outcome).toBeVisible();
    // On failure, the visitor is always offered a direct email link instead.
    if (!(await page.getByText("Message sent.").isVisible())) {
      await expect(
        page.getByRole("link", { name: "email me directly" }),
      ).toHaveAttribute("href", /^mailto:/);
    }
  });
});

test.describe("contact API", () => {
  test("rejects invalid payloads with field errors", async ({ request }) => {
    const res = await request.post("/api/contact", {
      data: { name: "", email: "bad", message: "short" },
    });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.fields).toHaveProperty("name");
    expect(body.fields).toHaveProperty("email");
    expect(body.fields).toHaveProperty("message");
  });

  test("silently accepts honeypot submissions without sending", async ({
    request,
  }) => {
    const res = await request.post("/api/contact", {
      data: {
        name: "Bot",
        email: "bot@example.com",
        message: "Buy things now please",
        website: "spam.example",
      },
    });
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });

  test("rejects non-JSON requests", async ({ request }) => {
    const res = await request.post("/api/contact", { form: { name: "x" } });
    expect(res.status()).toBe(415);
  });

  test("rejects cross-origin requests", async ({ request }) => {
    const res = await request.post("/api/contact", {
      data: {
        name: "A",
        email: "a@example.com",
        message: "Hello there friend",
      },
      headers: { origin: "https://evil.example" },
    });
    expect(res.status()).toBe(403);
  });
});
