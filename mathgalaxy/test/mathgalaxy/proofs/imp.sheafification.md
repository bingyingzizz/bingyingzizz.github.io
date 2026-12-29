# 两次 Čech 构造与层化的泛性质
`imp.sheafification` · 推出 · strong 边 · 根 `../`

`def.cech-functor` Čech 函子 + `prop.cech-properties` Čech 函子的性质 + `def.adjoint` 伴随函子 + `def.sheaf` 层 + `def.separated-presheaf` 分离预层 → `thm.sheafification` 层化

记 $\eta_T:T\to\widehat{H}T$ 为典范映射，$T^{\sharp}:=\widehat{H}\widehat{H}T$。

**落到层上。** $\widehat{H}T$ 分离，分离预层再作用一次得到层（`prop.cech-properties` 第 2 条），所以 $T^{\sharp}$ 是层。

**层上恒等。** $F$ 是层时 $\eta_F$ 是同构（第 3 条），故 $F^{\sharp}\cong F$；特别地 $\sharp$ 幂等。

> 续见 proofs/imp.sheafification.2.md
