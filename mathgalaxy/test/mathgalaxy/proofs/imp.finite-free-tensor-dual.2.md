# 经对偶同构与柯里化
`imp.finite-free-tensor-dual` · 推出 · strong 边 · 根 `../`

`prop.module-dual-tensor-hom` 对偶张量到 Hom 的自然映射 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `prop.tensor-symmetry` 交换环上张量积的对称律 + `def.module-hom` 模同态 + `def.module-dual` 模的代数对偶 → `cor.finite-free-tensor-dual` 有限投射模张量积的对偶

两个构造都是 $R$-线性的，且互逆（在纯张量上直接验证，纯张量生成张量积）。故 $\operatorname{Hom}_R(M,N^*)\cong(M\otimes_RN)^*$。

复合映射把 $f\otimes g$ 送到 $m\otimes n\mapsto f(m)g(n)$，且两步都自然。若只有 $N$ 有限生成投射，交换两因子应用刚证结论，再用张量积对称同构；因 $R$ 交换，交换后在纯张量上仍是原公式。第二步的自然性可直接在纯张量上验证，因为对两个因子预合成线性映射等于在配对的两个变量中分别代入。 ∎
