// ========== DATA ========== 
const trainsList = [
    {
        id: 'train_1',
        name: 'Express 101',
        from: 'Mumbai',
        to: 'Delhi',
        departure: '08:00 AM',
        arrival: '04:30 PM',
        duration: '8h 30m',
        price: 1500,
        seats: 45,
        type: 'Train'
    },
    {
        id: 'train_2',
        name: 'Rajdhani',
        from: 'Delhi',
        to: 'Kolkata',
        departure: '10:15 AM',
        arrival: '05:45 PM',
        duration: '7h 30m',
        price: 2000,
        seats: 30,
        type: 'Train'
    },
    {
        id: 'train_3',
        name: 'Shatabdi',
        from: 'Bangalore',
        to: 'Chennai',
        departure: '12:00 PM',
        arrival: '05:00 PM',
        duration: '5h',
        price: 1200,
        seats: 50,
        type: 'Train'
    },
    {
        id: 'train_4',
        name: 'Local Express',
        from: 'Pune',
        to: 'Mumbai',
        departure: '02:30 PM',
        arrival: '06:00 PM',
        duration: '3h 30m',
        price: 800,
        seats: 60,
        type: 'Train'
    }
];

const flightsList = [
    {
        id: 'flight_1',
        name: 'Air India AI-101',
        from: 'Mumbai',
        to: 'Delhi',
        departure: '07:30 AM',
        arrival: '09:30 AM',
        duration: '2h',
        price: 4500,
        seats: 80,
        type: 'Flight',
        category: 'Domestic'
    },
    {
        id: 'flight_2',
        name: 'IndiGo 6E-202',
        from: 'Delhi',
        to: 'Bangalore',
        departure: '02:00 PM',
        arrival: '04:30 PM',
        duration: '2h 30m',
        price: 3500,
        seats: 60,
        type: 'Flight',
        category: 'Domestic'
    },
    {
        id: 'flight_3',
        name: 'Spice Jet SG-505',
        from: 'Bangalore',
        to: 'Hyderabad',
        departure: '05:15 PM',
        arrival: '06:30 PM',
        duration: '1h 15m',
        price: 2800,
        seats: 70,
        type: 'Flight',
        category: 'Domestic'
    },
    {
        id: 'flight_4',
        name: 'GoAir G8-303',
        from: 'Kolkata',
        to: 'Chennai',
        departure: '11:00 AM',
        arrival: '01:45 PM',
        duration: '2h 45m',
        price: 3200,
        seats: 50,
        type: 'Flight',
        category: 'Domestic'
    },
    {
        id: 'flight_5',
        name: 'Air India AI-501',
        from: 'Mumbai',
        to: 'Dubai',
        departure: '11:30 PM',
        arrival: '01:45 AM',
        duration: '3h 15m',
        price: 7200,
        seats: 50,
        type: 'Flight',
        category: 'International'
    },
    {
        id: 'flight_6',
        name: 'Emirates EK-652',
        from: 'Delhi',
        to: 'Dubai',
        departure: '09:00 PM',
        arrival: '11:30 PM',
        duration: '3h 30m',
        price: 9500,
        seats: 45,
        type: 'Flight',
        category: 'International'
    }
];

// ========== STATE ========== 
let currentUser = null;
let selectedTransport = null;
let passengers = [];
let bookingDetails = {
    passengerCount: 1,
    totalPrice: 0,
    paymentMethod: 'credit',
    buddyMode: false
};

// ========== PAGE NAVIGATION ========== 
function showPage(pageName) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    const page = document.getElementById(pageName);
    if (page) {
        page.classList.add('active');
    }
}

function switchToLogin() {
    showPage('loginPage');
}

function switchToRegister() {
    showPage('registerPage');
}

// ========== LOGIN & REGISTRATION ========== 
function handleLogin() {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }

    if (!email.includes('@')) {
        alert('Please enter a valid email');
        return;
    }

    currentUser = {
        name: email.split('@')[0],
        email: email,
        type: 'login'
    };

    document.getElementById('userName').textContent = currentUser.name;
    loadDashboard();
    showPage('dashboardPage');
}

function handleRegister() {
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value.trim();
    const phone = document.getElementById('regPhone').value.trim();

    if (!name || !email || !password || !phone) {
        alert('Please fill in all fields');
        return;
    }

    if (!email.includes('@')) {
        alert('Please enter a valid email');
        return;
    }

    if (phone.length < 10) {
        alert('Please enter a valid phone number');
        return;
    }

    currentUser = {
        name: name,
        email: email,
        phone: phone,
        type: 'register'
    };

    document.getElementById('userName').textContent = currentUser.name;
    loadDashboard();
    showPage('dashboardPage');
}

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        currentUser = null;
        selectedTransport = null;
        passengers = [];
        bookingDetails = { passengerCount: 1, totalPrice: 0, paymentMethod: 'credit' };
        document.getElementById('loginForm').reset();
        document.getElementById('registerForm').reset();
        showPage('loginPage');
    }
}

