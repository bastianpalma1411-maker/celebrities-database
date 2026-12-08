const SHEET_ID =
  "1wWydsOHKeGV34m50w7FdQLnVFd2r1hvt342hL6gCHgc";

const SHEET_NAME =
  "Celebrities";

const url =
`https://opensheet.elk.sh/${SHEET_ID}/${SHEET_NAME}`;

// IMAGE ID FIX
function getImageId(url){

  if(!url)
    return "";

  url = url.trim();

  let match =
    url.match(/[?&]id=([^&]+)/);

  if(match){
    return match[1].trim();
  }

  match =
    url.match(/\/d\/([^/]+)/);

  if(match){
    return match[1].trim();
  }

  match =
    url.match(/uc\?id=([^&]+)/);

  if(match){
    return match[1].trim();
  }

  match =
    url.match(/thumbnail\?id=([^&]+)/);

  if(match){
    return match[1].trim();
  }

  // Si viene solo el ID
  if(
    !url.includes("http") &&
    url.length > 20
  ){
    return url.trim();
  }

  return "";
}

// COUNTRY FLAGS
const countryFlags = {

  "Argentina":"🇦🇷",
  "Australia":"🇦🇺",
  "Austria":"🇦🇹",
  "Barbados":"🇧🇧",
  "Belgium":"🇧🇪",
  "Benin":"🇧🇯",
  "Bermuda":"🇧🇲",
  "Brazil":"🇧🇷",
  "Bulgaria":"🇧🇬",
  "Cameroon":"🇨🇲",
  "Canada":"🇨🇦",
  "Chile":"🇨🇱",
  "China":"🇨🇳",
  "Colombia":"🇨🇴",
  "Croatia":"🇭🇷",
  "Cuba":"🇨🇺",
  "Czech Republic":"🇨🇿",
  "Denmark":"🇩🇰",
  "Egypt":"🇪🇬",
  "England":"gb-eng",
  "France":"🇫🇷",
  "Georgia":"🇬🇪",
  "Germany":"🇩🇪",
  "Guatemala":"🇬🇹",
  "Hong Kong":"🇭🇰",
  "Iceland":"🇮🇸",
  "India":"🇮🇳",
  "Ireland":"🇮🇪",
  "Israel":"🇮🇱",
  "Italy":"🇮🇹",
  "Ivory Coast":"🇨🇮",
  "Jamaica":"🇯🇲",
  "Japan":"🇯🇵",
  "Jersey":"🇯🇪",
  "Kosovo":"🇽🇰",
  "Lebanon":"🇱🇧",
  "Malaysia":"🇲🇾",
  "Mexico":"🇲🇽",
  "Monaco":"🇲🇨",
  "Morocco":"🇲🇦",
  "Netherlands":"🇳🇱",
  "New Zealand":"🇳🇿",
  "Nigeria":"🇳🇬",
  "North Macedonia":"🇲🇰",
  "Oman":"🇴🇲",
  "Panama":"🇵🇦",
  "Philippines":"🇵🇭",
  "Poland":"🇵🇱",
  "Portugal":"🇵🇹",
  "Puerto Rico":"🇵🇷",
  "Romania":"🇷🇴",
  "Russia":"🇷🇺",
  "Scotland":"gb-sct",
  "Serbia":"🇷🇸",
  "Singapore":"🇸🇬",
  "Slovakia":"🇸🇰",
  "Slovenia":"🇸🇮",
  "South Africa":"🇿🇦",
  "South Korea":"🇰🇷",
  "Spain":"🇪🇸",
  "Sudan":"🇸🇩",
  "Sweden":"🇸🇪",
  "Switzerland":"🇨🇭",
  "Taiwan":"🇹🇼",
  "Trinidad and Tobago":"🇹🇹",
  "Turkey":"🇹🇷",
  "Ukraine":"🇺🇦",
  "United States":"🇺🇸",
  "Uruguay":"🇺🇾",
  "Uzbekistan":"🇺🇿",
  "Vietnam":"🇻🇳",
  "Wales":"gb-wls",
  "Zanzibar":"🇹🇿",
  "Algeria":"🇩🇿",
  "Ethiopia":"🇪🇹",
  "Finland":"🇫🇮",
  "Greece":"🇬🇷",
  "Haiti":"🇭🇹",
  "Isle of Man":"🇮🇲",
  "Norway":"🇳🇴",
  "Pakistan":"🇵🇰",
  "Northern Ireland":"gb-nir",
  "Dominican Republic":"🇩🇴",
  "Gibraltar":"🇬🇮",
  "Iran":"🇮🇷",
  "Namibia":"🇳🇦",
  "Somalia":"🇸🇴",
  "Venezuela":"🇻🇪",
  "Bosnia and Herzegovina":"🇧🇦",
  "Hungary":"🇭🇺",
  "Latvia":"🇱🇻",
  "Nicaragua":"🇳🇮",
  "Tunisia":"🇹🇳",
};

