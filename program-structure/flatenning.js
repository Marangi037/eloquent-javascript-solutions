// concat and reduce

let arrays = [[1,2,3], [4, 5, 6], [7, 8, 9]]
const combined = arrays.reduce((arr, x) => arr.concat(x), [])
