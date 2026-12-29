# 固定一个元素，按该点的取值把映射分成两类
`imp.finite-power-set-count` · 推出 · strong 边 · 根 `../`

`prop.power-set-binary-functions` 子集与二值映射的对应 + `thm.induction` 归纳原理与递推定义 + `prop.nat-well-order` 自然数的良序性 + `def.equinumerous` 等势 + `def.nat-arith` 自然数的加法与乘法 → `cor.finite-power-set-count` 有限集的子集个数

**不交并的元素个数。** 先证，若 $F,G$ 不相交，分别恰有 $m,k$ 个元素，则 $F\cup G$ 恰有 $m+k$ 个元素。对 $k$ 归纳。$k=0$ 时 $G=\emptyset$，结论成立。设结论对 $k$ 成立，而 $G$ 恰有 $k+1$ 个元素。因 $k+1=k\cup\{k\}$，取双射 $G\to k+1$，设 $g\in G$ 对应 $k$，则 $G\setminus\{g\}$ 恰有 $k$ 个元素。由归纳假设有双射 $F\cup(G\setminus\{g\})\to m+k$。再把 $g$ 送到 $m+k$，就得到从 $F\cup G$ 到 $(m+k)\cup\{m+k\}=m+(k+1)$ 的双射。

**二值映射的个数。** 对 $n$ 归纳，证明 $\{0,1\}^X$ 恰有 $2^n$ 个元素。若 $n=0$，则 $X=\emptyset$，只有空函数一个，而 $2^0=1$。

> 续见 proofs/imp.finite-power-set-count.3.md
