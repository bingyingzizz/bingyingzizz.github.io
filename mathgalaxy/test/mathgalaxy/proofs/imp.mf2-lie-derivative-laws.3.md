# 先求流的微分，再对张量积与配对求导
`imp.mf2-lie-derivative-laws` · 推出 · strong 边 · 根 `../`

`def.lie-derivative` Lie 导数 + `thm.flow-local` 局部流 + `prop.lie-bracket-coordinate` Lie 括号的坐标公式 + `prop.vector-fields-lie-algebra` 光滑向量场的 Lie 代数 + `prop.tensor-contraction-laws` 缩并的良定义性与运算律 + `prop.tensor-bundle-smooth` 张量丛的换卡公式 + `thm.mixed-partials` 混合偏导相等 + `prop.tensor-pullback-laws` 张量拉回的运算律 → `prop.lie-derivative-laws` Lie 导数的张量运算律与交换子公式

**张量积与缩并。** 由 `prop.tensor-pullback-laws`， $\varphi_t^*(T\otimes S)=\varphi_t^*T\otimes\varphi_t^*S$，对 $t$ 求导得张量积法则。由 `prop.tensor-contraction-laws`，拉回与缩并交换。缩并是分量的有限和，也与对 $t$ 的求导交换，故 $\mathcal L_X$ 与缩并交换。

**一形式。** $\omega(Y)$ 是 $Y\otimes\omega$ 的缩并。由以上各条，
$$X\bigl(\omega(Y)\bigr)=(\mathcal L_X\omega)(Y)+\omega([X,Y]),$$
移项即得一形式公式。

> 续见 proofs/imp.mf2-lie-derivative-laws.4.md
