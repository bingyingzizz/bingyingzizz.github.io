# 对自然数归纳，用对换固定末元素
`imp.finite-set-laws` · 推出 · strong 边 · 根 `../`

`def.finite-set` 有限集与无限集 + `thm.induction` 归纳原理与递推定义 + `thm.nat-arith-laws` 自然数的运算律 + `prop.nat-well-order` 自然数的良序性 → `prop.finite-set-laws` 有限集的基本性质

**满射必为单射。** 设 $f:n\to n$ 是满射。令 $s(k)$ 为满足 $f(i)=k$ 的最小的 $i$，则 $f\circ s=\operatorname{id}$，所以 $s$ 是单射。由上一步 $s$ 是双射，于是 $f=s^{-1}$ 是双射。

**真子集与元素个数。** 设有限集 $X$ 与真子集 $Y$ 之间有双射 $X\to Y$。把它看作 $X$ 到自身的映射，它是单射而不是满射，与第 1 条矛盾。若有限集同时与自然数 $m\ne n$ 等势，由自然数的严格良序，不妨设 $m\in n$。这时 $m$ 是 $n$ 的真子集，且 $m$ 与 $n$ 等势，又与刚得到的第 2 条矛盾。

> 续见 proofs/imp.finite-set-laws.3.md
