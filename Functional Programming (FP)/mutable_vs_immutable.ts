// ❌ Mutable
let account = { owner: "Ali", balance: 100 }
account.balance -= 50 // changes original

// ✅ Immutable (Functional style)
type Account = { owner: string; balance: number }

const withdraw = (amt: number, acc: Account): Account => ({
  ...acc,
  balance: acc.balance - amt
})

const account2 = withdraw(50, account)
console.log(account)  // balance 100 (unchanged)
console.log(account2) // balance 50
