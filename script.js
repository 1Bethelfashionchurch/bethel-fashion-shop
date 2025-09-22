// Flutterwave test public key (replace with your live public key when ready)
const FLUTTERWAVE_PUBLIC_KEY = "FLWPUBK_TEST-0b4ccb46ec3a70a3097a563f73ed5b00-X";

// Attach click listeners to Buy Now buttons
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.buy-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const name = this.dataset.name || 'Product';
      const amount = parseFloat(this.dataset.amount) || 0;
      makePayment(name, amount);
    });
  });

  // pause other videos when one plays
  document.addEventListener('play', function(e){
    const vids = document.querySelectorAll('video');
    vids.forEach(v => { if(v !== e.target) v.pause(); });
  }, true);
});

function makePayment(productName, amount) {
  FlutterwaveCheckout({
    public_key: FLUTTERWAVE_PUBLIC_KEY,
    tx_ref: "bethel_" + Date.now(),
    amount: amount,
    currency: "NGN",
    payment_options: "card, banktransfer, ussd",
    customer: {
      email: "customer@example.com",
      phonenumber: "08000000000",
      name: "Bethel Fashion Customer",
    },
    customizations: {
      title: "Bethel Fashion Church",
      description: productName,
      logo: window.location.origin + "/assets/logo.png"
    },
    callback: function (data) {
      // payment complete, you can verify on the server side if needed
      console.log("Payment callback", data);
      alert("Payment " + data.status + ". Transaction reference: " + data.flw_ref);
    },
    onclose: function() {
      console.log("Flutterwave modal closed");
    }
  });
}
