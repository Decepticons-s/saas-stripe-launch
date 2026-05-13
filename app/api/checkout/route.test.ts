import { afterEach, describe, expect, test, vi } from "vitest";

const createMock = vi.fn();

vi.mock("stripe", () => {
  return {
    default: vi.fn().mockImplementation(function MockStripe() {
      return {
        checkout: {
          sessions: {
            create: createMock,
          },
        },
      };
    }),
  };
});

const originalEnv = { ...process.env };

const makeRequest = (plan: string): Request => {
  const formData = new FormData();
  formData.set("plan", plan);

  return new Request("http://localhost/api/checkout", {
    method: "POST",
    body: formData,
  });
};

const setCheckoutEnv = () => {
  process.env.STRIPE_SECRET_KEY = "sk_test_mock";
  process.env.STRIPE_PLUS_PRICE_ID = "price_plus";
  process.env.STRIPE_PRO5X_PRICE_ID = "price_pro5x";
  process.env.STRIPE_PRO20X_PRICE_ID = "price_pro20x";
  process.env.STRIPE_CURSORULTRA_PRICE_ID = "price_cursorultra";
  process.env.NEXT_PUBLIC_SITE_URL = "http://localhost:3000";
};

describe("checkout POST", () => {
  afterEach(() => {
    vi.clearAllMocks();
    process.env = { ...originalEnv };
  });

  test("creates a payment Checkout session for plus", async () => {
    setCheckoutEnv();
    createMock.mockResolvedValueOnce({
      url: "https://checkout.stripe.test/plus",
    });
    const { POST } = await import("./route");

    const response = await POST(makeRequest("plus") as never);

    expect(response.status).toBe(303);
    expect(createMock).toHaveBeenCalledWith(
      expect.objectContaining({
        mode: "payment",
        line_items: [
          expect.objectContaining({
            price: "price_plus",
            quantity: 1,
          }),
        ],
        metadata: {
          brand: "soran-ai",
          plan: "plus",
        },
      }),
    );
  });

  test("creates a payment Checkout session for pro5x", async () => {
    setCheckoutEnv();
    createMock.mockResolvedValueOnce({
      url: "https://checkout.stripe.test/pro5x",
    });
    const { POST } = await import("./route");

    const response = await POST(makeRequest("pro5x") as never);

    expect(response.status).toBe(303);
    expect(createMock).toHaveBeenCalledWith(
      expect.objectContaining({
        mode: "payment",
        line_items: [
          expect.objectContaining({
            price: "price_pro5x",
            quantity: 1,
          }),
        ],
        metadata: {
          brand: "soran-ai",
          plan: "pro5x",
        },
      }),
    );
  });

  test("creates a payment Checkout session for pro20x", async () => {
    setCheckoutEnv();
    createMock.mockResolvedValueOnce({
      url: "https://checkout.stripe.test/pro20x",
    });
    const { POST } = await import("./route");

    const response = await POST(makeRequest("pro20x") as never);

    expect(response.status).toBe(303);
    expect(createMock).toHaveBeenCalledWith(
      expect.objectContaining({
        mode: "payment",
        line_items: [
          expect.objectContaining({
            price: "price_pro20x",
            quantity: 1,
          }),
        ],
        metadata: {
          brand: "soran-ai",
          plan: "pro20x",
        },
      }),
    );
  });

  test("creates a payment Checkout session for cursorultra", async () => {
    setCheckoutEnv();
    createMock.mockResolvedValueOnce({
      url: "https://checkout.stripe.test/cursorultra",
    });
    const { POST } = await import("./route");

    const response = await POST(makeRequest("cursorultra") as never);

    expect(response.status).toBe(303);
    expect(createMock).toHaveBeenCalledWith(
      expect.objectContaining({
        mode: "payment",
        line_items: [
          expect.objectContaining({
            price: "price_cursorultra",
            quantity: 1,
          }),
        ],
        metadata: {
          brand: "soran-ai",
          plan: "cursorultra",
        },
      }),
    );
  });

  test("rejects unknown plans before calling Stripe", async () => {
    setCheckoutEnv();
    const { POST } = await import("./route");

    const response = await POST(makeRequest("unknown") as never);

    await expect(response.json()).resolves.toEqual({
      error: "请选择有效的套餐。",
    });
    expect(response.status).toBe(400);
    expect(createMock).not.toHaveBeenCalled();
  });
});
