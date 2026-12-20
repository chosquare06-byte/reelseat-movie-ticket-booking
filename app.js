const PRICE_PER_TICKET = 8500;
const SHOWTIMES = ['12:30 PM', '3:45 PM', '6:30 PM', '9:15 PM'];
const ROWS = ['A', 'B', 'C', 'D', 'E', 'F'];
const SEATS_PER_ROW = 8;
const UNAVAILABLE_SEATS = new Set(['A3', 'A4', 'B6', 'C2', 'C3', 'D7', 'E2', 'F8']);

const movies = [
  { id: 'signal', title: { en: 'The Last Signal', my: 'နောက်ဆုံးအချက်ပြ' }, genre: { en: 'Sci-Fi · Adventure', my: 'သိပ္ပံစိတ်ကူးယဉ် · စွန့်စားခန်း' }, duration: '2h 08m', rating: 'PG-13', symbol: 'S', posterClass: 'signal', tag: { en: 'NEW', my: 'အသစ်' } },
  { id: 'moon', title: { en: 'The Paper Moon', my: 'စက္ကူလမင်း' }, genre: { en: 'Drama · Romance', my: 'ဒရာမာ · အချစ်ဇာတ်လမ်း' }, duration: '1h 54m', rating: 'PG', symbol: 'M', posterClass: 'moon', tag: { en: 'DRAMA', my: 'ဒရာမာ' } },
  { id: 'horizon', title: { en: 'Red Horizon', my: 'အနီရောင်မိုးကုပ်စက်ဝိုင်း' }, genre: { en: 'Action · Thriller', my: 'အက်ရှင် · သည်းထိတ်ရင်ဖို' }, duration: '2h 01m', rating: 'PG-13', symbol: 'R', posterClass: 'horizon', tag: { en: 'ACTION', my: 'အက်ရှင်' } },
  { id: 'mi', title: { en: 'Mi', my: 'မီ' }, genre: { en: 'Drama · Myanmar', my: 'ဒရာမာ · မြန်မာ' }, duration: '1h 56m', rating: '2018', symbol: 'မီ', posterClass: 'mi', tag: { en: 'MYANMAR FILM', my: 'မြန်မာရုပ်ရှင်' } },
];