// ========== DASHBOARD ========== 
function loadDashboard() {
    loadTrains();
    loadFlights();
    showDashboardTab('trains');
    showFlightTab('domestic');
}

function showDashboardTab(tab) {
    const trainsSection = document.getElementById('trainsSection');
    const flightsSection = document.getElementById('flightsSection');
    const tabTrains = document.getElementById('tabTrains');
    const tabFlights = document.getElementById('tabFlights');

    if (tab === 'trains') {
        trainsSection.classList.remove('hidden');
        flightsSection.classList.add('hidden');
        tabTrains.classList.add('active');
        tabFlights.classList.remove('active');
    } else {
        trainsSection.classList.add('hidden');
        flightsSection.classList.remove('hidden');
        tabTrains.classList.remove('active');
        tabFlights.classList.add('active');
    }
}

function showFlightTab(tab) {
    const domesticGrid = document.getElementById('domesticFlightsGrid');
    const internationalGrid = document.getElementById('internationalFlightsGrid');
    const btnDomestic = document.getElementById('flightTabDomestic');
    const btnInternational = document.getElementById('flightTabInternational');

    if (tab === 'domestic') {
        domesticGrid.classList.remove('hidden');
        internationalGrid.classList.add('hidden');
        btnDomestic.classList.add('active');
        btnInternational.classList.remove('active');
    } else {
        domesticGrid.classList.add('hidden');
        internationalGrid.classList.remove('hidden');
        btnDomestic.classList.remove('active');
        btnInternational.classList.add('active');
    }
}

function loadTrains() {
    const grid = document.getElementById('trainsGrid');
    grid.innerHTML = '';
    
    trainsList.forEach(train => {
        const card = createTransportCard(train);
        grid.appendChild(card);
    });
}

function loadFlights() {
    loadFlightSection('Domestic', 'domesticFlightsGrid');
    loadFlightSection('International', 'internationalFlightsGrid');
}

function loadFlightSection(category, containerId) {
    const grid = document.getElementById(containerId);
    grid.innerHTML = '';

    const flights = flightsList.filter(flight => flight.category === category);
    flights.forEach(flight => {
        const card = createTransportCard(flight);
        grid.appendChild(card);
    });
}

function createTransportCard(transport) {
    const card = document.createElement('div');
    const typeClass = transport.type.toLowerCase() === 'flight' ? 'flight-card' : 'train-card';
    card.className = `transport-card ${typeClass}`;
    card.innerHTML = `
        <div class="transport-topbar">
            <span class="transport-badge">${transport.type}</span>
            ${transport.category ? `<span class="category-badge">${transport.category}</span>` : ''}
        </div>
        <div class="transport-header">
            <div class="transport-name">${transport.name}</div>
            <div class="transport-type">${transport.type}${transport.category ? ' · ' + transport.category : ''}</div>
        </div>
        <div class="transport-route">
            <div style="font-weight: 600;">${transport.from}</div>
            <div class="route-divider"></div>
            <div style="font-weight: 600;">${transport.to}</div>
        </div>
        <div class="transport-details">
            <div class="detail-item">
                <span class="detail-label">Departure</span>
                <span class="detail-value">${transport.departure}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Arrival</span>
                <span class="detail-value">${transport.arrival}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Duration</span>
                <span class="detail-value">${transport.duration}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Available</span>
                <span class="detail-value">${transport.seats} seats</span>
            </div>
        </div>
        <div class="transport-footer">
            <div class="transport-price">₹${transport.price}</div>
            <button class="book-btn" onclick="selectTransport('${transport.id}', '${transport.type}')">Book Now</button>
        </div>
    `;
    return card;
}

function selectTransport(transportId, transportType) {
    if (transportType === 'Train') {
        selectedTransport = trainsList.find(t => t.id === transportId);
    } else {
        selectedTransport = flightsList.find(f => f.id === transportId);
    }

    if (selectedTransport) {
        passengers = [];
        bookingDetails.passengerCount = 1;
        bookingDetails.totalPrice = selectedTransport.price;
        loadBookingPage();
        showPage('bookingPage');
    }
}

