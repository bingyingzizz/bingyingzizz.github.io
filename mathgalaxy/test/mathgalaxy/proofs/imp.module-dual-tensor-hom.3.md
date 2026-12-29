# 由张量积泛性质构造
`imp.module-dual-tensor-hom` · 推出 · strong 边 · 根 `../`

`def.module` 模 + `def.module-hom` 模同态 + `def.tensor-module` 张量积 + `def.free-module` 自由模 + `prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `prop.tensor-preserves-direct-sums` 张量积保持直和 + `def.finitely-generated-module` 有限生成模 + `def.projective-object` 投射 / 内射对象 → `prop.module-dual-tensor-hom` 对偶张量到 Hom 的自然映射

**$N$ 有有限基 $v_j$。** 记坐标同态 $v_j^*$，令 $\Theta(T)=\sum_j(v_j^*\circ T)\otimes v_j$。则 $\Phi\Theta(T)(m)=\sum_jv_j^*(T(m))v_j=T(m)$；对纯张量，$\Theta\Phi(f\otimes n)=\sum_jv_j^*(n)f\otimes v_j=f\otimes n$。

空基（零模）情形两边都是零模。

> 续见 proofs/imp.module-dual-tensor-hom.4.md