const translations = {
  en: {
    pageTitle: 'ReelSeat | Movie tickets made simple', navLabel: 'Main navigation', navMovies: 'Movies', navBook: 'Book tickets', switchLanguage: 'Switch to Myanmar language', findMovie: 'Find a movie',
    heroEyebrow: 'YOUR NEXT NIGHT OUT', heroTitle: 'Good films.<br><span>Great seats.</span>', heroText: 'Choose a movie, pick your seats, and get your ticket in a few simple steps.', explore: 'Explore what’s showing', admitOne: 'ADMIT ONE', heroCaption: 'THE SHOW<br>STARTS HERE', heroBottomLeft: '01 / CINEMA', heroBottomRight: 'MAKE TONIGHT A MOVIE NIGHT',
    moviesEyebrow: 'ON THE BIG SCREEN', moviesTitle: 'Now showing', moviesNote: 'Pick a film to start your booking.', bookingEyebrow: 'YOUR BOOKING', bookingTitle: 'Choose your seats', bookingHelp: 'Select a showtime, then tap the seats you want.', pickDate: 'Pick a date', dateGroup: 'Choose a screening date', pickTime: 'Pick a showtime', hallLabel: 'Downtown Cinema · Hall 2', timeGroup: 'Choose a showtime',
    subtitleHeading: 'Subtitle language', subtitleLabel: 'Choose the subtitle language shown during the movie', subtitleAria: 'Subtitle language', chooseSeats: 'Choose your seats', seatLegend: 'Seat legend', available: 'Available', selected: 'Selected', unavailable: 'Unavailable', screen: 'SCREEN', seatMap: 'Cinema seat map', seatHint: 'Seat selection is simulated for this demo booking.',
    summaryTop: 'BOOKING SUMMARY', summaryTitle: 'Your movie night', cinema: 'Cinema', date: 'Date', showtime: 'Showtime', seats: 'Seats', subtitles: 'Subtitles', chooseDate: 'Choose a date', chooseTime: 'Choose a time', noneSelected: 'None selected', ticketOne: 'ticket', ticketMany: 'tickets', priceNote: 'Ks 8,500 per ticket · demo price', yourName: 'Your name', namePlaceholder: 'Enter your name', confirmBooking: 'Confirm booking', demoNote: 'Demo only. No payment will be collected.',
    howEyebrow: 'SIMPLE BY DESIGN', howTitle: 'From pick to<br>popcorn.', howMovieTitle: 'Choose your film', howMovieText: 'Browse the current movies and select your favorite.', howSeatsTitle: 'Pick the seats', howSeatsText: 'Choose the seats that work for your group.', howConfirmTitle: 'Confirm the booking', howConfirmText: 'Review your demo ticket details and total.', footerText: 'Movie ticket booking system · Student project prototype', backToTop: 'Back to top ↑',
    closeConfirmation: 'Close confirmation', bookingConfirmed: 'BOOKING CONFIRMED', modalTitle: 'You’re going to the movies.', modalDemo: 'This prototype does not process real payments or reserve real cinema seats.', done: 'Done',
    today: 'TODAY', selectMovie: 'Select {movie}', seatUnavailable: 'Seat {seat}, unavailable', chooseShowtimeFirst: 'Seat {seat}, choose a showtime first', seatStatus: 'Seat {seat}, {status}', seatSelected: 'selected', seatAvailable: 'available', selectedSeatList: 'Selected seats: {seats}', noSeats: 'No seats selected', thankYou: 'Thanks, {name}. Your {movie} booking is ready to review.', bookingCode: 'BOOKING CODE', film: 'FILM', when: 'WHEN', total: 'TOTAL', currency: 'Ks', languageName: 'Myanmar',
  },
  my: {
    pageTitle: 'ReelSeat | ရုပ်ရှင်လက်မှတ်ကို လွယ်ကူစွာ', navLabel: 'အဓိကလမ်းညွှန်', navMovies: 'ရုပ်ရှင်များ', navBook: 'လက်မှတ်မှာရန်', switchLanguage: 'အင်္ဂလိပ်ဘာသာသို့ ပြောင်းရန်', findMovie: 'ရုပ်ရှင်ရှာရန်',
    heroEyebrow: 'ဒီညအတွက် ရုပ်ရှင်တစ်ကား', heroTitle: 'ရုပ်ရှင်ကောင်းများ။<br><span>ထိုင်ခုံကောင်းများ။</span>', heroText: 'ရုပ်ရှင်ရွေးပါ၊ ထိုင်ခုံရွေးပါ၊ အဆင့်အနည်းငယ်နဲ့ လက်မှတ်မှာယူပါ။', explore: 'ပြသနေသောရုပ်ရှင်များ ကြည့်ရန်', admitOne: 'လူတစ်ဦးစာ', heroCaption: 'ရုပ်ရှင်ညကို<br>ဒီမှာစတင်ပါ', heroBottomLeft: '၀၁ / ရုပ်ရှင်ရုံ', heroBottomRight: 'ဒီညကို ရုပ်ရှင်ညအဖြစ် ဖြတ်သန်းပါ',
    moviesEyebrow: 'ရုပ်ရှင်ရုံတွင် ပြသနေသည်', moviesTitle: 'လက်ရှိပြသနေသောရုပ်ရှင်များ', moviesNote: 'လက်မှတ်မှာယူရန် ရုပ်ရှင်တစ်ကား ရွေးပါ။', bookingEyebrow: 'သင့်လက်မှတ်မှာယူမှု', bookingTitle: 'ထိုင်ခုံရွေးပါ', bookingHelp: 'ပြသချိန်ရွေးပြီး လိုချင်သောထိုင်ခုံများကို နှိပ်ပါ။', pickDate: 'ရက်စွဲရွေးပါ', dateGroup: 'ရုပ်ရှင်ပြသမည့်ရက် ရွေးရန်', pickTime: 'ပြသချိန်ရွေးပါ', hallLabel: 'ဒေါင်းတောင်းရုပ်ရှင်ရုံ · ခန်းမ ၂', timeGroup: 'ရုပ်ရှင်ပြသချိန် ရွေးရန်',
    subtitleHeading: 'စာတန်းထိုးဘာသာစကား', subtitleLabel: 'ရုပ်ရှင်ကြည့်စဉ် ပြသမည့်စာတန်းထိုးဘာသာကို ရွေးပါ', subtitleAria: 'စာတန်းထိုးဘာသာစကား', chooseSeats: 'ထိုင်ခုံရွေးပါ', seatLegend: 'ထိုင်ခုံအညွှန်း', available: 'လွတ်နေသည်', selected: 'ရွေးထားသည်', unavailable: 'မရနိုင်ပါ', screen: 'ရုပ်ရှင်ပြသမျက်နှာပြင်', seatMap: 'ရုပ်ရှင်ရုံထိုင်ခုံမြေပုံ', seatHint: 'ဤနမူနာတွင် ထိုင်ခုံရွေးချယ်မှုကိုသာ ပြသထားသည်။',
    summaryTop: 'မှာယူမှုအကျဉ်းချုပ်', summaryTitle: 'သင့်ရုပ်ရှင်ည', cinema: 'ရုပ်ရှင်ရုံ', date: 'ရက်စွဲ', showtime: 'ပြသချိန်', seats: 'ထိုင်ခုံများ', subtitles: 'စာတန်းထိုး', chooseDate: 'ရက်စွဲရွေးပါ', chooseTime: 'အချိန်ရွေးပါ', noneSelected: 'မရွေးရသေးပါ', ticketOne: 'လက်မှတ်', ticketMany: 'လက်မှတ်', priceNote: 'လက်မှတ်တစ်စောင် ၈,၅၀၀ ကျပ် · နမူနာဈေးနှုန်း', yourName: 'သင့်အမည်', namePlaceholder: 'အမည်ထည့်ပါ', confirmBooking: 'လက်မှတ်မှာယူမှု အတည်ပြုရန်', demoNote: 'နမူနာသာဖြစ်သည်။ ငွေပေးချေမှု မပြုလုပ်ပါ။',
    howEyebrow: 'ရိုးရှင်းလွယ်ကူစွာ', howTitle: 'ရုပ်ရှင်ရွေးပြီး<br>ပေါက်ပေါက်စားကြမယ်။', howMovieTitle: 'ရုပ်ရှင်ရွေးပါ', howMovieText: 'လက်ရှိပြသနေသောရုပ်ရှင်များထဲမှ ကြိုက်နှစ်သက်ရာကို ရွေးပါ။', howSeatsTitle: 'ထိုင်ခုံရွေးပါ', howSeatsText: 'မိမိတို့အဖွဲ့အတွက် အဆင်ပြေသောထိုင်ခုံများကို ရွေးပါ။', howConfirmTitle: 'မှာယူမှုအတည်ပြုပါ', howConfirmText: 'နမူနာလက်မှတ်အသေးစိတ်နဲ့ စုစုပေါင်းကျသင့်ငွေကို စစ်ဆေးပါ။', footerText: 'ရုပ်ရှင်လက်မှတ်မှာယူမှုစနစ် · ကျောင်းသားပရောဂျက်နမူနာ', backToTop: 'အပေါ်သို့ ပြန်သွားရန် ↑',
    closeConfirmation: 'အတည်ပြုချက်ပိတ်ရန်', bookingConfirmed: 'မှာယူမှု အတည်ပြုပြီးပါပြီ', modalTitle: 'ရုပ်ရှင်ကြည့်ရန် အသင့်ဖြစ်ပါပြီ။', modalDemo: 'ဤနမူနာသည် တကယ့်ငွေပေးချေမှု မပြုလုပ်ပါ၊ ရုပ်ရှင်ရုံထိုင်ခုံကိုလည်း အမှန်တကယ် မမှာယူပါ။', done: 'ပြီးပါပြီ',
    today: 'ယနေ့', selectMovie: '{movie} ကိုရွေးရန်', seatUnavailable: 'ထိုင်ခုံ {seat}၊ မရနိုင်ပါ', chooseShowtimeFirst: 'ထိုင်ခုံ {seat}၊ ပြသချိန်ကို အရင်ရွေးပါ', seatStatus: 'ထိုင်ခုံ {seat}၊ {status}', seatSelected: 'ရွေးထားသည်', seatAvailable: 'လွတ်နေသည်', selectedSeatList: 'ရွေးထားသောထိုင်ခုံများ - {seats}', noSeats: 'ထိုင်ခုံမရွေးရသေးပါ', thankYou: 'ကျေးဇူးတင်ပါတယ် {name}။ {movie} လက်မှတ်မှာယူမှုကို စစ်ဆေးနိုင်ပါပြီ။', bookingCode: 'မှာယူမှုကုဒ်', film: 'ရုပ်ရှင်', when: 'အချိန်', total: 'စုစုပေါင်း', currency: 'ကျပ်', languageName: 'အင်္ဂလိပ်',
  },
};

