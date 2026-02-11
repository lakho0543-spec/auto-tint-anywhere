// SCHEDULING PAGE SPECIFIC JAVASCRIPT

document.addEventListener('DOMContentLoaded', function() {
    // Service Selection
    const serviceOptions = document.querySelectorAll('.service-option');
    const selectedServices = new Set();
    let totalCost = 0;
    let totalTime = 0;
    
    serviceOptions.forEach(option => {
        option.addEventListener('click', () => {
            const service = option.getAttribute('data-service');
            
            option.classList.toggle('selected');
            if (option.classList.contains('selected')) {
                selectedServices.add(service);
            } else {
                selectedServices.delete(service);
            }
            
            updateBookingSummary();
            updateSteps(1);
        });
    });
    
    // Film Type and Tint Percentage Selection
    document.getElementById('film-type').addEventListener('change', updateBookingSummary);
    document.getElementById('tint-percentage').addEventListener('change', updateBookingSummary);
    
    function updateBookingSummary() {
        const filmType = document.getElementById('film-type').value;
        const tintPercentage = document.getElementById('tint-percentage').value;
        const isCeramic = filmType === 'ceramic';
        
        // Update preview
        document.getElementById('preview-film').textContent = isCeramic ? 'Ceramic (Double Price)' : 'Carbon';
        document.getElementById('preview-percentage').textContent = tintPercentage + '%';
        
        // Calculate total cost and time
        totalCost = 0;
        totalTime = 0;
        let serviceNames = [];
        
        selectedServices.forEach(service => {
            const option = document.querySelector(`.service-option[data-service="${service}"]`);
            if (option) {
                const price = parseFloat(option.getAttribute('data-price')) || 0;
                const time = parseFloat(option.getAttribute('data-time')) || 0;
                const serviceName = option.querySelector('h4').textContent;
                
                serviceNames.push(serviceName);
                totalCost += isCeramic ? price * 2 : price;
                totalTime += time;
            }
        });
        
        // Update preview
        document.getElementById('preview-services').textContent = serviceNames.length > 0 ? serviceNames.join(', ') : 'None selected';
        document.getElementById('preview-time').textContent = totalTime + ' hour' + (totalTime !== 1 ? 's' : '');
        document.getElementById('preview-cost').textContent = '$' + totalCost.toFixed(2);
        
        // Enable/disable submit button
        const submitBtn = document.getElementById('submit-booking');
        submitBtn.disabled = serviceNames.length === 0;
        submitBtn.innerHTML = serviceNames.length > 0 
            ? `<i class="fas fa-calendar-check"></i> Confirm Appointment & Pay $${totalCost.toFixed(2)}` 
            : `<i class="fas fa-calendar-check"></i> Confirm Appointment & Pay`;
    }
    
    // Calendar Generation
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    
    let currentDate = new Date();
    let currentMonth = currentDate.getMonth();
    let currentYear = currentDate.getFullYear();
    
    function generateCalendar(month, year) {
        const calendarGrid = document.getElementById('calendar-grid');
        const currentMonthEl = document.getElementById('current-month');
        
        // Update month display
        currentMonthEl.textContent = `${months[month]} ${year}`;
        
        // Clear existing calendar
        calendarGrid.innerHTML = '';
        
        // Add day headers
        daysOfWeek.forEach(day => {
            const dayHeader = document.createElement('div');
            dayHeader.className = 'day-header';
            dayHeader.textContent = day;
            calendarGrid.appendChild(dayHeader);
        });
        
        // Get first day of month
        const firstDay = new Date(year, month, 1);
        const startingDay = firstDay.getDay();
        
        // Get days in month
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        // Get today's date for comparison
        const today = new Date();
        const todayString = today.toDateString();
        
        // Add empty cells for days before first day of month
        for (let i = 0; i < startingDay; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.className = 'calendar-day disabled';
            calendarGrid.appendChild(emptyDay);
        }
        
        // Add days of month
        for (let day = 1; day <= daysInMonth; day++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            
            const date = new Date(year, month, day);
            const dateString = date.toDateString();
            const dayOfWeek = date.getDay();
            
            // Check if it's today
            if (dateString === todayString) {
                dayElement.classList.add('today');
            }
            
            // Check if date is in the past
            if (date < today) {
                dayElement.classList.add('disabled');
            }
            
            // Mark availability based on business hours
            // Tue-Sat: Only 6:00 PM available
            // Sun-Mon: All day available
            if (dayOfWeek === 2 || dayOfWeek === 3 || dayOfWeek === 4 || dayOfWeek === 5 || dayOfWeek === 6) {
                // Tue-Sat: Only mark as available if not in past
                if (date >= today) {
                    // Available for 6:00 PM only
                } else {
                    dayElement.classList.add('disabled');
                }
            } else if (dayOfWeek === 0 || dayOfWeek === 1) {
                // Sun-Mon: Full day available if not in past
                if (date < today) {
                    dayElement.classList.add('disabled');
                }
            }
            
            dayElement.innerHTML = `<span class="date">${day}</span>`;
            
            // Add click event
            if (!dayElement.classList.contains('disabled')) {
                dayElement.addEventListener('click', () => {
                    document.querySelectorAll('.calendar-day').forEach(d => d.classList.remove('selected'));
                    dayElement.classList.add('selected');
                    
                    // Update steps
                    updateSteps(2);
                    
                    // Generate time slots for selected day
                    generateTimeSlots(dayOfWeek);
                });
            }
            
            calendarGrid.appendChild(dayElement);
        }
    }
    
    // Initialize calendar with current month
    generateCalendar(currentMonth, currentYear);
    
    // Month navigation
    document.getElementById('prev-month').addEventListener('click', () => {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        generateCalendar(currentMonth, currentYear);
    });
    
    document.getElementById('next-month').addEventListener('click', () => {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        generateCalendar(currentMonth, currentYear);
    });
    
    // Generate time slots based on day of week
    function generateTimeSlots(dayOfWeek) {
        const timeSlotsContainer = document.getElementById('time-slots');
        timeSlotsContainer.innerHTML = '';
        
        let timeSlots = [];
        
        if (dayOfWeek === 0 || dayOfWeek === 1) {
            // Sunday-Monday: 10:00 AM - 6:00 PM
            timeSlots = [
                '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', 
                '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'
            ];
        } else if (dayOfWeek >= 2 && dayOfWeek <= 6) {
            // Tuesday-Saturday: Only 6:00 PM
            timeSlots = ['6:00 PM'];
        }
        
        timeSlots.forEach(time => {
            const timeSlot = document.createElement('div');
            timeSlot.className = 'time-slot';
            timeSlot.textContent = time;
            
            // Mark some slots as unavailable (simulating booked slots)
            if (Math.random() > 0.7 && time !== '6:00 PM') {
                timeSlot.classList.add('unavailable');
            }
            
            if (!timeSlot.classList.contains('unavailable')) {
                timeSlot.addEventListener('click', () => {
                    document.querySelectorAll('.time-slot').forEach(t => t.classList.remove('selected'));
                    timeSlot.classList.add('selected');
                    updateSteps(3);
                });
            }
            
            timeSlotsContainer.appendChild(timeSlot);
        });
    }
    
    // Initial time slots for today
    generateTimeSlots(currentDate.getDay());
    
    // Payment Options
    document.querySelectorAll('.payment-option').forEach(option => {
        option.addEventListener('click', () => {
            document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
            option.classList.add('selected');
        });
    });
    
    // Step Management
    function updateSteps(currentStep) {
        const steps = document.querySelectorAll('.step');
        steps.forEach((step, index) => {
            step.classList.remove('active', 'completed');
            if (index < currentStep) {
                step.classList.add('completed');
            } else if (index === currentStep) {
                step.classList.add('active');
            }
        });
    }
    
    // Form Validation
    function validateForm() {
        const requiredFields = ['name', 'phone', 'email', 'address', 'vehicle-year', 'vehicle-make', 'vehicle-model'];
        let isValid = true;
        
        requiredFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (!field.value.trim()) {
                isValid = false;
                field.style.borderColor = 'var(--red)';
            } else {
                field.style.borderColor = '#eee';
            }
        });
        
        // Check if date is selected
        const selectedDate = document.querySelector('.calendar-day.selected');
        if (!selectedDate) {
            isValid = false;
            alert('Please select a date for your appointment.');
        }
        
        // Check if time is selected
        const selectedTime = document.querySelector('.time-slot.selected');
        if (!selectedTime) {
            isValid = false;
            alert('Please select a time slot for your appointment.');
        }
        
        return isValid && selectedServices.size > 0;
    }
    
    // Form Submission
    document.getElementById('submit-booking').addEventListener('click', (e) => {
        e.preventDefault();
        
        if (validateForm()) {
            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value,
                address: document.getElementById('address').value,
                vehicle: `${document.getElementById('vehicle-year').value} ${document.getElementById('vehicle-make').value} ${document.getElementById('vehicle-model').value}`,
                services: Array.from(selectedServices),
                filmType: document.getElementById('film-type').value,
                tintPercentage: document.getElementById('tint-percentage').value,
                totalCost: totalCost,
                totalTime: totalTime,
                notes: document.getElementById('notes').value,
                paymentMethod: document.querySelector('.payment-option.selected').getAttribute('data-payment'),
                deposit: document.querySelector('.payment-option.selected').getAttribute('data-payment') === 'deposit' ? '20' : totalCost.toFixed(2)
            };
            
            // Update steps
            updateSteps(4);
            
            // Hide booking form and show success message
            document.getElementById('booking-form').style.display = 'none';
            document.getElementById('success-message').style.display = 'block';
            
            // In a real application, you would send this data to your server
            console.log('Booking submitted:', formData);
            
            // Scroll to success message
            document.getElementById('success-message').scrollIntoView({ behavior: 'smooth' });
        } else {
            alert('Please fill in all required fields, select at least one service, and choose a date/time for your appointment.');
        }
    });
    
    // Initial update
    updateBookingSummary();
});