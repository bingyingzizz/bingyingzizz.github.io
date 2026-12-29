# 先求流的微分，再对张量积与配对求导
`imp.mf2-lie-derivative-laws` · 推出 · strong 边 · 根 `../`

`def.lie-derivative` Lie 导数 + `thm.flow-local` 局部流 + `prop.lie-bracket-coordinate` Lie 括号的坐标公式 + `prop.vector-fields-lie-algebra` 光滑向量场的 Lie 代数 + `prop.tensor-contraction-laws` 缩并的良定义性与运算律 + `prop.tensor-bundle-smooth` 张量丛的换卡公式 + `thm.mixed-partials` 混合偏导相等 + `prop.tensor-pullback-laws` 张量拉回的运算律 → `prop.lie-derivative-laws` Lie 导数的张量运算律与交换子公式

**光滑性与函数。** 由 `thm.flow-local`，局部流光滑。所以在图卡中，$\varphi_t^*T$ 的分量是 $t$ 与坐标的光滑函数，它们在 $t=0$ 处对 $t$ 的偏导仍光滑。由 `prop.tensor-bundle-smooth`，$\mathcal L_XT$ 是同型的光滑张量场。对函数 $f$，$\varphi_t^*f=f\circ\varphi_t$，沿积分曲线求导得 $\mathcal L_Xf=Xf$。

> 续见 proofs/imp.mf2-lie-derivative-laws.2.md
