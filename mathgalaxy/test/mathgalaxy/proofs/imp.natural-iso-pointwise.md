# 取各分量的逆，再检验自然性方块
`imp.natural-iso-pointwise` · 推出 · strong 边 · 根 `../`

`prop.natural-composition` 自然变换的复合与大小 + `def.natural-transformation` 自然变换 + `def.isomorphism` 同构 → `prop.natural-iso-pointwise` 自然变换的逐点可逆判据

由 `prop.natural-composition`，函子范畴中的复合与恒等态射都逐分量计算。所以若 $\beta$ 是 $\alpha$ 的逆，则 $\beta_X\alpha_X=1_{F(X)}$ 且 $\alpha_X\beta_X=1_{G(X)}$，即每个 $\alpha_X$ 都是同构，且 $\beta_X=(\alpha_X)^{-1}$。

反之，设每个 $\alpha_X$ 都是同构，令 $\beta_X=(\alpha_X)^{-1}$。对任一 $u:X\to Y$，在 $G(u)\alpha_X=\alpha_YF(u)$ 两侧左乘 $\beta_Y$、右乘 $\beta_X$，得 $\beta_YG(u)=F(u)\beta_X$。这正是 $\beta:G\implies F$ 的自然性。两个复合按分量均为恒等，故 $\beta$ 是 $\alpha$ 的逆。
