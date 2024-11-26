

const elementsWithDataId = Array.from(document.querySelectorAll('[data-id]'));
elementsWithDataId.forEach(element => {
    setGeneralDetails(element.dataset.id);
}); 

async function setGeneralDetails(modelID) {
    try {
        const response = await fetch(`./json/${modelID}.json`);
        if (!response.ok) {
            throw new Error('Network response was not ok ' + response.statusText);
        }
        
        const data = await response.json(); // Await the JSON parsing

        const element = document.querySelector(`[data-id="${modelID}"]`);

        if (element) {
            // Find the mod-description div inside the selected <a>
            const modDescription = element.querySelector('.mod-description');

            if (modDescription) { // Check if modDescription exists
                modDescription.querySelector('.product-name').textContent = data.general_details.name || 'N/A';
                modDescription.querySelector('.product-brand').textContent = `Marca: ${data.general_details.brand || 'N/A'}`;
                modDescription.querySelector('.product-stock').textContent = data.general_details.stock || 'N/A';
                modDescription.querySelector('.current-price').textContent = `€${data.general_details.price?.toFixed(2) || '0.00'}`;
                modDescription.querySelector('.original-price').textContent = `€${data.general_details.original_price?.toFixed(2) || '0.00'}`;
            } else {
                console.warn(`modDescription element not found for modelID: ${modelID}`);
            }
        } else {
            console.warn(`Element with data-id="${modelID}" not found.`);
        }
    } catch (error) {
        console.error(`Error setting general details for modelID: ${modelID}`, error);
    }
}
