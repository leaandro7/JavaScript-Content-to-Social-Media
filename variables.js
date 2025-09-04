// Variables

// 1. var (old way, function-scoped)
var age = 25
age = 30 // ✅ can be reassigned
var age = 35 // ✅ can be redeclared

// 2. let (modern, block-scoped)
let score = 100
score = 150 // ✅ can be reassigned
// let score = 200 // ❌ cannot be redeclared in same scope

// 3. const (constant, block-scoped)
const pi = 3.1415
// pi = 3.14 // ❌ cannot be reassigned
// const pi = 3.14 // ❌ cannot be redeclared
