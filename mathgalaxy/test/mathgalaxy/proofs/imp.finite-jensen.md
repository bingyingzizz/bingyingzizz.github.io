# 合并前若干个点并归纳
`imp.finite-jensen` · 推出 · strong 边 · 根 `../`

`def.convex-function` 凸函数 + `def.interval` 区间 + `thm.induction` 归纳原理与递推定义 → `thm.finite-jensen` 有限 Jensen 不等式

对点数 $n$ 用归纳法。$n=1$ 时权重为一，等号成立。设 $n\ge2$ 且结论对 $n-1$ 个点成立，令 $t=\lambda_n$。

若 $t=1$，其余权重全为零，两边都等于 $f(x_n)$。

若 $t<1$，前 $n-1$ 个权重除以 $1-t$ 后非负且和为一。由归纳假设，$y=\sum_{i<n}\lambda_i x_i/(1-t)\in I$ 且 $(1-t)f(y)\le\sum_{i<n}\lambda_i f(x_i)$。因 $I$ 是区间，$\sum_{i=1}^n\lambda_ix_i=(1-t)y+tx_n\in I$。由凸性，

> 续见 proofs/imp.finite-jensen.2.md
