function buyNow(productName, amount) {
  FlutterwaveCheckout({
    public_key: "FLWPUBK_TEST-0b4ccb46ec3a70a3097a563f73ed5b00-X",
    tx_ref: "bethel-" + Date.now(),
    amount: amount,
    currency: "NGN",
    payment_options: "card, banktransfer, ussd",
    customer: {
      email: "customer@example.com",
      phonenumber: "08012345678",
      name: "Bethel Fashion Customer",
    },
    customizations: {
      title: "Bethel Fashion Church",
      description: productName,
      logo: "assets/logo.png",
    },
  });
}
