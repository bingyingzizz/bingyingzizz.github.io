# 用链式法则计算转移映射并构造总空间拓扑
`imp.mf-tangent-bundle-smooth` · 推出 · strong 边 · 根 `../`

`def.manifold-chart` 图卡 + `def.tangent-space-manifold` 切空间 + `def.tangent-bundle` 切丛 + `prop.differential-chain-rule` 切映射的链式法则 → `prop.tangent-bundle-smooth` 切丛的光滑结构

故转移映射 $C^{\infty}$，且它的逆（交换 $\alpha,\beta$）也 $C^{\infty}$。

**总空间拓扑。** 规定 $W\subseteq TM$ 为开集，当且仅当对每张卡，$\Phi_\alpha(W\cap\pi^{-1}(U_\alpha))$ 都是开集。双射保持并和交，故这给出拓扑。两卡交域在坐标中为 $\varphi_\alpha(U_\alpha\cap U_\beta)\times\mathbb R^n$，是开集。转移映射为同胚，每个坐标开集的逆像在其他卡中也开。因此 $\pi^{-1}(U_\alpha)$ 开，$\Phi_\alpha$ 确为同胚。

投影局部为 $(x,\xi)\mapsto x$，故光滑且连续。基点不同的两点由基空间中不交开邻域的逆像分开。若基点相同，在一张共同的切丛卡里取两个不交的 $\mathbb R^{2n}$ 开球，再拉回即可。

> 续见 proofs/imp.mf-tangent-bundle-smooth.4.md
