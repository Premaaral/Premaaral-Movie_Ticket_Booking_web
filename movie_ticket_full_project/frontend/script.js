const movies = [
  {
    id: 1,
    name: "Avengers: Doomsday",
    poster: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQTvSLros7ln6WYbPtTdfkeCvaEf9LOFy0b3AOuetXJu-ouFWU1A7JrYehNQKBm_-9-ceCoKWTAwnxaLGKKevnNX0XErC6GxkLxHAcyAwF_MQ",
    showtimes: ["10:00 AM", "2:00 PM", "6:00 PM"],
    ticketPrice: 190,
  },
  {
    id: 2,
    name: "Avatar 3",
    poster: "https://i.ytimg.com/vi/v6QgmSOBzkk/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAlsZWJpJ4lWi3ZZN40YbjaAHHCmg",
    showtimes: ["11:00 AM", "3:00 PM", "7:00 PM"],
    ticketPrice: 190,
  },
  {
    id: 3,
    name: "Jana Nayagan",
    poster: "https://static.moviecrow.com/gallery/20250324/244072-jana.jpg",
    showtimes: ["12:00 PM", "4:00 PM", "8:00 PM"],
    ticketPrice: 190,
  },
  {
    id: 4,
    name: "Coolie",
    poster: "https://upload.wikimedia.org/wikipedia/en/a/a8/Coolie_%282025_film%29_poster.jpg",
    showtimes: ["10:00 AM", "2:00 PM", "6:00 PM"],
    ticketPrice: 190,
  },
  {
    id: 5,
    name: "F1",
    poster: "https://upload.wikimedia.org/wikipedia/en/3/38/F1_%282025_film%29.png",
    showtimes: ["11:00 AM", "3:00 PM", "7:00 PM"],
    ticketPrice: 190,
  },
  {
    id: 6,
    name: "Superman",
    poster: "https://upload.wikimedia.org/wikipedia/en/3/32/Superman_%282025_film%29_poster.jpg",
    showtimes: ["12:00 PM", "4:00 PM", "8:00 PM"],
    ticketPrice: 190,
  },
  {
    id: 7,
    name: "Weapon",
    poster: "https://upload.wikimedia.org/wikipedia/en/6/6d/Weapons_film_2025.jpeg",
    showtimes: ["10:00 AM", "2:00 PM", "6:00 PM"],
    ticketPrice: 190,
  },
  {
    id: 8,
    name: "Together",
    poster: "https://upload.wikimedia.org/wikipedia/en/e/e0/Together_film_poster.jpg",
    showtimes: ["11:00 AM", "3:00 PM", "7:00 PM"],
    ticketPrice: 190,
  },
  {
    id: 9,
    name: "Paramsundari",
    poster: "https://upload.wikimedia.org/wikipedia/en/6/6b/Param_Sundari_poster.jpg",
    showtimes: ["12:00 PM", "4:00 PM", "8:00 PM"],
    ticketPrice: 190,
  },
];

const moviesGrid = document.getElementById("movies");
const seatModal = document.getElementById("seat-modal");
const closeModal = document.getElementById("close-modal");
const movieTitle = document.getElementById("movie-title");
const showtimeDisplay = document.getElementById("showtime");
const seatGrid = document.getElementById("seat-grid");
const ticketPriceDisplay = document.getElementById("ticket-price");
const selectedSeatsDisplay = document.getElementById("selected-seats");
const totalPriceDisplay = document.getElementById("total-price");
const bookTicketsBtn = document.getElementById("book-tickets");
const summarySection = document.getElementById("summary");
const summaryMovie = document.getElementById("summary-movie");
const summaryShowtime = document.getElementById("summary-showtime");
const summarySeats = document.getElementById("summary-seats");
const summaryTotal = document.getElementById("summary-total");
const newBookingBtn = document.getElementById("new-booking");

const paymentModal = document.getElementById("payment-modal");
const closePayment = document.getElementById("close-payment");
const confirmPaymentBtn = document.getElementById("confirm-payment");

let selectedMovie = null;
let selectedShowtime = null;
let selectedSeats = [];
let currentBooking = null;

