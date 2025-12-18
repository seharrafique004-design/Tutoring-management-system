class BookingSystem {
    constructor() {
        this.bookings = JSON.parse(localStorage.getItem('bookings')) || [];
        this.tutors = this.getTutors();
    }
    
    getTutors() {
        return [
            {
                id: 1,
                name: 'Dr. Sarah Johnson',
                subject: 'Mathematics',
                availableSlots: [
                    { date: '2024-12-20', time: '10:00', duration: '1 hour' },
                    { date: '2024-12-20', time: '14:00', duration: '1 hour' },
                    { date: '2024-12-21', time: '11:00', duration: '1 hour' }
                ],
                hourlyRate: 1500
            },
            {
                id: 2,
                name: 'Prof. David Lee',
                subject: 'Computer Science',
                availableSlots: [
                    { date: '2024-12-20', time: '09:00', duration: '1.5 hours' },
                    { date: '2024-12-21', time: '15:00', duration: '1.5 hours' },
                    { date: '2024-12-22', time: '10:00', duration: '1.5 hours' }
                ],
                hourlyRate: 2000
            },
            {
                id: 3,
                name: 'Ms. Priya Sharma',
                subject: 'English',
                availableSlots: [
                    { date: '2024-12-20', time: '16:00', duration: '1 hour' },
                    { date: '2024-12-21', time: '12:00', duration: '1 hour' },
                    { date: '2024-12-22', time: '18:00', duration: '1 hour' }
                ],
                hourlyRate: 1200
            }
        ];
    }
    
    bookClass(tutorId, slot, studentId) {
        const booking = {
            id: Date.now(),
            tutorId,
            studentId,
            slot,
            status: 'confirmed',
            bookingDate: new Date().toISOString(),
            meetingLink: this.generateMeetingLink()
        };
        
        this.bookings.push(booking);
        localStorage.setItem('bookings', JSON.stringify(this.bookings));
        
        // Send confirmation email (simulated)
        this.sendConfirmationEmail(booking);
        
        return booking;
    }
    
    generateMeetingLink() {
        return `https://meet.educonnect.com/${Math.random().toString(36).substr(2, 9)}`;
    }
    
    sendConfirmationEmail(booking) {
        const tutor = this.tutors.find(t => t.id === booking.tutorId);
        console.log(`Email sent: Class booked with ${tutor.name} on ${booking.slot.date} at ${booking.slot.time}`);
    }
    
    getStudentBookings(studentId) {
        return this.bookings.filter(booking => booking.studentId === studentId);
    }
    
    cancelBooking(bookingId) {
        const booking = this.bookings.find(b => b.id === bookingId);
        if (booking) {
            booking.status = 'cancelled';
            localStorage.setItem('bookings', JSON.stringify(this.bookings));
            return true;
        }
        return false;
    }
    
    getAvailableTutors(subject) {
        if (!subject) return this.tutors;
        return this.tutors.filter(tutor => 
            tutor.subject.toLowerCase().includes(subject.toLowerCase())
        );
    }
}

// Usage example
const bookingSystem = new BookingSystem();