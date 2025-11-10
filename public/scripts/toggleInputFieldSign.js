document.addEventListener('DOMContentLoaded', () => {
        const contentTypeSelect = document.getElementById('contentType');
        const textDiv = document.getElementById('textContentDiv');
        const urlDiv = document.getElementById('urlContentDiv');
        const mediaDiv = document.getElementById('mediaContentDiv');
        // The duration is always visible, so no need to manage durationDiv display

        /**
         * Hides all content input fields and shows only the relevant one.
         */
        function toggleFields() {
          const selectedType = contentTypeSelect.value;

          // 1. Hide all content fields
          textDiv.style.display = 'none';
          urlDiv.style.display = 'none';
          mediaDiv.style.display = 'none';

          // 2. Show the relevant field. Using 'flex' to match the CSS rule for form>div.
          switch (selectedType) {
            case 'text':
              textDiv.style.display = 'flex';
              break;
            case 'url':
              urlDiv.style.display = 'flex';
              break;
            case 'image':
            case 'video':
              mediaDiv.style.display = 'flex';
              break;
            default:
              // Keep all hidden if an unknown value is somehow selected
              break;
          }
        }

        // Initial run to set the correct state based on default value ('text')
        toggleFields();

        // Attach event listener to the dropdown
        contentTypeSelect.addEventListener('change', toggleFields);
      });