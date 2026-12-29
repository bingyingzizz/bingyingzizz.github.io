# 对自然数归纳，用对换固定末元素
`imp.finite-set-laws` · 推出 · strong 边 · 根 `../`

`def.finite-set` 有限集与无限集 + `thm.induction` 归纳原理与递推定义 + `thm.nat-arith-laws` 自然数的运算律 + `prop.nat-well-order` 自然数的良序性 → `prop.finite-set-laws` 有限集的基本性质

**子集与像。** 对 $n$ 归纳证明 $n$ 的每个子集有限。$n=0$ 时子集只有空集。设 $A\subseteq n+1$。若 $n\notin A$，则 $A\subseteq n$，由归纳假设 $A$ 有限。若 $n\in A$，则 $A\setminus\{n\}$ 与某个自然数 $k$ 等势，再让 $n$ 对应 $k$，就得到 $A$ 与 $k+1$ 之间的双射。沿双射搬运，一般有限集的子集也有限。因此能单射进有限集的集合都有限。设 $g:X\to Y$，并取双射 $u:n\to X$。把 $y\in g(X)$ 送到满足 $g(u(i))=y$ 的最小的 $i$，得到单射 $g(X)\to n$，故 $g(X)$ 有限。

> 续见 proofs/imp.finite-set-laws.4.md
