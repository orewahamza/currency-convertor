let dropdown = document.querySelectorAll('.dropdown select');
let btn = document.querySelector('button');
let msg = document.querySelector('.msg')





for (let opt of dropdown) {
    for (let currCode in countryList) {
        opt.innerHTML += `<option value="${currCode}">${countryList[currCode]}</option>`;
    }
    opt.addEventListener('change', (evt) => {
        updateFlag(evt.target)
    })
}
updateFlag = (element) => {
    let currCode = element.value
    let countryCode = countryList[currCode]
    let flagUrl = `https://flagsapi.com/${countryCode}/flat/64.png`
    let flagIMG = element.parentElement.querySelector('img')
    flagIMG.src = flagUrl

}
let convert = async () => {
    let fromCurrency = dropdown[0].value.toLowerCase()
    let toCurrency = dropdown[1].value.toLowerCase()
    let amount = document.querySelector('input').value
    let url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromCurrency}.json`;
    let response = await fetch(url)
    let data = await response.json()
    let rate = data[fromCurrency][toCurrency]
    if (amount >= 0) {
        msg.textContent = `${amount} ${fromCurrency.toUpperCase()} = ${rate * amount} ${toCurrency.toUpperCase()}`
    } else {
        msg.textContent = "amount should be greater than 0"
    }
}

btn.addEventListener('click', (evt) => {
    evt.preventDefault()
    convert()
})


