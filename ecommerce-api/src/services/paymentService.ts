// Temporary mock payment service
class PaymentService {
  async createCheckoutSession(order: any, items: any[]) {
    console.log("Mock: Creating checkout session for order:", order.id);
    
    return {
      id: "mock_session_" + Date.now(),
      url: "https://mock-payment.example.com/checkout"
    };
  }

  async handleWebhook(payload: any, signature: string) {
    console.log("Mock: Handling webhook");
    return { type: "mock.event", data: { object: {} } };
  }
}

export default new PaymentService();
