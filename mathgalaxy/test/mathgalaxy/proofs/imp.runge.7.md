# 网格上的 Cauchy 表示、围道积分的分割和逼近，再沿路径搬运极点
`imp.runge` · 推出 · strong 边 · 根 `../`

`thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `thm.geometric-series` 几何级数 → `thm.runge` Runge 逼近定理

**搬运极点。** 断言：若 $a,b$ 满足 $|a-b|<\operatorname{dist}(b,K)$，则 $\frac1{z-a}$ 可在 $K$ 上被 $\frac1{z-b}$ 的多项式一致逼近。事实上
$$\frac1{z-a}=\sum_{k\ge0}\frac{(a-b)^k}{(z-b)^{k+1}},$$
在 $K$ 上 $|a-b|/|z-b|\le|a-b|/\operatorname{dist}(b,K)<1$，由 `thm.geometric-series` 的尾项界得到一致收敛，截断即可。对高阶极点，把逼近式取相应幂即可，因为这里各逼近函数连续且在紧集上一致收敛，因而一致有界。每

> 续见 proofs/imp.runge.8.md
