# 展开有限几何和并估计遗漏项
`imp.euler-product` · 推出 · strong 边 · 根 `../`

`def.riemann-zeta` Riemann ζ 函数 + `thm.p-series` p-级数 + `thm.geometric-series` 几何级数 + `thm.fundamental-arithmetic` 算术基本定理 → `thm.euler-product` Euler 乘积

固定正整数 $N$，取 $K$ 使 $2^K\ge N$。将所有 $p\le N$ 的有限和相乘并展开。由算术基本定理，各组指数恰好给出素因子都不超过 $N$、每个素因子的指数都不超过 $K$ 的正整数，每个出现一次，所有指数为零时得到 $1$。记这些整数的集合为 $S_{N,K}$。若 $n\notin S_{N,K}$，则 $n$ 有大于 $N$ 的素因子，或有某个素因子的指数大于 $K$，此时 $n>2^K$。两种情形都有 $n>N$，所以
$$\left|\zeta(s)-\prod_{p\le N}\sum_{k=0}^{K}p^{-ks}\right|\le\sum_{n>N}n^{-\sigma}.$$
先令 $K\to\infty$，再令 $N\to\infty$，右端的尾和趋于零，得到 Euler 乘积公式。

> 续见 proofs/imp.euler-product.3.md
