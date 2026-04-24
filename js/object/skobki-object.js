const myCity = {
    city: 'Sergiev Posad'
}
myCity ['popular'] = true
console.log(myCity)
const countryPropertyName = 'country'
myCity[countryPropertyName] = 'Russia'
delete myCity.country // - для себя
console.log(myCity)