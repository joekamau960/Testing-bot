document.addEventListener('DOMContentLoaded', function() {

    const MOCK_DATA = {
        locations: [
            { name: "Baringo", weather: "28°C, Sunny", crops: ["maize", "beans", "sorghum"] },
            { name: "Bomet", weather: "22°C, Cloudy", crops: ["tea", "maize", "potatoes"] },
            { name: "Bungoma", weather: "24°C, Light Rain", crops: ["sugarcane", "maize", "beans"] },
            { name: "Busia", weather: "26°C, Humid", crops: ["cassava", "maize", "sorghum"] },
            { name: "Elgeyo-Marakwet", weather: "20°C, Cool", crops: ["potatoes", "maize", "wheat"] },
            { name: "Embu", weather: "23°C, Partly Cloudy", crops: ["coffee", "tea", "macadamia"] },
            { name: "Garissa", weather: "34°C, Very Hot", crops: ["sorghum", "livestock"] },
            { name: "Homa Bay", weather: "27°C, Sunny", crops: ["maize", "sorghum", "sunflower"] },
            { name: "Isiolo", weather: "31°C, Hot & Dry", crops: ["livestock", "sorghum"] },
            { name: "Kajiado", weather: "26°C, Windy", crops: ["livestock", "beans", "vegetables"] },
            { name: "Kakamega", weather: "25°C, Showers", crops: ["sugarcane", "tea", "maize"] },
            { name: "Kericho", weather: "21°C, Drizzle", crops: ["tea", "maize", "vegetables"] },
            { name: "Kiambu", weather: "22°C, Cool & Cloudy", crops: ["coffee", "tea", "vegetables"] },
            { name: "Kilifi", weather: "29°C, Humid & Sunny", crops: ["cashew", "cassava", "maize"] },
            { name: "Kirinyaga", weather: "24°C, Partly Cloudy", crops: ["rice", "coffee", "tea"] },
            { name: "Kisii", weather: "23°C, Cloudy", crops: ["bananas", "tea", "maize"] },
            { name: "Kisumu", weather: "28°C, Hot & Humid", crops: ["rice", "sugarcane", "maize"] },
            { name: "Kitui", weather: "29°C, Sunny & Dry", crops: ["sorghum", "beans", "livestock"] },
            { name: "Kwale", weather: "30°C, Sunny", crops: ["cashew", "coconut", "maize"] },
            { name: "Laikipia", weather: "24°C, Sunny", crops: ["wheat", "barley", "livestock"] },
            { name: "Lamu", weather: "31°C, Hot & Humid", crops: ["cashew", "coconut", "cotton"] },
            { name: "Machakos", weather: "27°C, Partly Cloudy", crops: ["beans", "maize", "sorghum"] },
            { name: "Makueni", weather: "28°C, Sunny", crops: ["beans", "sorghum", "maize"] },
            { name: "Mandera", weather: "35°C, Very Hot", crops: ["livestock", "sorghum"] },
            { name: "Marsabit", weather: "30°C, Windy & Dry", crops: ["livestock"] },
            { name: "Meru", weather: "22°C, Cool", crops: ["coffee", "tea", "bananas"] },
            { name: "Migori", weather: "26°C, Sunny", crops: ["sugarcane", "tobacco", "maize"] },
            { name: "Mombasa", weather: "31°C, Hot & Humid", crops: ["vegetables", "coconut"] },
            { name: "Murang'a", weather: "23°C, Cloudy", crops: ["coffee", "tea", "avocado"] },
            { name: "Nairobi", weather: "25°C, Partly Cloudy", crops: ["vegetables", "maize"] },
            { name: "Nakuru", weather: "22°C, Sunny Intervals", crops: ["potatoes", "wheat", "maize"] },
            { name: "Nandi", weather: "22°C, Light Showers", crops: ["tea", "maize", "sugarcane"] },
            { name: "Narok", weather: "24°C, Sunny", crops: ["wheat", "barley", "maize"] },
            { name: "Nyamira", weather: "22°C, Cloudy", crops: ["tea", "bananas", "maize"] },
            { name: "Nyandarua", weather: "18°C, Cool & Misty", crops: ["potatoes", "peas", "carrots"] },
            { name: "Nyeri", weather: "21°C, Cool", crops: ["coffee", "tea", "potatoes"] },
            { name: "Samburu", weather: "29°C, Sunny & Dry", crops: ["livestock"] },
            { name: "Siaya", weather: "27°C, Sunny", crops: ["maize", "sorghum", "cassava"] },
            { name: "Taita-Taveta", weather: "28°C, Partly Cloudy", crops: ["vegetables", "maize", "beans"] },
            { name: "Tana River", weather: "32°C, Hot", crops: ["rice", "maize", "livestock"] },
            { name: "Tharaka-Nithi", weather: "25°C, Cloudy", crops: ["coffee", "sorghum", "beans"] },
            { name: "Trans Nzoia", weather: "23°C, Sunny", crops: ["maize", "wheat", "beans"] },
            { name: "Turkana", weather: "33°C, Very Hot & Dry", crops: ["sorghum", "livestock"] },
            { name: "Uasin Gishu", weather: "20°C, Cool & Sunny", crops: ["maize", "wheat", "sunflower"] },
            { name: "Vihiga", weather: "24°C, Cloudy", crops: ["tea", "maize", "bananas"] },
            { name: "Wajir", weather: "34°C, Hot & Dry", crops: ["livestock", "sorghum"] },
            { name: "West Pokot", weather: "27°C, Sunny", crops: ["maize", "sorghum", "livestock"] }
        ],
        cropDetails: {
            'maize': { id: 'maize', name: 'Maize', guide: `<h3>Maize Growing Guide</h3><p>Suited for well-drained soils. Plant at the onset of rains. Watch for pests like Fall Armyworm.</p>` },
            'beans': { id: 'beans', name: 'Beans', guide: `<h3>Beans Growing Guide</h3><p>Fast-growing legume. Ideal for crop rotation. Watch for pests like Aphids.</p>` },
            'sorghum': { id: 'sorghum', name: 'Sorghum', guide: `<h3>Sorghum Growing Guide</h3><p>Drought-resistant crop suitable for arid and semi-arid lands. Matures in 3-4 months.</p>` },
            'tea': { id: 'tea', name: 'Tea', guide: `<h3>Tea Growing Guide</h3><p>Requires acidic soils and high rainfall. Thrives in cool, high-altitude areas.</p>` },
            'potatoes': { id: 'potatoes', name: 'Potatoes', guide: `<h3>Potato Growing Guide</h3><p>Best in cool, well-drained soils. Earth up soil around plants to encourage tuber growth.</p>` },
            'sugarcane': { id: 'sugarcane', name: 'Sugarcane', guide: `<h3>Sugarcane Growing Guide</h3><p>Requires hot, humid conditions and plenty of water. Matures over 12-18 months.</p>` },
            'cassava': { id: 'cassava', name: 'Cassava', guide: `<h3>Cassava Growing Guide</h3><p>Drought-tolerant root crop. Can grow in poor soils. Watch for mosaic disease.</p>` },
            'coffee': { id: 'coffee', name: 'Coffee', guide: `<h3>Coffee Growing Guide</h3><p>Grows in high-altitude areas with acidic soils. Requires careful pruning and management.</p>` },
            'macadamia': { id: 'macadamia', name: 'Macadamia', guide: `<h3>Macadamia Growing Guide</h3><p>A high-value nut crop that prefers well-drained soils and moderate rainfall.</p>` },
            'livestock': { id: 'livestock', name: 'Livestock Farming', guide: `<h3>Livestock Guide</h3><p>Focus on pastoralism. Ensure access to water and pasture. Key for arid lands.</p>` },
            'wheat': { id: 'wheat', name: 'Wheat', guide: `<h3>Wheat Growing Guide</h3><p>Grown in large-scale farms in cooler, medium-to-high altitude areas.</p>` },
            'sunflower': { id: 'sunflower', name: 'Sunflower', guide: `<h3>Sunflower Growing Guide</h3><p>Drought-tolerant and takes about 3 months to mature. Provides oil and seeds.</p>` },
            'cashew': { id: 'cashew', name: 'Cashew Nuts', guide: `<h3>Cashew Nut Guide</h3><p>Thrives in coastal areas with sandy soils. Drought-resistant once established.</p>` },
            'rice': { id: 'rice', name: 'Rice', guide: `<h3>Rice Growing Guide</h3><p>Grown in flooded paddies or via irrigation schemes like Mwea.</p>` },
            'bananas': { id: 'bananas', name: 'Bananas', guide: `<h3>Banana Growing Guide</h3><p>Requires rich, well-drained soil and consistent moisture. High potassium demand.</p>` },
            'coconut': { id: 'coconut', name: 'Coconut', guide: `<h3>Coconut Guide</h3><p>A key crop for coastal regions, providing oil, food, and fibre.</p>` },
            'cotton': { id: 'cotton', name: 'Cotton', guide: `<h3>Cotton Guide</h3><p>Grows in warm climates. Requires distinct wet and dry seasons for growth and harvesting.</p>` },
            'tobacco': { id: 'tobacco', name: 'Tobacco', guide: `<h3>Tobacco Guide</h3><p>A cash crop requiring specific curing processes after harvesting.</p>` },
            'avocado': { id: 'avocado', name: 'Avocado', guide: `<h3>Avocado Guide</h3><p>High-value export crop. Prefers well-drained soils and moderate temperatures.</p>` },
            'vegetables': { id: 'vegetables', name: 'Horticulture/Vegetables', guide: `<h3>Vegetable Farming Guide</h3><p>Includes crops like tomatoes, onions, and kales. Often grown with irrigation.</p>` },
            'barley': { id: 'barley', name: 'Barley', guide: `<h3>Barley Guide</h3><p>A cereal crop, often grown under contract for brewing. Similar conditions to wheat.</p>` },
            'peas': { id: 'peas', name: 'Peas', guide: `<h3>Peas Guide</h3><p>A cool-season crop often grown for export in high-altitude areas.</p>` },
            'carrots': { id: 'carrots', name: 'Carrots', guide: `<h3>Carrots Guide</h3><p>A root vegetable that prefers loose, sandy soil and cool temperatures for best quality.</p>` }
        },
        marketTrends: [
            { month: 'Jan', price: 3200 }, { month: 'Feb', price: 3500 }, { month: 'Mar', price: 3400 },
            { month: 'Apr', price: 3800 }, { month: 'May', price: 4200 }, { month: 'Jun', price: 4000 }
        ],
        pestDiagnoses: {
            "yellow spots": "This could be a sign of a fungal infection like Rust or a nutrient deficiency (Nitrogen). Please check the underside of the leaves for orange-brown pustules.",
            "holes in leaves": "Holes are often caused by pests like the Fall Armyworm in maize or Cabbage Worms. Look for caterpillars or their droppings on the plants.",
            "wilting": "Wilting can be caused by lack of water, root diseases like Bacterial Wilt, or pests attacking the roots. Check the soil moisture first.",
            "white flies": "Whiteflies are sap-sucking insects that can weaken the plant and transmit diseases. Consider using yellow sticky traps or introducing natural predators like ladybugs."
        }
    };
    
    let currentLocationIndex = 29;

    const cropSuggestionsList = document.getElementById('crop-suggestions');
    const weatherReportEl = document.getElementById('weather-report');
    const modal = document.getElementById('guide-modal');
    const modalBody = document.getElementById('modal-body');
    const closeButton = document.querySelector('.close-button');
    const countySelector = document.getElementById('county-selector');

    function updateLocationUI() {
        const location = MOCK_DATA.locations[currentLocationIndex];
        weatherReportEl.textContent = location.weather;
        
        cropSuggestionsList.innerHTML = '';
        location.crops.forEach(cropId => {
            const crop = MOCK_DATA.cropDetails[cropId];
            if (!crop) return;
            const li = document.createElement('li');
            li.textContent = crop.name;
            li.dataset.cropId = crop.id;
            li.addEventListener('click', () => displayCropGuide(crop.id));
            cropSuggestionsList.appendChild(li);
        });
    }
    
    function populateCountySelector() {
        MOCK_DATA.locations.forEach((location, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = location.name;
            countySelector.appendChild(option);
        });
        countySelector.value = currentLocationIndex;
    }
    
    countySelector.addEventListener('change', (e) => {
        currentLocationIndex = e.target.value;
        updateLocationUI();
    });

    function displayCropGuide(cropId) {
        const crop = MOCK_DATA.cropDetails[cropId];
        if (crop) {
            modalBody.innerHTML = crop.guide;
            modal.style.display = 'block';
        }
    }
    
    closeButton.onclick = () => modal.style.display = 'none';
    window.onclick = (event) => { if (event.target == modal) modal.style.display = 'none'; };

    const communityForm = document.getElementById('community-form');
    communityForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const message = document.getElementById('message').value;
        if (username && message) {
            const feed = document.getElementById('community-feed');
            const postDiv = document.createElement('div');
            postDiv.className = 'post';
            postDiv.innerHTML = `<p><strong>${username}:</strong> ${message}</p>`;
            feed.insertBefore(postDiv, feed.firstChild);
            this.reset();
        }
    });

    const marketChart = document.getElementById('market-chart');
    const maxPrice = Math.max(...MOCK_DATA.marketTrends.map(d => d.price));
    MOCK_DATA.marketTrends.forEach(data => {
        const bar = document.createElement('div');
        bar.className = 'chart-bar';
        const barHeight = (data.price / maxPrice) * 100;
        bar.style.height = `${barHeight}%`;
        bar.innerHTML = `<div class="bar-value">KES ${data.price/1000}k</div><div class="bar-label">${data.month}</div>`;
        marketChart.appendChild(bar);
    });

    const pestForm = document.getElementById('pest-form');
    pestForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const symptoms = document.getElementById('symptom-input').value.toLowerCase();
        const resultDiv = document.getElementById('diagnosis-result');
        let diagnosis = "Diagnosis not found. Please describe the symptoms more clearly or consult a local agricultural expert.";
        for (const key in MOCK_DATA.pestDiagnoses) {
            if (symptoms.includes(key)) {
                diagnosis = MOCK_DATA.pestDiagnoses[key];
                break;
            }
        }
        resultDiv.innerHTML = `<strong>Possible Diagnosis:</strong><p>${diagnosis}</p>`;
    });
    
    const hamburger = document.getElementById('hamburger-menu');
    const nav = document.getElementById('navbar');
    hamburger.addEventListener('click', () => {
        nav.classList.toggle('active');
    });

    const chatbotToggler = document.getElementById('chatbot-toggler');
    const chatbotContainer = document.getElementById('chatbot-container');
    const closeChatbotBtn = document.getElementById('close-chatbot');
    const sendBtn = document.getElementById('send-btn');
    const chatbotInput = document.getElementById('chatbot-input');
    const chatbotBody = document.getElementById('chatbot-body');

    chatbotToggler.addEventListener('click', () => { chatbotContainer.style.display = 'flex'; chatbotToggler.style.display = 'none'; });
    closeChatbotBtn.addEventListener('click', () => { chatbotContainer.style.display = 'none'; chatbotToggler.style.display = 'block'; });
    
    function handleChat() {
        const messageText = chatbotInput.value.trim();
        if (!messageText) return;

        appendMessage(messageText, 'user-message');
        chatbotInput.value = '';

        setTimeout(() => {
            const botResponse = generateBotResponse(messageText);
            appendMessage(botResponse, 'bot-message');
        }, 600);
    }
    
    sendBtn.addEventListener('click', handleChat);
    chatbotInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleChat(); });

    function appendMessage(text, className) {
        const messageDiv = document.createElement('div');
        messageDiv.className = className;
        messageDiv.innerHTML = text;
        chatbotBody.appendChild(messageDiv);
        chatbotBody.scrollTop = chatbotBody.scrollHeight;
    }

    function generateBotResponse(userText) {
        const text = userText.toLowerCase();

        if (text.includes('developer') || text.includes('creator') || text.includes('who made you') || text.includes('joe kamau')) {
            return "I was developed by Joe Kamau, a brilliant computer scientist from Nakuru who studies at the University of Embu. He is passionate about machine learning algorithms and cybersecurity, and he poured that expertise into creating me.";
        }
        if (text.includes('development') || text.includes('how were you made')) {
            return "My development was a complex and time-intensive process. Joe Kamau utilized the best machine learning algorithms and principles of artificial intelligence to build my core logic, ensuring I am both effective and responsive.";
        }
        if (text.includes('hello') || text.includes('hi')) {
            return "Hello there! How can I help you optimize your farming today?";
        }
        if (text.includes('how are you')) {
            return "I am functioning at optimal parameters. Ready to assist with any agricultural queries you have!";
        }
        if (text.includes('thank you') || text.includes('thanks')) {
            return "You're most welcome! Is there anything else I can help you with?";
        }
        if (text.includes('weather')) {
            const location = MOCK_DATA.locations[currentLocationIndex];
            return `The current weather in <strong>${location.name}</strong> is: <strong>${location.weather}</strong>.`;
        }
        if (text.includes('market') || text.includes('price')) {
            const latestTrend = MOCK_DATA.marketTrends[MOCK_DATA.marketTrends.length - 1];
            return `Market insights are crucial. The latest simulated price for maize is <strong>KES ${latestTrend.price}</strong> per 90kg bag in <strong>${latestTrend.month}</strong>.`;
        }
        for (const key in MOCK_DATA.cropDetails) {
            if (text.includes(key)) {
                return MOCK_DATA.cropDetails[key].guide;
            }
        }
        
        return "I can provide expert advice on crops, weather, and market prices. How can I assist?";
    }

    populateCountySelector();
    updateLocationUI();
});