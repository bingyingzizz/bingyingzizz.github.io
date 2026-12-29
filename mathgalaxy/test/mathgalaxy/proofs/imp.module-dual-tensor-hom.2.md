# 由张量积泛性质构造
`imp.module-dual-tensor-hom` · 推出 · strong 边 · 根 `../`

`def.module` 模 + `def.module-hom` 模同态 + `def.tensor-module` 张量积 + `def.free-module` 自由模 + `prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `prop.tensor-preserves-direct-sums` 张量积保持直和 + `def.finitely-generated-module` 有限生成模 + `def.projective-object` 投射 / 内射对象 → `prop.module-dual-tensor-hom` 对偶张量到 Hom 的自然映射

**$M$ 有有限基 $e_i$。** 坐标同态 $e_i^*$ 满足 $f=\sum_if(e_i)e_i^*$。令 $\Psi(T)=\sum_ie_i^*\otimes T(e_i)$。由 $m=\sum_ie_i^*(m)e_i$ 得 $\Phi\Psi(T)(m)=T(m)$；对纯张量，$\Psi\Phi(f\otimes n)=\sum_ie_i^*\otimes f(e_i)n=f\otimes n$。故二者互逆。

> 续见 proofs/imp.module-dual-tensor-hom.3.md