const state = {
  movieId: movies[0].id,
  date: '',
  time: '',
  subtitle: 'my',
  seats: new Set(),
  language: getSavedLanguage(),
  lastFocusedElement: null,
};

function getSavedLanguage() {
  try {
    return localStorage.getItem('reelseat-language') === 'my' ? 'my' : 'en';
  } catch {
    return 'en';
  }
}

const elements = {
  languageToggle: document.querySelector('#language-toggle'),
  movieGrid: document.querySelector('#movie-grid'),
  dateList: document.querySelector('#date-list'),
  timeList: document.querySelector('#time-list'),
  subtitleSelect: document.querySelector('#subtitle-language'),
  seatMap: document.querySelector('#seat-map'),
  summaryPoster: document.querySelector('#summary-poster'),
  summaryTitle: document.querySelector('#summary-movie-title'),
  summaryMeta: document.querySelector('#summary-movie-meta'),
  summaryCinema: document.querySelector('#summary-cinema'),
  summaryDate: document.querySelector('#summary-date'),
  summaryTime: document.querySelector('#summary-time'),
  summarySeats: document.querySelector('#summary-seats'),
  summarySubtitle: document.querySelector('#summary-subtitle'),
  summaryTotal: document.querySelector('#summary-total'),
  ticketCount: document.querySelector('#ticket-count'),
  nameInput: document.querySelector('#customer-name'),
  confirmButton: document.querySelector('#confirm-button'),
  modal: document.querySelector('#confirmation-modal'),
  modalDescription: document.querySelector('#confirmation-description'),
  modalTicket: document.querySelector('#confirmation-ticket'),
  modalClose: document.querySelector('#modal-close'),
  modalDone: document.querySelector('#modal-done'),
};

