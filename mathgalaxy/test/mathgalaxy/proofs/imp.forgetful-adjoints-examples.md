# 由连续映射的方向确定伴随
`imp.forgetful-adjoints-examples` · 推出 · strong 边 · 根 `../`

`prop.free-objects-examples` 自由对象的构造 + `prop.cg-coreflective` 紧生成空间是余反射子范畴 + `def.adjoint` 伴随函子 → `prop.forgetful-adjoints-examples` 遗忘与含入的伴随

自由对象的唯一延拓给出自然的伴随双射。对集合 $S$ 和空间 $X$，任意 $S\to U(X)$ 都给出连续映射 $D(S)\to X$，因为原像都是开集。任意 $U(X)\to S$ 都给出连续映射 $X\to J(S)$，因为只需检验空集和全空间。这两组对应保持底层映射，故自然。最后，紧生成空间的余反射性质给出 $\operatorname{Hom}(iY,X)\cong\operatorname{Hom}(Y,kX)$，这确定 $k$ 在右边。∎
