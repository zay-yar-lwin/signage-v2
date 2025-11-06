// 1. Get references to the key elements
  const contentTypeSelect = document.getElementById('contentType');
  const textContentDiv = document.getElementById('textContentDiv');
  const urlContentDiv = document.getElementById('urlContentDiv');
  const mediaContentDiv = document.getElementById('mediaContentDiv');

  // 2. Define the function to toggle visibility
  function toggleContentFields() {
    // Hide all content-specific fields initially
    textContentDiv.style.display = 'none';
    urlContentDiv.style.display = 'none';
    mediaContentDiv.style.display = 'none';
    
    // Get the currently selected value
    const selectedType = contentTypeSelect.value;
    
    // Show only the relevant field based on the selection
    switch (selectedType) {
      case 'text':
        textContentDiv.style.display = 'block';
        break;
      case 'url':
        urlContentDiv.style.display = 'block';
        break;
      case 'image':
      case 'video':
        mediaContentDiv.style.display = 'block';
        break;
    }
  }

  // 3. Attach the function to the 'change' event of the select box
  contentTypeSelect.addEventListener('change', toggleContentFields);

  // Optional: Run the function once on page load to ensure the correct field is shown
  // (In case the form is rendered with a non-default option)
  toggleContentFields();