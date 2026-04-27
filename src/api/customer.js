// Customer API mock layer.

export const loginCustomer = async (email, password) => {
  // Mock login
  console.log("Login attempt:", email);
  return {
    customerAccessToken: {
      accessToken: `mock-token-${Date.now()}`,
      expiresAt: new Date(Date.now() + 86400000).toISOString(),
    },
    customer: {
      id: "mock-customer-1",
      email,
      firstName: "Research",
      lastName: "User",
    },
  };
};

export const registerCustomer = async (
  firstName,
  lastName,
  email,
  password,
) => {
  console.log("Register attempt:", email);
  return {
    customer: {
      id: "mock-customer-new",
      email,
      firstName,
      lastName,
    },
  };
};

export const getCustomerOrders = async (token) => {
  return [
    {
      id: "order-1001",
      orderNumber: 1001,
      processedAt: "2024-05-15T10:30:00Z",
      fulfillmentStatus: "FULFILLED",
      financialStatus: "PAID",
      totalPrice: { amount: "105.00", currencyCode: "USD" },
      lineItems: [
        {
          title: "BPC-157",
          quantity: 1,
          variant: { title: "5mg", price: { amount: "40.00" } },
        },
        {
          title: "TB-500",
          quantity: 1,
          variant: { title: "10mg", price: { amount: "75.00" } },
        },
      ],
    },
    {
      id: "order-1002",
      orderNumber: 1002,
      processedAt: "2024-06-01T14:20:00Z",
      fulfillmentStatus: "IN_TRANSIT",
      financialStatus: "PAID",
      totalPrice: { amount: "65.00", currencyCode: "USD" },
      lineItems: [
        {
          title: "5-Amino-1MQ",
          quantity: 1,
          variant: { title: "50mg", price: { amount: "65.00" } },
        },
      ],
    },
  ];
};