// ========== BOOKING PAGE ========== 
function loadBookingPage() {
    // Update selected transport info
    const info = document.getElementById('selectedTransportInfo');
    info.innerHTML = `
        <strong>${selectedTransport.name}</strong><br>
        📍 ${selectedTransport.from} → ${selectedTransport.to}<br>
        ⏱️ ${selectedTransport.departure} - ${selectedTransport.arrival} (${selectedTransport.duration})<br>
        💰 Price: ₹${selectedTransport.price} per ticket
    `;

    // Update booking title
    document.getElementById('bookingTitle').textContent = `Book ${selectedTransport.type} Tickets`;

    // Reset passenger count
    bookingDetails.passengerCount = 1;
    document.getElementById('passengerCount').value = 1;
    const buddyRow = document.getElementById('buddyModeRow');
    const internationalNotice = document.getElementById('internationalNotice');
    const buddyCheckbox = document.getElementById('buddyMode');

    if (selectedTransport.type === 'Flight' && selectedTransport.category === 'International') {
        bookingDetails.buddyMode = false;
        if (buddyCheckbox) buddyCheckbox.checked = false;
        if (buddyRow) buddyRow.classList.add('hidden');
        if (internationalNotice) internationalNotice.classList.remove('hidden');
    } else {
        bookingDetails.buddyMode = false;
        if (buddyRow) buddyRow.classList.remove('hidden');
        if (internationalNotice) internationalNotice.classList.add('hidden');
        if (buddyCheckbox) buddyCheckbox.checked = false;
    }

    // Load passenger forms
    loadPassengerForms();

    // Update prices
    updatePrices();
}

function increasePassengers() {
    if (bookingDetails.passengerCount < 3) {
        bookingDetails.passengerCount++;
        document.getElementById('passengerCount').value = bookingDetails.passengerCount;
        loadPassengerForms();
        updatePrices();
    }
}

function decreasePassengers() {
    if (bookingDetails.passengerCount > 1) {
        bookingDetails.passengerCount--;
        document.getElementById('passengerCount').value = bookingDetails.passengerCount;
        loadPassengerForms();
        updatePrices();
    }
}

function loadPassengerForms() {
    const container = document.getElementById('passengersContainer');
    container.innerHTML = '';

    for (let i = 1; i <= bookingDetails.passengerCount; i++) {
        const form = createPassengerForm(i);
        container.appendChild(form);
    }
}

function createPassengerForm(passengerNumber) {
    const isBuddyOptional = bookingDetails.buddyMode && passengerNumber > 1;
    const optionalTag = isBuddyOptional ? ' <span class="optional-tag">(Optional)</span>' : '';
    const requiredAttr = isBuddyOptional ? '' : 'required';
    const namePlaceholder = isBuddyOptional ? 'Optional if buddy joins later' : 'Enter full name';
    const idPlaceholder = isBuddyOptional ? 'Optional if buddy joins later' : 'Enter ID number';
    const agePlaceholder = isBuddyOptional ? 'Optional if buddy joins later' : 'Enter age';
    const phonePlaceholder = isBuddyOptional ? 'Optional if buddy joins later' : 'Enter phone number';
    const emailPlaceholder = isBuddyOptional ? 'Optional if buddy joins later' : 'Enter email';

    const div = document.createElement('div');
    div.className = 'passenger-group active';
    div.id = `passenger_${passengerNumber}`;
    div.innerHTML = `
        <div class="passenger-header">
            <div class="passenger-number">Passenger ${passengerNumber}${optionalTag}</div>
            ${passengerNumber > 1 ? `<button type="button" class="remove-btn" onclick="removePassenger(${passengerNumber})">Remove</button>` : ''}
        </div>
        <div class="grid-2">
            <div class="form-group">
                <label for="pName_${passengerNumber}">Full Name${optionalTag}</label>
                <input type="text" id="pName_${passengerNumber}" placeholder="${namePlaceholder}" ${requiredAttr}>
            </div>
            <div class="form-group">
                <label for="pId_${passengerNumber}">ID/Passport Number${optionalTag}</label>
                <input type="text" id="pId_${passengerNumber}" placeholder="${idPlaceholder}" ${requiredAttr}>
            </div>
            <div class="form-group">
                <label for="pAge_${passengerNumber}">Age${optionalTag}</label>
                <input type="number" id="pAge_${passengerNumber}" placeholder="${agePlaceholder}" min="1" max="120" ${requiredAttr}>
            </div>
            <div class="form-group">
                <label for="pGender_${passengerNumber}">Gender${optionalTag}</label>
                <select id="pGender_${passengerNumber}" ${requiredAttr}>
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>
            </div>
            <div class="form-group">
                <label for="pPhone_${passengerNumber}">Phone Number${optionalTag}</label>
                <input type="tel" id="pPhone_${passengerNumber}" placeholder="${phonePlaceholder}" ${requiredAttr}>
            </div>
            <div class="form-group">
                <label for="pEmail_${passengerNumber}">Email${optionalTag}</label>
                <input type="email" id="pEmail_${passengerNumber}" placeholder="${emailPlaceholder}" ${requiredAttr}>
            </div>
        </div>
    `;
    return div;
}

