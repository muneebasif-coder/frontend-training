# Week 1 / Day 3 - Coercion, hoisting, this, debounce, Ruby to JS

I predicted the output of every snippet first, then ran it in Node. A few of them are based on patterns from the app I work on.

Round 1: 5 / 15 right
Round 2 (same ideas, new snippets): 8 / 10 right
Retry on `==` with booleans: 1 / 2 right

## Round 1

**1.**
```js
const filters = { minListings: "", maxListings: "5" };
console.log(filters.minListings == 0);
```
My answer: `false` | Output: `true` | Wrong
`==` converts the empty string to a number first and `Number("")` is 0. So an empty filter counts as 0.

**2.**
```js
const contacts = [{ name: "Ali", is_primary: "true" }, { name: "Sara", is_primary: 1 }];
console.log(contacts.find(c => c.is_primary == true)?.name);
```
My answer: `Ali` | Output: `Sara` | Wrong
`== true` turns `true` into 1 first. `"true"` becomes NaN so Ali doesn't match, Sara's 1 does.

**3.**
```js
const values = { additionalPrice: "150.5", bucketsQuantity: "0" };
console.log(parseFloat(values.additionalPrice) * (parseInt(values.bucketsQuantity) || 1));
```
My answer: `0` | Output: `150.5` | Wrong
`parseInt("0")` is 0 which is falsy, so `|| 1` kicks in. Picking 0 still charges once. `?? 1` would keep the 0.

**4.**
```js
console.log(undefined == null, undefined === null, 0 == null);
```
My answer: `true false false` | Output: `true false false` | Right
`null` only loosely equals `undefined`, nothing else. So `value == null` checks both in one go.

**5.**
```js
const price = "18500";
const vat = 15;
console.log(price + vat, price - vat);
```
My answer: `1850015 NaN` | Output: `1850015 18485` | Wrong
`+` with a string joins them, but `-` only works on numbers so `"18500"` gets converted and the subtraction works.

**6.**
```js
console.log(app);
var app = "firebase";
```
My answer: `undefined` | Output: `undefined` | Right
`var` is hoisted and is `undefined` until its line runs.

**7.**
```js
console.log(analytics);
let analytics = "ga";
```
My answer: `ReferenceError` | Output: `ReferenceError: Cannot access 'analytics' before initialization` | Right
`let` is hoisted too but sits in the temporal dead zone until its line, so reading it early throws.

**8.**
```js
register();

function register() {
  console.log("registered");
}
```
My answer: `registered` | Output: `registered` | Right
Function declarations are hoisted with their body.

**9.**
```js
console.log(typeof formatPrice);
formatPrice(100);

var formatPrice = function (n) {
  return "$" + n;
};
```
My answer: `"function"`, no error | Output: `undefined` then `TypeError: formatPrice is not a function` | Wrong
Only the `var` name is hoisted, not the function assigned to it.

**10.**
```js
var dt = 1;

function generateId() {
  console.log(dt);
  var dt = 2;
}

generateId();
```
My answer: `1` | Output: `undefined` | Wrong
The `var dt` inside the function is hoisted to the top of the function and shadows the outer one.

**11.**
```js
class MentionsInput {
  constructor() {
    this.name = "mentions";
  }
  handleCopy() {
    console.log(this.name);
  }
}

const input = new MentionsInput();
const copy = input.handleCopy;
copy();
```
My answer: `mentions` | Output: `TypeError: Cannot read properties of undefined (reading 'name')` | Wrong
Taking the method off the object loses `this`. Class code is strict mode so `this` is `undefined`.

**12.** Same class as 11, with `this.handleCopy = this.handleCopy.bind(this);` in the constructor.

My answer: `TypeError` | Output: `mentions` | Wrong
`bind` locks `this` to the instance, so the copied function still works. That's why old React class components bind their handlers in the constructor.

**13.**
```js
class Input {
  loading = true;
  check() {
    [1].forEach(function () {
      console.log(this);
    });
  }
}

new Input().check();
```
My answer: `Input { loading: true }` | Output: `undefined` | Wrong
A normal `function` callback gets its own `this`. `forEach` calls it without one, and in a class that means `undefined`.

**14.** Same as 13 but the callback is an arrow: `[1].forEach(() => { console.log(this); });`

My answer: `Input { loading: true }` | Output: `Input { loading: true }` | Right
Arrow functions use the `this` from where they're written.

**15.**
```js
const car = {
  make: "Toyota",
  getMake() {
    return this.make;
  },
  getMakeArrow: () => this.make,
};

console.log(car.getMake(), car.getMakeArrow());
```
My answer: `Toyota Toyota` | Output: `Toyota undefined` | Wrong
The arrow doesn't take `this` from the object it's in. In Node it's the module's `this` (an empty object), so `this.make` is undefined.

**Bonus**
```js
["a", "ab", "abc"].forEach(q => debounce(load(q), 500));
```
My answer: all 3 after 500ms | Output: `load a`, `load ab`, `load abc` right away | Wrong
`load(q)` runs immediately and its result (`undefined`) is passed to debounce. The debounced function is never called, so nothing is debounced. Should be `const debouncedLoad = debounce(load, 500)` once, then `debouncedLoad(q)`.

## Round 2

