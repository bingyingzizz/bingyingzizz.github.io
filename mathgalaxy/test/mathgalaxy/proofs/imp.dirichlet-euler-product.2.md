# 展开有限几何和并估计遗漏项
`imp.dirichlet-euler-product` · 推出 · strong 边 · 根 `../`

`def.dirichlet-l-function` Dirichlet L 函数 + `thm.p-series` p-级数 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `prop.dirichlet-multiplicative` Dirichlet 特征标的完全积性 + `thm.geometric-series` 几何级数 + `thm.fundamental-arithmetic` 算术基本定理 → `prop.dirichlet-euler-product` Dirichlet L 函数的 Euler 乘积

固定正整数 $N$，取 $K$ 使 $2^K\ge N$。由算术基本定理与 $\chi$ 的完全积性，
$$\prod_{p\le N}\sum_{k=0}^{K}z_p^k=\sum_{m\in S_{N,K}}\chi(m)m^{-s},$$
其中 $S_{N,K}$ 由素因子都不超过 $N$、每个素因子的指数都不超过 $K$ 的正整数组成。若 $m\notin S_{N,K}$，则 $m$ 有大于 $N$ 的素因子，或有某个素因子的指数大于 $K$，此时 $m>2^K$。两种情形都有 $m>N$，故上式与 $L(s,\chi)$ 之差的模至多为 $\sum_{m>N}m^{-\sigma}$。先令 $K\to\infty$，再令 $N\to\infty$，得到乘积公式。

> 续见 proofs/imp.dirichlet-euler-product.3.md
