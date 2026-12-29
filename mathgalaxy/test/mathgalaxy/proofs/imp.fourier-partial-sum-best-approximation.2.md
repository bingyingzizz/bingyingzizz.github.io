# 由正交性分解范数
`imp.fourier-partial-sum-best-approximation` · 推出 · strong 边 · 根 `../`

`prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 + `thm.projection-formula` 最佳逼近与投影公式 + `prop.orthonormal-coordinates` 标准正交组的坐标与范数 → `prop.fourier-partial-sum-best-approximation` Fourier 部分和的最佳平方逼近

**正交投影。** 在 `prop.circle-exponential-orthogonality` 中取 $L=2\pi$，知 $(e_k)_{|k|\le N}$ 是其张成空间的标准正交基。由 `thm.projection-formula`，到这个有限维子空间的正交投影正是 $S_Nf$。

因此对 $|k|\le N$，
$$\langle f-S_Nf,e_k\rangle=a_k-a_k=0.$$
所以 $f-S_Nf$ 正交于 $S_Nf-T$。展开 $(f-S_Nf)+(S_Nf-T)$ 的范数平方，交叉项消失，由 `prop.orthonormal-coordinates` 知 $S_Nf-T$ 的范数平方等于其系数模平方之和。这就是所求恒等式。

> 续见 proofs/imp.fourier-partial-sum-best-approximation.3.md
