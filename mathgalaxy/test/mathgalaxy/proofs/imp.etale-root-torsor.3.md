# 在复数覆盖上选根，再比较任意两个根
`imp.etale-root-torsor` · 推出 · strong 边 · 根 `../`

`prop.etale-sheaf-examples` 平展层的例子 + `prop.spec-contravariant` 仿射谱的反变性 + `def.sheaf-torsor` 层挠集 → `ex.etale-root-torsor` 平方根的层挠集

**作用与局部截面。** 每个 $g$ 都是自己的逆元，两个乘子的积的平方仍为一，单位元和结合律沿用环的乘法。作用保持平方根方程 $(xg)^2=-1$，且与拉回相容。若 $x,y\in P(U)$，则 $x^{-1}=-x$，故唯一可能的乘子是 $g=x^{-1}y$，而 $g^2=1$。由 `prop.etale-sheaf-examples` 第四条，复数域的谱覆盖 $X$。将它拉回到任意 $U$，得到平展覆盖 $U\times_X\operatorname{Spec}\mathbb C\to U$，第二投影将 $i$ 拉回为一个平方根。这就验证了 `def.sheaf-torsor` 的两个条件。

在 $X$ 上没有实数满足方程。具体看粘合，复共轭是该覆盖在 $X$ 上的自同构，把 $i$ 变成 $-i$。任何从 $X$ 拉回的截面都必须在这个自同构下不变。
