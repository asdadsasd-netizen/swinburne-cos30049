function submitRegistrationForm(event) {
    event.preventDefault(); 
  
    const Userdata = document.getElementById('userdata').value;
  
    // Function to validate the input
    function validateInput(input) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailPattern.test(input);
    }
  
    // Check if input is valid
    if (validateInput(Userdata)) {
    
    
      window.location.href = 'registration.html'; 

    } else {
      alert('Please enter a valid email or phone number.');
    }
  }


