# 在向量槽和余向量槽中依次代入切映射
`imp.tensor-pullback-laws` · 推出 · strong 边 · 根 `../`

`def.tensor-pullback` 张量场的拉回 + `prop.differential-chain-rule` 切映射的链式法则 + `prop.tensor-bundle-smooth` 张量丛的换卡公式 → `prop.tensor-pullback-laws` 张量拉回的运算律

在图卡中按 `def.tensor-pullback` 计算。由 `prop.differential-chain-rule`，切映射的矩阵是坐标表示的 Jacobi 矩阵；有逆变槽时，逆矩阵是局部逆在像点的切映射矩阵。因此各分量是光滑函数的有限和与积，由 `prop.tensor-bundle-smooth` 得光滑性。恒等映射不改变任何槽。

在 $p\in N$ 记 $D=\mathrm dF_p$、$C=\mathrm dG_{F(p)}$。复合的切映射是 $CD$。向量 $v$ 先变为 $Dv$ 再变为 $CDv$；余向量 $\alpha$ 先变为 $\alpha\circ D^{-1}$ 再变为 $\alpha\circ D^{-1}\circ C^{-1}=\alpha\circ(CD)^{-1}$。因此两种拉回逐槽一致。

> 续见 proofs/imp.tensor-pullback-laws.2.md
