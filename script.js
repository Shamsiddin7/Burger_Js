const foods = {
    plainBurger: {
        name: "GAMBURGER",
        price: 10000,
        amount: 0,
        kcall: 400,
        get calcSum() {
            return this.price * this.amount
        },
        get calcKcall() {
            return this.kcall * this.amount
        },
    },
    freshBurger: {
        name: "GAMBURGER FRESH",
        price: 20500,
        amount: 0,
        kcall: 700,
        get calcSum() {
            return this.price * this.amount
        },
        get calcKcall() {
            return this.kcall * this.amount
        },
    },
    freshCombo: {
        name: "FRESH COMBO",
        price: 31900,
        amount: 0,
        kcall: 1000,
        get calcSum() {
            return this.price * this.amount
        },
        get calcKcall() {
            return this.kcall * this.amount
        },
    },
}

let btn = [...document.querySelectorAll(".main__product-btn")]

// console.log(btn)

for (let i = 0; i < btn.length; i++) {
    // console.log(btn[i])
    btn[i].addEventListener("click", function () {
        // alert("ishladi")
        // console.log(this.closest(".main__product"))
        // console.log(this.closest(".main__product").getAttribute("id"))
        prepare(this)
    })
}

function prepare(item) {
    let parent = item.closest(".main__product")
    let parentId = parent.getAttribute("id")
    let price = parent.querySelector(".main__product-price span")
    let kcall = parent.querySelector(".main__product-kcall span")
    let sym = item.getAttribute("data-symbol")
    let num = parent.querySelector(".main__product-num")

    let count = foods[parentId].amount
    // console.log(count)

    if (sym == "+") {
        count++
    } else if (sym == "-" && count > 0) {
        count--
    }
    foods[parentId].amount = count
    num.textContent = count

    price.textContent = foods[parentId].calcSum
    kcall.textContent = foods[parentId].calcKcall
}


// Upping Level

let level = document.querySelector('.header__timer-extra');
let stop


function UppingLevel() {
    level.textContent++;
    if (level.textContent < 70) {
        stop = setTimeout(() => {
            UppingLevel()
        }, 10)
    } else if (70 < level.textContent && level.textContent < 91) {
        stop = setTimeout(() => {
            UppingLevel()
        }, 100)
    } else if (90 < level.textContent || level.textContent <= 100) {
        stop = setTimeout(() => {
            UppingLevel()
        }, 300)
    }
    if (level.textContent == 100) {
        clearTimeout(stop)
    }
}

UppingLevel()


// Delivery 

let receipt = document.querySelector('.receipt');
let receiptWindow = document.querySelector('.receipt__window')
let receiptWindowOut = document.querySelector('.receipt__window-out')
let addCart = document.querySelector('.addCart')

addCart.addEventListener('click', function () {
    receipt.style.display = "block"
    setTimeout(() => {
        receipt.style.opacity = 1
        receiptWindow.style.top = "20%"
    }, 100);

    let menu = "Sizning chekingiz: \n\n"
    let totalPrice = 0
    let totalKcall = 0

    for (const key in foods) {
        if (foods[key].amount) {
            menu += `${foods[key].name} ${foods[key].amount} ${foods[key].price} = ${foods[key].calcSum} \n\n`
            totalPrice += foods[key].calcSum
            totalKcall += foods[key].calcKcall
        }
    }

    receiptWindowOut.innerHTML = `${menu} \n ${totalKcall} kaloriya \n\n Jami summa: ${totalPrice}`
})

let receiptWindowBtn = document.querySelector('.receipt__window-btn')

receiptWindowBtn.addEventListener('click', function (event) {
    if (event.target == event.currentTarget) {
        receipt.style.opacity = 0
        receiptWindow.style.top = "-100%"

        setTimeout(() => {
            receipt.style.display = "none"
        }, 200);
    }

})




