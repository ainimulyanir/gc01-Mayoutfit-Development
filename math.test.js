// test('adds 1 + 2 to equal 3', () => {
//   expect(sum(1, 2)).toBe(3);
// });

const sum = (a, b) => {
    return a + b
}

const multiply = (a, b) => {
    return a * b
}

test ('sum 2 value', () => {
    expect(sum(1,2)).toBe(3);
    expect(sum(5,2)).toBe(7);
    expect(sum(3,2)).toBe(5);
})

it ('mutiply 2 value', () => {
    expect(multiply(5,5)).toEqual(25);
    expect(multiply(6,5)).toEqual(30);
})

