# 开覆盖上的局部常值函数
`imp.constant-local-functions` · 推出 · strong 边 · 根 `../`

`def.sheaf` 层 + `def.constant-presheaf` 常预层 + `def.constant-sheaf` 常层 + `def.continuous-map` 连续映射 + `def.topology` 拓扑空间与开集 + `def.connected` 连通与连通分量 → `prop.constant-sheaf-top` 拓扑空间上的常层就是离散空间的层

直接验证常预层到局部常值函数层的泛性质，无须假设整个大景上的层化函子存在。连续映射到离散空间恰为局部常值函数，它们按开覆盖唯一粘合。记此层为 $L$。给定从常预层 $\Delta E$ 到任意层 $F$ 的自然变换 $\alpha$，把局部常值函数 $u:X\to E$ 在开纤维 $U_e=u^{-1}(e)$ 上送到 $\alpha_{U_e}(e)$。不同纤维交为空，而 $F(\emptyset)$ 只有一个元素，所以这些截面唯一粘成 $F(X)$ 的元素。取逆像保持开纤维，故粘合与任意连续映射的限制相容。常函数恢复原值，且每个延拓在各纤维上都必须如此，因而唯一。这验证了层化的泛性质。非空空间上的不同

> 续见 proofs/imp.constant-local-functions.2.md