function removePassenger(passengerNumber) {
    if (bookingDetails.passengerCount > 1) {
        bookingDetails.passengerCount -= 1;
        loadPassengerForms();
        updatePrices();
    }
}

function toggleBuddyMode() {
    const isInternational = selectedTransport && selectedTransport.type === 'Flight' && selectedTransport.category === 'International';
    if (isInternational) {
        const buddyCheckbox = document.getElementById('buddyMode');
        if (buddyCheckbox) {
            buddyCheckbox.checked = false;
        }
        bookingDetails.buddyMode = false;
        return;
    }
    bookingDetails.buddyMode = document.getElementById('buddyMode').checked;
    loadPassengerForms();
}

function updatePrices() {
    const perTicketPrice = selectedTransport.price;
    const ticketCount = bookingDetails.passengerCount;
    const totalPrice = perTicketPrice * ticketCount;

    document.getElementById('perTicketPrice').textContent = `₹${perTicketPrice}`;
    document.getElementById('ticketCount').textContent = ticketCount;
    document.getElementById('totalPrice').textContent = `₹${totalPrice}`;

    bookingDetails.totalPrice = totalPrice;
}

function validatePassengers() {
    passengers = [];
    let isValid = true;
    const buddyMode = bookingDetails.buddyMode;

    for (let i = 1; i <= bookingDetails.passengerCount; i++) {
        const name = document.getElementById(`pName_${i}`)?.value.trim();
        const idNumber = document.getElementById(`pId_${i}`)?.value.trim();
        const age = document.getElementById(`pAge_${i}`)?.value.trim();
        const gender = document.getElementById(`pGender_${i}`)?.value.trim();
        const phone = document.getElementById(`pPhone_${i}`)?.value.trim();
        const email = document.getElementById(`pEmail_${i}`)?.value.trim();
        const isInternational = selectedTransport.type === 'Flight' && selectedTransport.category === 'International';
        const isBuddyTicket = !isInternational && buddyMode && i > 1;
        const hasAnyValue = name || idNumber || age || gender || phone || email;

        if (isBuddyTicket && !hasAnyValue) {
            passengers.push({
                number: i,
                name: `Buddy Ticket ${i}`,
                idNumber: 'Reserved',
                age: 'N/A',
                gender: 'N/A',
                phone: 'N/A',
                email: 'N/A',
                buddy: true
            });
            continue;
        }

        if (!name || !idNumber || !age || !gender || !phone || !email) {
            alert(`Please fill all details for Passenger ${i}`);
            isValid = false;
            break;
        }

        if (isNaN(age) || age < 1 || age > 120) {
            alert(`Please enter a valid age for Passenger ${i}`);
            isValid = false;
            break;
        }

        if (phone.length < 10) {
            alert(`Please enter a valid phone number for Passenger ${i}`);
            isValid = false;
            break;
        }

        if (!email.includes('@')) {
            alert(`Please enter a valid email for Passenger ${i}`);
            isValid = false;
            break;
        }

        passengers.push({
            number: i,
            name: name,
            idNumber: idNumber,
            age: age,
            gender: gender,
            phone: phone,
            email: email,
            buddy: false
        });
    }

    return isValid;
}

function proceedToPayment() {
    if (!validatePassengers()) {
        return;
    }

    loadPaymentPage();
    showPage('paymentPage');
}

function goBackToDashboard() {
    showPage('dashboardPage');
}

function goBackToBooking() {
    showPage('bookingPage');
}

// ========== PAYMENT PAGE ========== 
function loadPaymentPage() {
    // Create summary
    const summary = document.getElementById('paymentSummary');
    let summaryHTML = '';

    passengers.forEach(passenger => {
        const passengerLabel = passenger.buddy ? `${selectedTransport.name} - ${passenger.name} (Reserved)` : `${selectedTransport.name} - ${passenger.name}`;
        summaryHTML += `
            <div class="summary-row">
                <span>${passengerLabel}</span>
                <span>₹${selectedTransport.price}</span>
            </div>
        `;
    });

    summary.innerHTML = summaryHTML;

    // Update total
    document.getElementById('paymentTotal').textContent = `₹${bookingDetails.totalPrice}`;

    // Setup payment method handlers
    setupPaymentMethodHandlers();
}

