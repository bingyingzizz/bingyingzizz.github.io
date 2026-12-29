# 沿约束图构造曲线，再将微分通过约束导数分解
`imp.lagrange-multiplier` · 推出 · strong 边 · 根 `../`

`thm.regular-value` 正则值原像定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.fermat` Fermat 引理 + `thm.rank-nullity` 秩-零化度定理 + `def.gradient` 梯度 + `prop.det-invertible` 行列式非零与可逆性 → `thm.lagrange-multiplier` Lagrange 乘子法

给定 $v\in\ker Dg(a)$，写 $v=D\varphi(u_0)w$。当 $t$ 充分接近零时，$\gamma(t)=\varphi(u_0+tw)$ 是约束集中的 $C^1$ 曲线，$\gamma(0)=a$、$\gamma^\prime(0)=v$。由一元 Fermat 引理与链式法则，$0=(f\circ\gamma)^\prime(0)=Df(a)v$。若 $m=n$，核只有零向量，此结论直接成立。

> 续见 proofs/imp.lagrange-multiplier.3.md
