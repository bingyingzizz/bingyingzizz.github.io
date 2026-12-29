# 对自然数归纳，用对换固定末元素
`imp.finite-set-laws` · 推出 · strong 边 · 根 `../`

`def.finite-set` 有限集与无限集 + `thm.induction` 归纳原理与递推定义 + `thm.nat-arith-laws` 自然数的运算律 + `prop.nat-well-order` 自然数的良序性 → `prop.finite-set-laws` 有限集的基本性质

有限集与某个自然数 $n=\{0,1,\ldots,n-1\}$ 之间有双射，第 1 条可沿这个双射搬运，所以只须对自然数证明。

**单射必为满射。** 对 $n$ 归纳证明每个单射 $f:n\to n$ 都是满射。$n=0$ 时只有空映射，它是满射。设结论对 $n$ 成立，取单射 $f:n+1\to n+1$。令 $\tau$ 为 $n+1$ 上交换 $f(n)$ 与 $n$ 并固定其余元素的双射，若 $f(n)=n$ 就取恒等映射。则 $h=\tau\circ f$ 是单射，且 $h(n)=n$，故 $h$ 把子集 $n$ 单射到 $n$ 中。由归纳假设，这个限制取遍 $n$ 的元素，所以 $h$ 是满射，$f=\tau^{-1}\circ h$ 也是满射。

> 续见 proofs/imp.finite-set-laws.2.md
