document.addEventListener("DOMContentLoaded", () => {
  document.getElementById('container').style.display = 'none';
  
  window.addEventListener("load", () => {
    
    document.getElementById('loading-screen').style.display = 'none';
    
    if (window.innerWidth >= 768) {
      document.getElementById('container').style.display = 'flex';
    } else {
      alert("This Website Doesn't Support Mobile Devices!");
    }
    
    AOS.init({
      duration: 800,
      easing: "ease-out",
      once: true,
      offset: 80,
    });
    
    // LENIS FIRST
    const lenis = new Lenis({
      duration: 1.5,
      smooth: true,
      easing: (x) => 1 - Math.pow(1 - x, 4),
    });
    
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    
    requestAnimationFrame(raf);
    
    lenis.on('scroll', () => {
      AOS.refresh();
    });
    
    // SIGNUP LOGIC
    const loginScreen = document.getElementById('create-account-screen');
    
    const buyGoldPlanButton = document.getElementById('buy-gold-plan-button');
    const buyDiamondPlanButton = document.getElementById('buy-diamond-plan-button');
    const buyLuxePlanButton = document.getElementById('buy-luxe-plan-button');
    
    let isRegistered = false;
    let selectedPrice = 0;
    
    const username = document.getElementById('username');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const submit = document.getElementById('submit');
    const paymentScreen = document.getElementById('payment-screen');
    
    const openSignup = () => {
      if (isRegistered) return;
      loginScreen.style.display = 'flex';
      document.getElementById('container').style.filter = 'blur(50px)';
    };
    
    
    // PLAN PRICING LOGIC
    buyGoldPlanButton.addEventListener("click", () => {
      selectedPrice = 499;
      document.getElementById("price-on-ps").textContent = "$" + selectedPrice;
      openSignup();
    });
    
    buyDiamondPlanButton.addEventListener("click", () => {
      selectedPrice = 1499;
      document.getElementById("price-on-ps").textContent = "$" + selectedPrice;
      openSignup();
    });
    
    buyLuxePlanButton.addEventListener("click", () => {
      selectedPrice = 4199;
      document.getElementById("price-on-ps").textContent = "$" + selectedPrice;
      openSignup();
    });
    
    
    
    // SUBMIT SIGNUP
    submit.addEventListener('click', (ee) => {
      ee.preventDefault();
      const u = username.value.trim();
      const e = email.value.trim();
      const p = password.value.trim();
      
      if (u !== "" && e !== "" && p !== "" && e.includes("@")) {
        isRegistered = true;
        loginScreen.style.display = 'none';
        document.getElementById('container').style.filter = 'blur(0px)';
        paymentScreen.style.display = 'flex'; // go to payment screen
      }
    });
    
    
    // PAYMENT LOGIC
    const checkoutBtn = document.getElementById("proccedCheckout");
    
    checkoutBtn.addEventListener("click", function(e) {
      e.preventDefault();
      
      const cardNumber = document.getElementById("card-number").value.trim();
      const cardValid = document.getElementById("card-valid").value.trim();
      const cardCVV = document.getElementById("card-cvv").value.trim();
      
      if (cardNumber.length < 12 || cardNumber.length > 19) {
        alert("Enter a valid card number.");
        return;
      }
      
      if (cardValid.length !== 4) {
        alert("Enter a valid expiry (MMYY).");
        return;
      }
      
      if (cardCVV.length < 3 || cardCVV.length > 4) {
        alert("Enter a valid CVV.");
        return;
      }
      
      paymentScreen.style.display = 'none'
      document.getElementById('container').style.filter = 'blur(0px)';
      loginScreen.style.display = 'none';
      
      alert("Payment Successful! 🎉");
    });
    
  });
});