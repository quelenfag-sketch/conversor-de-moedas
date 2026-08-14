const convertButton = document.querySelector(".convert-button");
const currencySelect = document.querySelector(".currency-select");
const currencySelectConverter = document.querySelector(".currency-select-converter");
const inputElement = document.querySelector(".input-value");

const rates = {
    real: 1.0,
    dolar: 5.2,
    euro: 5.6,
    libra: 6.6,
    "dolar-australiano": 3.4,
    iene: 0.034,
    "won-sul": 0.0038,
    "won-norte": 0.0058,
    rupia: 0.00033,
    "peso-argentino": 0.0055,
    "peso-mexicano": 0.30,
    "peso-paraguaio": 0.00070,
    "peso-uruguaio": 0.13,
    "peso-venezuelano": 0.14,
    bitcoin: 350000
};

inputElement.addEventListener("input", (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (!value) {
        e.target.value = "";
        return;
    }
    value = (Number(value) / 100).toLocaleString("pt-BR", {
        style: "currency",
        currency: getCurrencyCode(currencySelectConverter.value)
    });
    e.target.value = value;
});

function convertValues() {
    const rawValue = inputElement.value;
    if (!rawValue) return;

    const inputCurrencyValue = Number(rawValue.replace(/\D/g, "")) / 100;
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert");
    const currencyValueConverted = document.querySelector(".currency-value-converted");

    const fromCurrency = currencySelectConverter.value;
    const toCurrency = currencySelect.value;

    const valueInReais = inputCurrencyValue * rates[fromCurrency];
    const convertedValue = valueInReais / rates[toCurrency];

    currencyValueToConvert.innerHTML = inputCurrencyValue.toLocaleString("pt-BR", {
        style: "currency",
        currency: getCurrencyCode(fromCurrency)
    });

    if (toCurrency === "bitcoin") {
        currencyValueConverted.innerHTML = convertedValue.toFixed(6) + " ₿";
    } else {
        currencyValueConverted.innerHTML = convertedValue.toLocaleString("pt-BR", {
            style: "currency",
            currency: getCurrencyCode(toCurrency)
        });
    }
}

function getCurrencyCode(currency) {
    const codes = {
        real: "BRL",
        dolar: "USD",
        euro: "EUR",
        libra: "GBP",
        "dolar-australiano": "AUD",
        iene: "JPY",
        "won-sul": "KRW",
        "won-norte": "KPW",
        rupia: "IDR",
        "peso-argentino": "ARS",
        "peso-mexicano": "MXN",
        "peso-paraguaio": "PYG",
        "peso-uruguaio": "UYU",
        "peso-venezuelano": "VES",
        bitcoin: "BTC"
    };
    return codes[currency] || "BRL";
}

function changeConverterCurrency() {
    const currencyNameConverter = document.querySelector(".currency-label-name-converter");
    const currencyImageConverter = document.querySelector(".currency-img-converter");

    updateCurrencyDetails(currencySelectConverter.value, currencyNameConverter, currencyImageConverter);
    
    if (inputElement.value) {
        inputElement.dispatchEvent(new Event('input'));
    }
    convertValues();
}

function changeCurrency() {
    const currencyName = document.querySelector(".currency-label-name");
    const currencyImage = document.querySelector(".currency-img");

    updateCurrencyDetails(currencySelect.value, currencyName, currencyImage);
    convertValues();
}

function updateCurrencyDetails(value, nameElement, imageElement) {
    const details = {
        real: { name: "Real Brasileiro", img: "./assets/brasil.png" },
        dolar: { name: "Dólar Americano", img: "./assets/USA.png" },
        euro: { name: "Euro", img: "./assets/espanha.png" },
        libra: { name: "Libra Esterlina", img: "./assets/Inglaterra.png" },
        "dolar-australiano": { name: "Dólar Australiano", img: "./assets/australia.png" },
        iene: { name: "Iene Japonês", img: "./assets/yene-japao.png" },
        "won-sul": { name: "Won Sul-Coreano", img: "./assets/coreia-do-sul.png" },
        "won-norte": { name: "Won Norte-Coreano", img: "./assets/coreia-do-norte.png" },
        rupia: { name: "Rupia Indonésia", img: "./assets/indonesia.png" },
        "peso-argentino": { name: "Peso Argentino", img: "./assets/peso-argentina.png" },
        "peso-mexicano": { name: "Peso Mexicano", img: "./assets/peso-mexico.png" },
        "peso-paraguaio": { name: "Guarani Paraguaio", img: "./assets/peso-paraguai.png" },
        "peso-uruguaio": { name: "Peso Uruguaio", img: "./assets/peso-uruguai.png" },
        "peso-venezuelano": { name: "Bolívar Venezuelano", img: "./assets/peso-venezuela.png" },
        bitcoin: { name: "Bitcoin", img: "./assets/bitcoin.png" }
    };

    if (details[value]) {
        nameElement.innerHTML = details[value].name;
        imageElement.src = details[value].img;
    }
}

currencySelect.addEventListener("change", changeCurrency);
currencySelectConverter.addEventListener("change", changeConverterCurrency);
convertButton.addEventListener("click", convertValues);