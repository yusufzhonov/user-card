export function UserCard(user) {
    const card = document.createElement("div")
    card.className = "user-card"

    const name = document.createElement("h3")
    name.textContent = user.fullName

    const company = document.createElement("p")
    company.className = "company"
    company.textContent = user.company

    const phone = document.createElement("p")
    phone.className = "phone"
    phone.textContent = "📞 " + user.phone

    const btn = document.createElement("button")
    btn.className = "btn"
    btn.textContent = "View Profile"

    card.append(name, company, phone, btn)

    btn.onclick = () => {
        window.location.href = "/pages/profile/"

        localStorage.setItem('user', JSON.stringify(user))
    }

    return card
}
