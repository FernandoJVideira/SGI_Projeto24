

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
        
        const data = await response.json();

        const element = document.querySelector(`[data-id="${modelID}"]`);

        if (element) {
            element.querySelector('.product-name').textContent = data.general_details.name || 'N/A';
            element.querySelector('.current-price').textContent = `€${data.general_details.price?.toFixed(2) || '0.00'}`;
            element.querySelector('.original-price').textContent = `€${data.general_details.original_price?.toFixed(2) || '0.00'}`;
        } else {
            console.warn(`Element with data-id="${modelID}" not found.`);
        }
    } catch (error) {
        console.error(`Error setting general details for modelID: ${modelID}`, error);
    }
}
