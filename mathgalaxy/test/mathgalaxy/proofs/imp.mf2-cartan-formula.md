# 比较与外微分交换的零次导子在函数上的作用
`imp.mf2-cartan-formula` · 推出 · strong 边 · 根 `../`

`def.lie-derivative` Lie 导数 + `prop.lie-derivative-laws` Lie 导数的张量运算律与交换子公式 + `prop.interior-product-laws` 内乘的反导子律与坐标公式 + `prop.exterior-derivative-manifold` 外微分的良定性与运算律 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `thm.smooth-partition-unity` 光滑单位分解 + `thm.mixed-partials` 混合偏导相等 + `def.closed-form` 闭形式 + `def.exact-form` 恰当形式 → `thm.cartan-formula` Cartan 公式

记 $D := \mathrm{d}\,\iota_{X} + \iota_{X}\,\mathrm{d}$，要证 $D = \mathcal{L}_{X}$ 作用在 $\Omega^{\bullet}(M)$ 上。分四步。

**(1) 两者都保次数。** $\mathrm{d}$ 次数 $+1$、$\iota_{X}$ 次数 $-1$，故 $D$ 次数 $0$；$\mathcal{L}_{X}$ 由拉回定义，而拉回保次数。

> 续见 proofs/imp.mf2-cartan-formula.2.md
