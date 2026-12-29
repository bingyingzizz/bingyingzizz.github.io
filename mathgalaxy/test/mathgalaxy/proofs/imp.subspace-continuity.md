# 把相对开集看作含入映射的原像
`imp.subspace-continuity` · 推出 · strong 边 · 根 `../`

`def.subspace-topology` 子空间拓扑 + `def.continuous-map` 连续映射 + `prop.preimage-operations` 原像保持并、交与补 → `prop.subspace-continuity` 子空间拓扑的映射判据

各开集的原像 $i^{-1}(U)=U\cap Y$ 包含空集和全空间，且原像保持任意并及有限交，故构成拓扑。使 $i$ 连续的拓扑必须含有这些集合。对每个开集 $U\subseteq X$，有 $f^{-1}(U\cap Y)=(i\circ f)^{-1}(U)$，两种连续性因而等价。