function setupPaymentMethodHandlers() {
    const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    
    paymentMethods.forEach(method => {
        method.addEventListener('change', (e) => {
            bookingDetails.paymentMethod = e.target.value;
            
            document.getElementById('cardDetails').style.display = 
                e.target.value === 'credit' || e.target.value === 'debit' ? 'block' : 'none';
            document.getElementById('upiDetails').style.display = 
                e.target.value === 'upi' ? 'block' : 'none';
        });
    });

    // Set default display
    document.getElementById('cardDetails').style.display = 'block';
    document.getElementById('upiDetails').style.display = 'none';
}

function validatePaymentDetails() {
    const method = bookingDetails.paymentMethod;

    if (method === 'credit' || method === 'debit') {
        const cardName = document.getElementById('cardName').value.trim();
        const cardNumber = document.getElementById('cardNumber').value.trim();
        const cardExpiry = document.getElementById('cardExpiry').value.trim();
        const cardCVV = document.getElementById('cardCVV').value.trim();

        if (!cardName || !cardNumber || !cardExpiry || !cardCVV) {
            alert('Please fill in all card details');
            return false;
        }

        if (cardNumber.replace(/\s/g, '').length < 13) {
            alert('Please enter a valid card number');
            return false;
        }

        if (!cardExpiry.match(/^\d{2}\/\d{2}$/)) {
            alert('Please enter expiry date in MM/YY format');
            return false;
        }

        if (cardCVV.length !== 3) {
            alert('Please enter a valid CVV');
            return false;
        }
    } else if (method === 'upi') {
        const upiId = document.getElementById('upiId').value.trim();
        if (!upiId || !upiId.includes('@')) {
            alert('Please enter a valid UPI ID');
            return false;
        }
    }

    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value.trim();
    const pincode = document.getElementById('pincode').value.trim();

    if (!address || !city || !pincode) {
        alert('Please fill in billing address details');
        return false;
    }

    if (pincode.length !== 6) {
        alert('Please enter a valid 6-digit pincode');
        return false;
    }

    return true;
}

function completePayment() {
    if (!validatePaymentDetails()) {
        return;
    }

    const paymentDetails = {
        method: bookingDetails.paymentMethod,
        amount: bookingDetails.totalPrice,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
        transactionId: 'TXN' + Math.random().toString(36).substr(2, 9).toUpperCase()
    };

    if (bookingDetails.paymentMethod === 'credit' || bookingDetails.paymentMethod === 'debit') {
        paymentDetails.cardLast4 = document.getElementById('cardNumber').value.trim().slice(-4);
    } else if (bookingDetails.paymentMethod === 'upi') {
        paymentDetails.upiId = document.getElementById('upiId').value.trim();
    }

    loadConfirmationPage(paymentDetails);
    showPage('confirmationPage');
}

// ========== CONFIRMATION PAGE ========== 
function loadConfirmationPage(paymentDetails) {
    const bookingId = 'BK' + Math.random().toString(36).substr(2, 9).toUpperCase();

    // Update booking details
    document.getElementById('confirmationBookingId').textContent = bookingId;
    document.getElementById('confirmationTransportType').textContent = selectedTransport.type;
    document.getElementById('confirmationTransportName').textContent = selectedTransport.name;
    document.getElementById('confirmationDeparture').textContent = selectedTransport.departure;
    document.getElementById('confirmationArrival').textContent = selectedTransport.arrival;
    document.getElementById('confirmationPassengerCount').textContent = passengers.length;
    document.getElementById('confirmationAmount').textContent = `₹${bookingDetails.totalPrice}`;

    // Load passengers list
    const passengersList = document.getElementById('confirmedPassengersList');
    passengersList.innerHTML = '';

    passengers.forEach((passenger, index) => {
        const item = document.createElement('div');
        item.className = 'passenger-item';
        item.innerHTML = `
            <strong>Ticket ${index + 1}:</strong> ${passenger.name} ${passenger.buddy ? '<em>(Reserved Buddy Ticket)</em>' : ''} (ID: ${passenger.idNumber})<br>
            Age: ${passenger.age} | Phone: ${passenger.phone}
        `;
        passengersList.appendChild(item);
    });
}

// ========== INITIALIZATION ========== 
document.addEventListener('DOMContentLoaded', () => {
    // Initialize with login page
    showPage('loginPage');

    // Format card number input
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
    }

    // Format card expiry input
    const cardExpiryInput = document.getElementById('cardExpiry');
    if (cardExpiryInput) {
        cardExpiryInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });
    }
});
