
const resultsEl = document.getElementById('results');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearBtn');

let DATA = [];

// load data on page load
fetch('travel_recommendation_api.json')
  .then(r => r.json())
  .then(json => {
    DATA = json;
    // optional: show some featured recommendations
    displayResults(DATA.slice(0,3));
  })
  .catch(err => {
    resultsEl.innerHTML = '<p style="color:red">Failed to load recommendations. Check console for error.</p>';
    console.error(err);
  });

function normalize(s){
  return (s || '').toString().trim().toLowerCase();
}

function search(){
  const q = normalize(searchInput.value);
  if(!q){
    alert('Please enter a search keyword (e.g., beach, temple, India, France)');
    return;
  }
  // match beach/temple keywords or country names or name contains query
  const results = DATA.filter(item => {
    const t = normalize(item.type);
    const country = normalize(item.country);
    const name = normalize(item.name);
    // accept plural forms like 'beaches' by checking startsWith or includes
    if(t.includes(q) || country.includes(q) || name.includes(q)) return true;
    // also accept if query equals 'beaches' -> map to 'beach'
    if(q.endsWith('s') && t.includes(q.slice(0,-1))) return true;
    return false;
  });
  if(results.length === 0){
    resultsEl.innerHTML = '<p>No recommendations found for "' + q + '".</p>';
  } else {
    displayResults(results);
  }
}

function displayResults(items){
  if(!items || items.length === 0) {
    resultsEl.innerHTML = '<p>No recommendations to show.</p>';
    return;
  }
  resultsEl.innerHTML = '';
  items.forEach(it => {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <img src="${it.imageUrl}" alt="${it.name}">
      <div class="body">
        <h3>${it.name}</h3>
        <p class="small">${it.country} • ${it.type}</p>
        <p>${it.description}</p>
        <button onclick="bookNow('${encodeURIComponent(it.name)}')">Book Now</button>
      </div>
    `;
    resultsEl.appendChild(div);
  });
}

function clearResults(){
  searchInput.value = '';
  displayResults(DATA.slice(0,3));
}

function bookNow(name){
  const decoded = decodeURIComponent(name);
  alert('Booking flow placeholder for: ' + decoded + '\n(This project only implements UI + demo JS.)');
}

searchBtn.addEventListener('click', search);
clearBtn.addEventListener('click', clearResults);
// allow Enter key to search
searchInput.addEventListener('keydown', function(e){
  if(e.key === 'Enter') search();
});
