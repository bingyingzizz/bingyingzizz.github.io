# 由正交性分解范数
`imp.fourier-partial-sum-best-approximation` · 推出 · strong 边 · 根 `../`

`prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 + `thm.projection-formula` 最佳逼近与投影公式 + `prop.orthonormal-coordinates` 标准正交组的坐标与范数 → `prop.fourier-partial-sum-best-approximation` Fourier 部分和的最佳平方逼近

**内积的良定义性。** 对平方可积的代表元 $f,g$，由 $2|f\bar g|\le |f|^2+|g|^2$ 知 $f\bar g$ 可积。更换代表元只在零测集上改变被积函数。积分对第一变元线性且满足共轭对称性。在点值函数上这只给出半内积，例如单点集的示性函数不恒为零，但与自身的配对为零。反之，若 $\int|f|^2=0$，则每个集合 $\{|f|\ge 1/m\}$（$m=1,2,\ldots$）都是零测集，它们的并为 $\{f\ne0\}$。这也是 `prop.integral-zero-iff` 对模平方的应用。故取商后内积正定。

> 续见 proofs/imp.fourier-partial-sum-best-approximation.2.md