**R1.** `console.log("0" == false, "" == false, " " == 0);`
My answer: `false false false` | Output: `true true true` | Wrong
With a boolean on one side, `==` turns it into a number first (`false` is 0). `"0"`, `""` and `" "` all convert to 0 too.

**R2.** `const flags = { is_active: "1" }; console.log(flags.is_active == true, flags.is_active === true);`
My answer: `false false` | Output: `true false` | Wrong
`true` becomes 1 and `"1"` becomes 1, so `==` is true. `===` doesn't convert, so it's false.

**R3.** `const qty = 0; console.log(qty || 5, qty ?? 5);`
My answer: `5 0` | Output: `5 0` | Right
`||` falls back on any falsy value, `??` only on null/undefined.

**R4.** `console.log("20" * "3", "20" - "3", "20" + 3 - 3);`
My answer: `60 17 200` | Output: `60 17 200` | Right
`*` and `-` convert to numbers, `+` with a string joins first (`"203"`), then `- 3` converts back.

**R5.**
```js
console.log(typeof getTotal, typeof getTax);

var getTotal = function () {};
function getTax() {}
```
My answer: `undefined function` | Output: `undefined function` | Right

**R6.**
```js
var status = "active";

function check() {
  if (false) {
    var status = "inactive";
  }
  console.log(status);
}

check();
```
My answer: `undefined` | Output: `undefined` | Right
`var` is function scoped, so it's hoisted even out of an `if` block that never runs.

**R7.**
```js
class Cart {
  constructor() {
    this.items = 3;
  }
  count() {
    console.log(this.items);
  }
}

const cart = new Cart();
[1].forEach(cart.count);
```
My answer: `TypeError` | Output: `TypeError: Cannot read properties of undefined (reading 'items')` | Right

**R8.**
```js
class Cart {
  items = 3;
  count = () => {
    console.log(this.items);
  };
}

const cart = new Cart();
[1].forEach(cart.count);
```
My answer: `3` | Output: `3` | Right
An arrow class field keeps the instance as `this`, so it's safe to pass around.

**R9.**
```js
class Timer {
  seconds = 5;
  start() {
    const self = this;
    [1].forEach(function () {
      console.log(self.seconds, this === undefined);
    });
  }
}

new Timer().start();
```
My answer: `5 true` | Output: `5 true` | Right
`self` is captured by the closure, while the callback's own `this` is undefined.

**R10.**
```js
const user = {
  name: "Ali",
  greet: () => "Hi " + this.name,
  greet2() {
    return "Hi " + this.name;
  },
};

console.log(user.greet(), "|", user.greet2());
```
My answer: `Hi undefined | Hi Ali` | Output: `Hi undefined | Hi Ali` | Right

## Retry on `==` with booleans

**X1.** `console.log("1" == true, "2" == true);`
My answer: `true false` | Output: `true false` | Right
`true` is 1, so only `"1"` matches.

**X2.** `console.log(" " == false, "false" == false);`
My answer: `false false` | Output: `true false` | Wrong
A string with only spaces converts to 0, same as `false`. `"false"` converts to NaN.

## Debounce with a closure

```js
function debounce(fn, wait) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

const search = debounce((q) => console.log("search", q), 500);
search("a");
search("ab");
search("abc");
```
Output (once, after 500ms):
```
search abc
```
`timer` lives in the closure, so every call can clear the timer from the call before it. Only the last one gets to run.

## Ruby to JS (no for loops)

```ruby
cars.group_by(&:make)
cars.sum(&:price)
cars.max_by(5, &:km)
```

```js
const cars = [
  { make: "Toyota", model: "Corolla", price: 18500, km: 42000 },
  { make: "Honda", model: "Civic", price: 17200, km: 55000 },
  { make: "Suzuki", model: "Swift", price: 9800, km: 23000 },
  { make: "Kia", model: "Sportage", price: 22300, km: 61000 },
  { make: "Toyota", model: "Yaris", price: 10500, km: 74000 },
  { make: "Honda", model: "City", price: 8900, km: 89000 },
];

const byMake = cars.reduce((groups, car) => {
  groups[car.make] = groups[car.make] || [];
  groups[car.make].push(car);
  return groups;
}, {});

const total = cars.reduce((sum, car) => sum + car.price, 0);

const top5ByKm = [...cars].sort((a, b) => b.km - a.km).slice(0, 5);

console.log(byMake);
console.log(total);
console.log(top5ByKm.map((car) => car.model + " " + car.km));
```
Output:
```
{
  Toyota: [
    { make: 'Toyota', model: 'Corolla', price: 18500, km: 42000 },
    { make: 'Toyota', model: 'Yaris', price: 10500, km: 74000 }
  ],
  Honda: [
    { make: 'Honda', model: 'Civic', price: 17200, km: 55000 },
    { make: 'Honda', model: 'City', price: 8900, km: 89000 }
  ],
  Suzuki: [ { make: 'Suzuki', model: 'Swift', price: 9800, km: 23000 } ],
  Kia: [ { make: 'Kia', model: 'Sportage', price: 22300, km: 61000 } ]
}
87200
[
  'City 89000',
  'Yaris 74000',
  'Sportage 61000',
  'Civic 55000',
  'Corolla 42000'
]
```
`sort` changes the array in place, so I copy it with `[...cars]` first. Ruby's `sort_by` / `max_by` don't touch the original. The `0` in the sum `reduce` matters too: without it, an empty array throws.
