# 沿直线取极限，复合余项，再以实泛函检验增量
`imp.frechet-calculus` · 推出 · strong 边 · 根 `../`

`thm.frechet-derivative` Fréchet 导数 + `prop.operator-norm` 算子范数与最小有界常数 + `thm.hahn-banach` Hahn–Banach 定理 + `thm.mvt` Lagrange 中值定理 + `prop.operator-algebra` 算子乘法的范数不等式 + `def.gateaux-derivative` Gâteaux 导数 → `prop.frechet-calculus` Fréchet 导数的基本性质

写 $A=Df(a)$，$k=f(a+h)-f(a)=Ah+r(h)$，其中 $r(h)=o(\|h\|)$。由算子范数估计，$\|k\|\le(\|A\|+1)\|h\|$ 对足够小的 $h$ 成立，故连续。对 $v=0$，方向差商恒为零。对固定的 $v\ne0$，代 $h=tv$，有 $\|r(tv)/t\|=\|v\|\,\|r(tv)\|/\|tv\|\to0$，从而 $r(tv)/t\to0$，故差商趋于 $Av$。这给出了 Gâteaux 导数。因每个方向上的值都由极限确定，主部唯一。

> 续见 proofs/imp.frechet-calculus.2.md