function renderMovies() {
  moviesGrid.innerHTML = movies
    .map(
      (movie) => `
        <div class="movie-card">
          <img src="${movie.poster}" alt="${movie.name}">
          <h3>${movie.name}</h3>
          <select onchange="openSeatModal(${movie.id}, this.value)">
            <option value="">Select Showtime</option>
            ${movie.showtimes
              .map((time) => `<option value="${time}">${time}</option>`)
              .join("")}
          </select>
        </div>
      `
    )
    .join("");
}

function openSeatModal(movieId, showtime) {
  if (!showtime) return;
  selectedMovie = movies.find((m) => m.id === movieId);
  selectedShowtime = showtime;
  selectedSeats = [];
  movieTitle.textContent = selectedMovie.name;
  showtimeDisplay.textContent = `Showtime: ${showtime}`;
  ticketPriceDisplay.textContent = `${selectedMovie.ticketPrice}`;
  selectedSeatsDisplay.textContent = "0";
  totalPriceDisplay.textContent = "0";
  seatModal.classList.remove("hidden");
  renderSeats();
}

function renderSeats() {
  seatGrid.innerHTML = "";
  const occupiedSeats = ["A3", "B5", "C2", "D4"];
  for (let row = 0; row < 5; row++) {
    for (let col = 1; col <= 10; col++) {
      const seatId = `${String.fromCharCode(65 + row)}${col}`;
      const isOccupied = occupiedSeats.includes(seatId);
      const isSelected = selectedSeats.includes(seatId);
      const seat = document.createElement("div");
      seat.className = `seat ${isOccupied ? "occupied" : ""} ${isSelected ? "selected" : ""}`;
      seat.textContent = seatId;
      if (!isOccupied) {
        seat.addEventListener("click", () => toggleSeat(seatId));
      }
      seatGrid.appendChild(seat);
    }
  }
}

function toggleSeat(seatId) {
  if (selectedSeats.includes(seatId)) {
    selectedSeats = selectedSeats.filter((id) => id !== seatId);
  } else {
    selectedSeats.push(seatId);
  }
  selectedSeatsDisplay.textContent = selectedSeats.length;
  totalPriceDisplay.textContent = `${(selectedSeats.length * selectedMovie.ticketPrice).toFixed(2)}`;
  renderSeats();
}

bookTicketsBtn.addEventListener("click", () => {
  if (selectedSeats.length === 0) {
    alert("Please select at least one seat.");
    return;
  }

  currentBooking = {
    movie: selectedMovie.name,
    showtime: selectedShowtime,
    seats: selectedSeats,
    total: (selectedSeats.length * selectedMovie.ticketPrice).toFixed(2),
  };

  seatModal.classList.add("hidden");
  paymentModal.classList.remove("hidden");
});

confirmPaymentBtn.addEventListener("click", () => {
  const selectedPayment = document.querySelector('input[name="payment"]:checked');
  if (!selectedPayment) {
    alert("Please select a payment method.");
    return;
  }

  const paymentMethod = selectedPayment.value;
  currentBooking.paymentMethod = paymentMethod;

  localStorage.setItem("booking", JSON.stringify(currentBooking));
  showSummary(currentBooking);

  paymentModal.classList.add("hidden");
  alert(`✅ Payment successful via ${paymentMethod}!`);
});

function showSummary(booking) {
  summaryMovie.textContent = `Movie: ${booking.movie}`;
  summaryShowtime.textContent = `Showtime: ${booking.showtime}`;
  summarySeats.textContent = `Seats: ${booking.seats.join(", ")}`;
  summaryTotal.textContent = `Total: ₹${booking.total} (${booking.paymentMethod})`;
  summarySection.classList.remove("hidden");
}

newBookingBtn.addEventListener("click", () => {
  summarySection.classList.add("hidden");
  selectedSeats = [];
  renderMovies();
});

closeModal.addEventListener("click", () => {
  seatModal.classList.add("hidden");
});

closePayment.addEventListener("click", () => {
  paymentModal.classList.add("hidden");
});

renderMovies();
