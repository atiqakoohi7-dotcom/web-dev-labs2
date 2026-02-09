const accept = document.querySelector(`#acceptButton`)
const declin = document.querySelector(`#declineButton`)
const message = document.querySelector(`#messageButton`)
const cstatus =  document.querySelector(`#callStatus`)
accept.addEventListener(`click` , (evt) => {
    cstatus.textContent = `Call Accepted!`;
    cstatus.className = `accepted`
})
declin.addEventListener(`click` , (evt) => {
    cstatus.textContent = `Call Declined`;
    cstatus.className = `declined`
})
message.addEventListener(`click` , (evt) => {
    cstatus.textContent = `Sending Message....`;
    cstatus.className = `message`
    setTimeout(() => {
        alert(" I will call you later"); // Show alert after update
    }, 300);
})

