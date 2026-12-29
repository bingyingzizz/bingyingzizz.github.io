# 取素理想原像并拉回局部分式
`imp.spec-contravariant` · 推出 · strong 边 · 根 `../`

`prop.prime-preimage` 素理想的逆像 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `prop.affine-spectrum-stalks` 仿射谱的茎 → `prop.spec-contravariant` 仿射谱的反变性

**检验局部性。** 按茎的取值同构，诱导的茎同态就是上述局部化之间的映射。非单位的分子属于 $\mathfrak p$，像的分子属于 $\mathfrak q$，故像仍是非单位。最后，恒等环同态保持各点和各分式。对 $A\to B\to C$，先把素理想从 $C$ 拉回 $B$ 再拉回 $A$，与直接取原像相同，截面沿反方向逐次应用这两个环同态也等于应用复合。
