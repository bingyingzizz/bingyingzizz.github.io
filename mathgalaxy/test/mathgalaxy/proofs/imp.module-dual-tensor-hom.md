# 由张量积泛性质构造
`imp.module-dual-tensor-hom` · 推出 · strong 边 · 根 `../`

`def.module` 模 + `def.module-hom` 模同态 + `def.tensor-module` 张量积 + `def.free-module` 自由模 + `prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `prop.tensor-preserves-direct-sums` 张量积保持直和 + `def.finitely-generated-module` 有限生成模 + `def.projective-object` 投射 / 内射对象 → `prop.module-dual-tensor-hom` 对偶张量到 Hom 的自然映射

记 $\beta(f,n)=(m\mapsto f(m)n)$。取右模结构 $mr=rm$。$\beta$ 对两个变元可加，且
$$\beta(rf,n)=\beta(f,rn)=r\beta(f,n),$$
故它是平衡映射。张量积泛性质先给出加法群同态 $\Phi$；在纯张量上由上式知 $\Phi$ 是 $R$-线性的。对 $M$ 反变（预复合）、对 $N$ 共变（后复合），代入纯张量即验证自然性。下面给出的坐标逆映射都是 $R$-线性的有限和。

> 续见 proofs/imp.module-dual-tensor-hom.2.md
