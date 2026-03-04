<script>
  // This function runs when the button is clicked
  const myForm = document.querySelector('form');
  
  myForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevents the page from refreshing
    alert("Thank you for contacting Demo Business! We will reach out soon.");
  });
</script>