function t(key) {
  return translations[state.language][key] ?? key;
}

function fill(template, values) {
  return Object.entries(values).reduce((result, [key, value]) => result.replaceAll(`{${key}}`, value), template);
}

function locale() {
  return state.language === 'my' ? 'my-MM' : 'en-US';
}

function localizedNumber(value) {
  return Number(value).toLocaleString(locale(), { useGrouping: true });
}

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function displayDate(dateKey, options = { weekday: 'short', month: 'short', day: 'numeric' }) {
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString(locale(), options);
}

function getSelectedMovie() {
  return movies.find(movie => movie.id === state.movieId) ?? movies[0];
}

function movieText(movie, field) {
  return movie[field][state.language];
}

function formatPrice(amount) {
  return state.language === 'my' ? `${localizedNumber(amount)} ${t('currency')}` : `${t('currency')} ${localizedNumber(amount)}`;
}

function applyTranslations() {
  document.documentElement.lang = state.language;
  document.title = t('pageTitle');
  elements.languageToggle.textContent = state.language === 'en' ? 'မြန်မာ' : 'English';
  elements.languageToggle.setAttribute('aria-label', t('switchLanguage'));

  document.querySelectorAll('[data-i18n]').forEach(node => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach(node => {
    node.innerHTML = t(node.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(node => {
    node.setAttribute('aria-label', t(node.dataset.i18nAria));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(node => {
    node.setAttribute('placeholder', t(node.dataset.i18nPlaceholder));
  });
  elements.subtitleSelect.setAttribute('aria-label', t('subtitleAria'));
  elements.subtitleSelect.querySelector('[value="my"]').textContent = 'မြန်မာ';
  renderMovies();
  renderDates();
  renderTimes();
  renderSeats();
  renderSummary();
}

function renderMovies() {
  elements.movieGrid.innerHTML = movies.map(movie => `
    <button class="movie-card" type="button" data-movie-id="${movie.id}" aria-pressed="${movie.id === state.movieId}" aria-label="${fill(t('selectMovie'), { movie: movieText(movie, 'title') })}">
      <span class="poster ${movie.posterClass}" aria-hidden="true">
        <span class="poster-code">REELSEAT ORIGINAL</span>
        <span class="poster-tag">${movie.tag[state.language]}</span>
        <span class="poster-symbol">${movie.symbol}</span>
        <span class="poster-title">${movieText(movie, 'title')}</span>
      </span>
      <span class="movie-info">
        <span class="movie-copy"><span class="movie-title">${movieText(movie, 'title')}</span><span class="movie-meta">${movieText(movie, 'genre')} · ${movie.duration}</span></span>
        <span class="movie-rating">${movie.rating}</span>
      </span>
      <span class="selected-indicator">✓ ${t('selected').toLocaleUpperCase(locale())}</span>
    </button>
  `).join('');

  elements.movieGrid.querySelectorAll('[data-movie-id]').forEach(button => {
    button.addEventListener('click', () => {
      state.movieId = button.dataset.movieId;
      state.seats.clear();
      renderMovies();
      renderSeats();
      renderSummary();
    });
  });
}

function renderDates() {
  const dates = Array.from({ length: 5 }, (_, offset) => {
    const date = new Date();
    date.setDate(date.getDate() + offset);
    const weekday = offset === 0 ? t('today') : date.toLocaleDateString(locale(), { weekday: 'short' });
    return {
      key: localDateKey(date),
      weekday: state.language === 'en' ? weekday.toUpperCase() : weekday,
      day: date.toLocaleDateString(locale(), { day: 'numeric' }),
      month: date.toLocaleDateString(locale(), { month: 'short' }),
    };
  });
  if (!state.date) state.date = dates[0].key;

  elements.dateList.innerHTML = dates.map(date => `
    <button class="date-button" type="button" data-date="${date.key}" aria-pressed="${date.key === state.date}" aria-label="${displayDate(date.key)}">
      <span class="date-weekday">${date.weekday}</span><span class="date-number">${date.day}</span><span class="date-month">${date.month}</span>
    </button>
  `).join('');

  elements.dateList.querySelectorAll('[data-date]').forEach(button => {
    button.addEventListener('click', () => {
      state.date = button.dataset.date;
      state.seats.clear();
      renderDates();
      renderSeats();
      renderSummary();
    });
  });
}

function renderTimes() {
  elements.timeList.innerHTML = SHOWTIMES.map(time => `
    <button class="time-button" type="button" data-time="${time}" aria-pressed="${time === state.time}">${time}</button>
  `).join('');

  elements.timeList.querySelectorAll('[data-time]').forEach(button => {
    button.addEventListener('click', () => {
      state.time = button.dataset.time;
      state.seats.clear();
      renderTimes();
      renderSeats();
      renderSummary();
    });
  });
}

function seatIsUnavailable(seatId) {
  return UNAVAILABLE_SEATS.has(seatId);
}

function renderSeats() {
  elements.seatMap.innerHTML = ROWS.map(row => `
    <span class="row-label" aria-hidden="true">${row}</span>
    ${Array.from({ length: SEATS_PER_ROW }, (_, index) => {
      const seatId = `${row}${index + 1}`;
      const unavailable = seatIsUnavailable(seatId);
      const selected = state.seats.has(seatId);
      const disabled = unavailable || !state.time;
      const label = unavailable
        ? fill(t('seatUnavailable'), { seat: seatId })
        : !state.time
          ? fill(t('chooseShowtimeFirst'), { seat: seatId })
          : fill(t('seatStatus'), { seat: seatId, status: t(selected ? 'seatSelected' : 'seatAvailable') });
      return `<button class="seat" type="button" data-seat="${seatId}" aria-label="${label}" aria-pressed="${selected}" ${disabled ? 'disabled' : ''}>${index + 1}</button>`;
    }).join('')}
  `).join('');

  elements.seatMap.querySelectorAll('[data-seat]').forEach(button => {
    button.addEventListener('click', () => {
      const seatId = button.dataset.seat;
      if (state.seats.has(seatId)) state.seats.delete(seatId);
      else state.seats.add(seatId);
      renderSeats();
      renderSummary();
      elements.seatMap.querySelector(`[data-seat="${seatId}"]`)?.focus();
    });
  });
}

function renderSummary() {
  const movie = getSelectedMovie();
  const selectedSeats = [...state.seats].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  elements.summaryPoster.className = `summary-poster ${movie.posterClass}`;
  elements.summaryPoster.textContent = movie.symbol;
  elements.summaryTitle.textContent = movieText(movie, 'title');
  elements.summaryMeta.textContent = `${movieText(movie, 'genre')} · ${movie.duration}`;
  elements.summaryCinema.textContent = t('hallLabel');
  elements.summaryDate.textContent = state.date ? displayDate(state.date, { weekday: 'short', month: 'short', day: 'numeric' }) : t('chooseDate');
  elements.summaryTime.textContent = state.time || t('chooseTime');
  elements.summarySeats.textContent = selectedSeats.length ? selectedSeats.join(', ') : t('noneSelected');
  elements.summarySeats.setAttribute('aria-label', selectedSeats.length ? fill(t('selectedSeatList'), { seats: selectedSeats.join(', ') }) : t('noSeats'));
  if (state.subtitle === 'en') elements.summarySubtitle.textContent = state.language === 'my' ? 'အင်္ဂလိပ်' : 'English';
  else elements.summarySubtitle.textContent = state.language === 'my' ? 'မြန်မာ' : 'Myanmar';
  elements.summaryTotal.textContent = formatPrice(selectedSeats.length * PRICE_PER_TICKET);
  elements.ticketCount.textContent = `${localizedNumber(selectedSeats.length)} ${selectedSeats.length === 1 ? t('ticketOne') : t('ticketMany')}`;
  elements.confirmButton.disabled = !state.time || selectedSeats.length === 0 || elements.nameInput.value.trim().length < 2;
}

function openConfirmation() {
  const movie = getSelectedMovie();
  const name = elements.nameInput.value.trim();
  const seats = [...state.seats].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  if (!state.time || !seats.length || name.length < 2) return;

  const bookingCode = `RS-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  elements.modalDescription.textContent = fill(t('thankYou'), { name, movie: movieText(movie, 'title') });
  const subtitleName = state.subtitle === 'my' ? (state.language === 'my' ? 'မြန်မာ' : 'Myanmar') : (state.language === 'my' ? 'အင်္ဂလိပ်' : 'English');
  const rows = [
    [t('bookingCode'), bookingCode],
    [t('film'), movieText(movie, 'title')],
    [t('when'), `${displayDate(state.date)} · ${state.time}`],
    [t('seats'), seats.join(', ')],
    [t('subtitles'), subtitleName],
    [t('total'), formatPrice(seats.length * PRICE_PER_TICKET)],
  ];
  elements.modalTicket.replaceChildren(...rows.map(([label, value]) => {
    const line = document.createElement('div');
    const strong = document.createElement('strong');
    strong.textContent = label;
    line.append(strong, ` · ${value}`);
    return line;
  }));
  state.lastFocusedElement = document.activeElement;
  elements.modal.hidden = false;
  document.body.classList.add('modal-open');
  elements.modalDone.focus();
}

function closeConfirmation() {
  elements.modal.hidden = true;
  document.body.classList.remove('modal-open');
  state.lastFocusedElement?.focus?.();
}

function initialize() {
  elements.languageToggle.addEventListener('click', () => {
    state.language = state.language === 'en' ? 'my' : 'en';
    try {
      localStorage.setItem('reelseat-language', state.language);
    } catch {
      // The language switch still works for this session when storage is blocked.
    }
    applyTranslations();
  });
  elements.subtitleSelect.value = state.subtitle;
  elements.subtitleSelect.addEventListener('change', () => {
    state.subtitle = elements.subtitleSelect.value;
    renderSummary();
  });
  elements.nameInput.addEventListener('input', renderSummary);
  elements.confirmButton.addEventListener('click', openConfirmation);
  elements.modalClose.addEventListener('click', closeConfirmation);
  elements.modalDone.addEventListener('click', closeConfirmation);
  elements.modal.addEventListener('click', event => {
    if (event.target === elements.modal) closeConfirmation();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !elements.modal.hidden) closeConfirmation();
  });
  applyTranslations();
}

initialize();
