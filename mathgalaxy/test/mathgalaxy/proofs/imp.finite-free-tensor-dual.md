# 经对偶同构与柯里化
`imp.finite-free-tensor-dual` · 推出 · strong 边 · 根 `../`

`prop.module-dual-tensor-hom` 对偶张量到 Hom 的自然映射 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `prop.tensor-symmetry` 交换环上张量积的对称律 + `def.module-hom` 模同态 + `def.module-dual` 模的代数对偶 → `cor.finite-free-tensor-dual` 有限投射模张量积的对偶

若 $M$ 有限生成投射，对 $(M,N^*)$ 应用对偶张量到 Hom 的同构，得 $M^*\otimes_RN^*\cong\operatorname{Hom}_R(M,N^*)$。

**柯里化。** 给定线性映射 $T:M\to N^*$，配对 $(m,n)\mapsto T(m)(n)$ 对两个变元可加、$R$-线性且平衡，故由张量积泛性质给出唯一的 $\widehat T\in(M\otimes_RN)^*$，满足 $\widehat T(m\otimes n)=T(m)(n)$。

反向，对 $F\in(M\otimes_RN)^*$ 令 $T_F(m)(n)=F(m\otimes n)$；张量积的平衡性与 $F$ 的线性说明 $T_F$ 是 $M\to N^*$ 的 $R$-线性映射。

> 续见 proofs/imp.finite-free-tensor-dual.2.md
