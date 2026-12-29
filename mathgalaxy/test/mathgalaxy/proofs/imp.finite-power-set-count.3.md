# 固定一个元素，按该点的取值把映射分成两类
`imp.finite-power-set-count` · 推出 · strong 边 · 根 `../`

`prop.power-set-binary-functions` 子集与二值映射的对应 + `thm.induction` 归纳原理与递推定义 + `prop.nat-well-order` 自然数的良序性 + `def.equinumerous` 等势 + `def.nat-arith` 自然数的加法与乘法 → `cor.finite-power-set-count` 有限集的子集个数

设结论对 $n$ 成立，$X$ 恰有 $n+1$ 个元素。取双射 $X\to n+1=n\cup\{n\}$，设 $a\in X$ 对应 $n$，则 $X'=X\setminus\{a\}$ 恰有 $n$ 个元素。把 $\{0,1\}^X$ 按 $f(a)$ 的值分成不相交的两部分
$$F_i=\{f\in\{0,1\}^X:f(a)=i\}\qquad(i=0,1).$$
限制映射 $f\mapsto f|_{X'}$ 给出双射 $F_i\to\{0,1\}^{X'}$，因为每个 $X'\to\{0,1\}$ 的映射都恰有一种方式延拓到 $a$ 并在该点取值 $i$。由归纳假设，$F_0,F_1$ 各有 $2^n$ 个元素，所以 $\{0,1\}^X$ 恰有 $2^n+2^n=2^{n+1}$ 个元素。

> 续见 proofs/imp.finite-power-set-count.4.md
