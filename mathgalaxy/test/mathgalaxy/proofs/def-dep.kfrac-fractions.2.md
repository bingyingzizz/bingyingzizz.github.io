# 用移位锥构造公共细化，再用锥的锥验证消去条件
`def-dep.kfrac-fractions` · 推出 · strong 边 · 根 `../`

`def.right-calculus-of-fractions` 右分式演算 + `prop.quasi-iso-cone-acyclic` 拟同构的锥判据 + `thm.long-exact` 长正合列 + `cor.cohomology-cohomological-functor` 导出三角的上同调长列 → `prop.k-calculus-fractions` K(A) 允许分式演算

给定 $w:L'\to L$ 拟同构及 $f:K\to L$，令 $\theta=(f,-w)$，$N=M(\theta)[-1]$。取 $N\to K\oplus L'$ 的投影分量 $g,t$，则 $fg=wt$ 在同伦范畴中成立（锥三角中相邻两箭头的复合零伦）。因 $H^n(w)$ 可逆，$H^n(\theta)$ 各次均满。由 `cor.cohomology-cohomological-functor`，锥三角的长正合列将 $H^n(N)$ 认同于 $\ker H^n(\theta)$，即 $H^n(w)^{-1}H^n(f)$ 的图。向第一因子投影为同构，故 $g$ 是拟同构。

> 续见 proofs/def-dep.kfrac-fractions.3.md