fetch(url)
.then(res => res.json())
.then(data => {

  const container =
    document.getElementById(
      "countryButtons"
    );

  const uniqueCountries =
    [...new Set(
      data
      .map(c => c.BirthPlace)
      .filter(Boolean)
    )]
    .sort();

  let html = "";

  uniqueCountries
  .forEach(country => {

    html += `
      <button
        class="occupation-btn"
        onclick="
          filterCountry(
            '${country.replace(/'/g,"\\'")}'
          )
        "
      >

        <img
          class="country-flag"
          src="
https://flagcdn.com/24x18/${getCountryCode(country)}.png
          "
        >

        ${country}

      </button>
    `;
  });

  container.innerHTML =
    html;

  window.allCelebrities =
    data;
});

function filterCountry(
  country
){

  document.getElementById(
    "countryButtons"
  ).style.display =
    "none";

  const filtered =
    window.allCelebrities
    .filter(c =>
      c.BirthPlace ===
      country
    );

  const results =
    document.getElementById(
      "countryResults"
    );

  let html = `

    <button
      class="back-btn"
      onclick="showCountries()"
    >
      ← Back to Countries
    </button>

    <h2 class="country-title">

      <img
        class="country-title-flag"
        src="
https://flagcdn.com/24x18/${getCountryCode(country)}.png
        "
      >

      ${country}

    </h2>
  `;

  filtered.forEach(celeb => {

    html += `
      <div
        class="mini-card"
        onclick="
          window.location.href=
          'profile.html?id=${celeb.ID}'
        "
      >

        <img
          src="https://lh3.googleusercontent.com/d/${getImageId(celeb.URL)}=w300"
        >

        <p>
          ${celeb.Name}
        </p>

      </div>
    `;
  });

  results.innerHTML =
    html;
}

function showCountries(){

  document.getElementById(
    "countryButtons"
  ).style.display =
    "flex";

  document.getElementById(
    "countryResults"
  ).innerHTML =
    "";
}

function getCountryCode(
  country
){

  const codes = {

    "Argentina":"ar",
    "Australia":"au",
    "Austria":"at",
    "Barbados":"bb",
    "Belgium":"be",
    "Benin":"bj",
    "Bermuda":"bm",
    "Brazil":"br",
    "Bulgaria":"bg",
    "Cameroon":"cm",
    "Canada":"ca",
    "Chile":"cl",
    "China":"cn",
    "Colombia":"co",
    "Croatia":"hr",
    "Cuba":"cu",
    "Czech Republic":"cz",
    "Denmark":"dk",
    "Egypt":"eg",
    "England":"gb-eng",
    "France":"fr",
    "Georgia":"ge",
    "Germany":"de",
    "Guatemala":"gt",
    "Hong Kong":"hk",
    "Iceland":"is",
    "India":"in",
    "Ireland":"ie",
    "Israel":"il",
    "Italy":"it",
    "Ivory Coast":"ci",
    "Jamaica":"jm",
    "Japan":"jp",
    "Jersey":"je",
    "Kosovo":"xk",
    "Lebanon":"lb",
    "Malaysia":"my",
    "Mexico":"mx",
    "Monaco":"mc",
    "Morocco":"ma",
    "Netherlands":"nl",
    "New Zealand":"nz",
    "Nigeria":"ng",
    "North Macedonia":"mk",
    "Northern Ireland":"gb-nir",
    "Norway":"no",
    "Oman":"om",
    "Pakistan":"pk",
    "Panama":"pa",
    "Philippines":"ph",
    "Poland":"pl",
    "Portugal":"pt",
    "Puerto Rico":"pr",
    "Romania":"ro",
    "Russia":"ru",
    "Scotland":"gb-sct",
    "Serbia":"rs",
    "Singapore":"sg",
    "Slovakia":"sk",
    "Slovenia":"si",
    "South Africa":"za",
    "South Korea":"kr",
    "Spain":"es",
    "Sudan":"sd",
    "Sweden":"se",
    "Switzerland":"ch",
    "Taiwan":"tw",
    "Trinidad and Tobago":"tt",
    "Turkey":"tr",
    "Ukraine":"ua",
    "United States":"us",
    "Uruguay":"uy",
    "Uzbekistan":"uz",
    "Vietnam":"vn",
    "Wales":"gb-wls",
    "Zanzibar":"tz",
    "Algeria":"dz",
    "Ethiopia":"et",
    "Finland":"fi",
    "Greece":"gr",
    "Haiti":"ht",
    "Isle of Man":"im",
    "Norway":"no",
    "Pakistan":"pk",
    "Dominican Republic":"do",
    "Gibraltar":"gi",
    "Iran":"ir",
    "Namibia":"na",
    "Somalia":"so",
    "Venezuela":"ve",
    "Bosnia and Herzegovina":"ba",
    "Hungary":"hu",
    "Latvia":"lv",
    "Nicaragua":"ni",
    "Tunisia":"tn", 
  };

  return codes[country]
    || "un";
}

window.goBack = function() {

  const previousPage = document.referrer;

  if (
    previousPage &&
    new URL(previousPage).origin === window.location.origin
  ) {
    window.history.back();
  } else {
    window.location.href = "index.html";
  }

};