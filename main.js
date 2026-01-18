import { users } from "./libs/db.js"
import { render } from "./libs/utils.js"
import { UserCard } from "./components/UserCard.js"

let user_box = document.querySelector('.user-grid')

render(users, user_box, UserCard)