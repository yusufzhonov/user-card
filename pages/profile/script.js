let user = JSON.parse(localStorage.getItem('user'))

let avatar = document.querySelector('#avatar')
let fullName = document.querySelector('#fullName')
let position = document.querySelector('#position')
let company = document.querySelector('#company')
let email = document.querySelector('#email')
let phone = document.querySelector('#phone')
let city = document.querySelector('#city')
let address = document.querySelector('#address')
let joinedDate = document.querySelector('#joinedDate')
let bio = document.querySelector('#bio')
let skillsList = document.querySelector('#skillsList')
let backBtn = document.querySelector('#backBtn')

if (user) {
    avatar.src = user.avatar
    fullName.textContent = user.fullName
    position.textContent = user.position
    company.textContent = user.company
    email.textContent = user.email
    phone.textContent = user.phone
    city.textContent = user.city
    address.textContent = user.address
    joinedDate.textContent = user.joinedDate
    bio.textContent = user.bio

    for (let skill of user.skills) {
        let skillTag = document.createElement('span')
        skillTag.className = 'skill-tag'
        skillTag.textContent = skill
        skillsList.append(skillTag)
    }
} else {
    alert('User not found!')
    window.location.href = '/'
}

backBtn.onclick = () => {
    window.location.href = '../../'
}