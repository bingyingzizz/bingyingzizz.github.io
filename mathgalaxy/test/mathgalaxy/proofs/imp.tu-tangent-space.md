# 图卡相容 $\implies$ 切向量与卡无关，并给出坐标基
`imp.tu-tangent-space` · 推出 · strong 边 · 根 `../`

`def.tangent-space-manifold` 切空间 + `thm.chain-rule-multi` 多元链式法则 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `thm.differentiate-under-integral` 交换极限/导数与积分 → `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画

**(a) 良定义。** 设 $\gamma_{1},\gamma_{2}$ 在卡 $(U,\varphi)$ 里速度相同。对另一张卡 $(V,\psi)$，链式法则给出

$$(\psi\circ\gamma_{i})'(0) = \mathrm{d}(\psi\circ\varphi^{-1})_{\varphi(p)}\bigl((\varphi\circ\gamma_{i})'(0)\bigr),$$

同一个线性映射作用在同一个向量上，故两者仍相同。于是「相切」与卡无关，$T_{p}M$ **作为集合**有定义。

> 续见 proofs/imp.tu-tangent-space.2.md
