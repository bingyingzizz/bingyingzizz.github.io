# 先求流的微分，再对张量积与配对求导
`imp.mf2-lie-derivative-laws` · 推出 · strong 边 · 根 `../`

`def.lie-derivative` Lie 导数 + `thm.flow-local` 局部流 + `prop.lie-bracket-coordinate` Lie 括号的坐标公式 + `prop.vector-fields-lie-algebra` 光滑向量场的 Lie 代数 + `prop.tensor-contraction-laws` 缩并的良定义性与运算律 + `prop.tensor-bundle-smooth` 张量丛的换卡公式 + `thm.mixed-partials` 混合偏导相等 + `prop.tensor-pullback-laws` 张量拉回的运算律 → `prop.lie-derivative-laws` Lie 导数的张量运算律与交换子公式

**向量场。** 坐标中 $\partial_t\varphi_t|_0=X$，由 `thm.mixed-partials` 交换空间与时间偏导，得 $\partial_t D\varphi_t|_0=DX$。对逆矩阵恒等式求导，得 $\partial_t(D\varphi_t)^{-1}|_0=-DX$。故
$$\left.\partial_t\right|_0\big((D\varphi_t)^{-1}Y(\varphi_t)\big)=DY\,X-DX\,Y=[X,Y],$$
末一等式是 `prop.lie-bracket-coordinate` 的坐标公式。

> 续见 proofs/imp.mf2-lie-derivative-laws.3.md
