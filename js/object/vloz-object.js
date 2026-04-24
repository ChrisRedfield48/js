const myCity = {
    city: 'Sergiev Posad',
    info: {
        isPopular: true,
        country: 'Russia'
    }
}
console.log(myCity.info.isPopular)

delete myCity.info['isPopular']
console.log(myCity.info.isPopular)