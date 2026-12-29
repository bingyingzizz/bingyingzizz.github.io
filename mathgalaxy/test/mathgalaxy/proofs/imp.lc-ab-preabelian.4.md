# 构造核与余核并给出反例
`imp.lc-ab-preabelian` · 推出 · strong 边 · 根 `../`

`thm.tykhonov` Tychonoff 定理 + `def.locally-compact-space` 局部紧空间 + `def.abelian-category` 阿贝尔范畴 + `def.pre-abelian-category` 预阿贝尔范畴 + `prop.abhaus-strict-exact` Hausdorff 拓扑阿贝尔群的核与余核 → `prop.lc-ab-preabelian` 局部紧阿贝尔群不是阿贝尔范畴

而 `def.abelian-category` 要求单态射是**严格的**，即 $f = \ker(\operatorname{coker} f)$。这里 $\operatorname{coker} f = \mathbb{R}/\overline{f(\mathbb{R}^{\mathrm{disc}})} = \mathbb{R}/\mathbb{R} = 0$，$\ker(\operatorname{coker} f)$ 是 $\mathbb{R}\to\mathbb{R}$ 的恒等（欧氏拓扑）。而 $f$ 不是同构：连续双射 $f$ 的逆 $\mathbb{R}\to\mathbb{R}^{\mathrm{disc}}$ 不连续，因为离散空间的单点开而欧氏直线的单点不开。这个理由对任意双射都成立，故 $\mathbb{R}^{\mathrm{disc}}$ 与 $\mathbb{R}$ 作为拓扑群**不同构**，$f\ne\ker(\operatorname{coker} f)$（作为子对象）。

∎
