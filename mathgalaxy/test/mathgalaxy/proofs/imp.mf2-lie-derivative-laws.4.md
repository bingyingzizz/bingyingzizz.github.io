# 先求流的微分，再对张量积与配对求导
`imp.mf2-lie-derivative-laws` · 推出 · strong 边 · 根 `../`

`def.lie-derivative` Lie 导数 + `thm.flow-local` 局部流 + `prop.lie-bracket-coordinate` Lie 括号的坐标公式 + `prop.vector-fields-lie-algebra` 光滑向量场的 Lie 代数 + `prop.tensor-contraction-laws` 缩并的良定义性与运算律 + `prop.tensor-bundle-smooth` 张量丛的换卡公式 + `thm.mixed-partials` 混合偏导相等 + `prop.tensor-pullback-laws` 张量拉回的运算律 → `prop.lie-derivative-laws` Lie 导数的张量运算律与交换子公式

**交换子。** 令 $K=[\mathcal L_X,\mathcal L_Y]-\mathcal L_{[X,Y]}$。两次使用张量积法则时，交叉项在相减后消去，所以 $K$ 仍满足张量积法则，并与缩并交换。对函数，$Kf=X(Yf)-Y(Xf)-[X,Y]f=0$。对向量场 $Z$，由 `prop.vector-fields-lie-algebra` 中的 Jacobi 恒等式，$KZ=[X,[Y,Z]]-[Y,[X,Z]]-[[X,Y],Z]=0$。对一形式 $\omega$ 与任意向量场 $Z$，$0=K(\omega(Z))=(K\omega)(Z)+\omega(KZ)=(K\omega)(Z)$，故 $K\omega=0$。各项运算都是

> 续见 proofs/imp.mf2-lie-derivative-laws.5.md
