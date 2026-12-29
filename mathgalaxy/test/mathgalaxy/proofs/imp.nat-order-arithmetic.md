# 归纳求出差，再用差比较和与积
`imp.nat-order-arithmetic` · 推出 · strong 边 · 根 `../`

`prop.nat-well-order` 自然数的良序性 + `thm.nat-arith-laws` 自然数的运算律 + `thm.induction` 归纳原理与递推定义 → `prop.nat-order-arithmetic` 自然数的序与运算

**差。** 先对 $n$ 归纳证明，$m\le n$ 时有 $p$ 使 $m+p=n$。$n=0$ 时只能 $m=0$，取 $p=0$。设结论对 $n$ 成立，且 $m\le S(n)$。若 $m=S(n)$，取 $p=0$。否则 $m\in S(n)=n\cup\{n\}$，即 $m\le n$，由归纳假设有 $m+p=n$，于是 $m+S(p)=S(n)$。

反过来，对 $p$ 归纳可知 $m\le m+p$，因为 $m+S(p)=S(m+p)>m+p$。若 $m+p=m+p'$，由交换律与消去律得 $p=p'$，所以差唯一。$m=n$ 时差为 $0$，而差为 $0$ 时 $m=n$，故 $m<n$ 恰好对应 $p\ne0$。

**加法。** 设 $m<n$，取 $p\ne0$ 使 $n=m+p$。则 $n+k=(m+k)+p$，由第 1 条 $m+k<n+k$。反过来设 $m+k<n+k$。若 $n\le m$，同理得 $n+k\le m+k$，矛盾。由 $\omega$ 上的序是全序，$m<n$。

> 续见 proofs/imp.nat-order-arithmetic.2.md
