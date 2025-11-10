      function setActiveNav() {
        const navLinks = document.querySelectorAll('.nav-link');
        const currentHash = window.location.hash || '#users'; // Default to #users if no hash is present (since this file is user_management)
        
        // Remove 'active' class from all links
        navLinks.forEach(link => {
          link.classList.remove('active');
        });
        
        // Find the matching link and add the 'active' class
        // We use the start of the href to match the current hash (e.g., #users matches #users)
        const activeLink = Array.from(navLinks).find(link => link.getAttribute('href').startsWith(currentHash));
        
        if (activeLink) {
          activeLink.classList.add('active');
        }
      }      
      
      
      
      
      document.addEventListener('DOMContentLoaded', () => {

 // --- Navigation Activation Logic ---
        setActiveNav(); 
        
        // Re-run if the hash part of the URL changes (e.g., user clicks a nav link)
        window.addEventListener('hashchange', setActiveNav); 


        const modal = document.getElementById('confirmationModal');
        const modalMessage = document.getElementById('modalMessage');
        const cancelBtn = document.getElementById('cancelBtn');
        const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
        const deleteForms = document.querySelectorAll('.confirm-delete');

        let currentForm = null;

        /**
         * Shows the confirmation modal.
         * @param {string} message The confirmation text.
         * @param {HTMLFormElement} form The form to submit upon confirmation.
         */
        function showModal(message, form) {
          modalMessage.textContent = message;
          currentForm = form;
          modal.style.display = 'flex';
          // Use a slight delay to ensure the display change takes effect for transitions
          setTimeout(() => modal.style.opacity = '1', 10);
        }

        /**
         * Hides the confirmation modal.
         */
        function hideModal() {
          modal.style.opacity = '0';
          setTimeout(() => modal.style.display = 'none', 300);
          currentForm = null;
        }

        // 1. Attach event listeners to all delete forms
        deleteForms.forEach(function(form) {
          form.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent default submission
            const msg = form.getAttribute('data-confirm') || 'Are you sure?';
            showModal(msg, form);
          });
        });

        // 2. Handle Cancel button click
        cancelBtn.addEventListener('click', hideModal);

        // 3. Handle Confirm button click
        confirmDeleteBtn.addEventListener('click', () => {
          if (currentForm) {
            // Remove the event listener to allow the native submit to go through
            currentForm.removeEventListener('submit', arguments.callee);
            currentForm.submit(); // Programmatically submit the form
            hideModal();
          }
        });

        // 4. Close modal when clicking outside (on overlay)
        modal.addEventListener('click', (e) => {
          if (e.target === modal) {
            hideModal();
          }
        });
      });

            document.addEventListener('DOMContentLoaded', () => {
        const modal = document.getElementById('confirmationModal');
        const modalMessage = document.getElementById('modalMessage');
        const cancelBtn = document.getElementById('cancelBtn');
        const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
        const deleteForms = document.querySelectorAll('.confirm-delete');

        let currentForm = null;

        /**
         * Shows the confirmation modal.
         * @param {string} message The confirmation text.
         * @param {HTMLFormElement} form The form to submit upon confirmation.
         */
        function showModal(message, form) {
          modalMessage.textContent = message;
          currentForm = form;
          modal.style.display = 'flex';
          // Use a slight delay to ensure the display change takes effect for transitions
          setTimeout(() => modal.style.opacity = '1', 10);
        }

        /**
         * Hides the confirmation modal.
         */
        function hideModal() {
          modal.style.opacity = '0';
          setTimeout(() => modal.style.display = 'none', 300);
          currentForm = null;
        }

        // 1. Attach event listeners to all delete forms
        deleteForms.forEach(function(form) {
          form.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent default submission
            const msg = form.getAttribute('data-confirm') || 'Are you sure?';
            showModal(msg, form);
          });
        });

        // 2. Handle Cancel button click
        cancelBtn.addEventListener('click', hideModal);

        // 3. Handle Confirm button click
        confirmDeleteBtn.addEventListener('click', () => {
          if (currentForm) {
            // Programmatically submit the form. Note: We don't need to explicitly
            // remove the event listener here because submitting the form navigates away.
            currentForm.submit();
            hideModal();
          }
        });

        // 4. Close modal when clicking outside (on overlay)
        modal.addEventListener('click', (e) => {
          if (e.target === modal) {
            hideModal();
          }
        });
      });