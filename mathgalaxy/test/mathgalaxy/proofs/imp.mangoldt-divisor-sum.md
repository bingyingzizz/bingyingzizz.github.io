# 对素数幂计数，再交换两次有限求和
`imp.mangoldt-divisor-sum` · 推出 · strong 边 · 根 `../`

`def.von-mangoldt` von Mangoldt 函数 + `def.prime-counting` 素数计数函数 + `thm.fundamental-arithmetic` 算术基本定理 → `prop.mangoldt-divisor-sum` von Mangoldt 函数的因数和与阶乘

若 $p^e$ 是 $n$ 中素数 $p$ 的最高次幂，则 $p,p^2,\ldots,p^e$ 共贡献 $e\log p$。由算术基本定理，对 $n$ 的各素因子求和得到 $\log n$，在 $n=1$ 时两边均为零。将第一式对 $1$ 到 $n$ 求和，得到 $\sum_{dj\le n}\Lambda(d)$。先固定 $d$ 有 $\lfloor n/d\rfloor$ 个 $j$，先固定 $j$ 则内和为 $\sum_{d\le n/j}\Lambda(d)=\psi(n/j)$。
