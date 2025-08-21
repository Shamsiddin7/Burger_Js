const foods = {
    plainBurger: {
        name: "GAMBURGER",
        price: 10000,
        amount: 0,
        kcall: 400,
        get calcSum () {
            return this.price * this.amount
        },
        get calcKcall () {
            return this.kcall * this.amount
        },
    },
    freshBurger: {
        name: "GAMBURGER FRESH",
        price: 20500,
        amount: 0,
        kcall: 700,
        get calcSum () {
            return this.price * this.amount
        },
        get calcKcall () {
            return this.kcall * this.amount
        },
    },
    freshCombo: {
        name: "FRESH COMBO",
        price: 31900,
        amount: 0,
        kcall: 1000,
        get calcSum () {
            return this.price * this.amount
        },
        get calcKcall () {
            return this.kcall * this.amount
        },
    },
}

let btn = [...document.querySelectorAll(".main__product-btn")]

// console.log(btn)

for (let i = 0; i < btn.length; i++){
    // console.log(btn[i])
    btn[i].addEventListener("click", function() {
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
    }else if(sym == "-" && count > 0){
        count--
    }
    foods[parentId].amount = count
    num.textContent = count

    price.textContent = foods[parentId].calcSum
    kcall.textContent = foods[parentId].calcKcall
}           

