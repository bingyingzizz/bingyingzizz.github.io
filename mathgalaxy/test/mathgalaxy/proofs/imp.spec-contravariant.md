# 取素理想原像并拉回局部分式
`imp.spec-contravariant` · 推出 · strong 边 · 根 `../`

`prop.prime-preimage` 素理想的逆像 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `prop.affine-spectrum-stalks` 仿射谱的茎 → `prop.spec-contravariant` 仿射谱的反变性

**点与开集。** 若 $B$ 为零环，源空间为空，拉回到空开集的保幺同态唯一，无须检验任何茎。若 $B$ 非零，保幺性保证 $A$ 也非零。对 $\mathfrak q\in\operatorname{Spec}B$，原像 $\mathfrak p=\varphi^{-1}(\mathfrak q)$ 是素理想。记这个映射为 $f$。因为 $a\notin\mathfrak p$ 当且仅当 $\varphi(a)\notin\mathfrak q$，有 $f^{-1}(D(a))=D(\varphi(a))$，故 $f$ 连续。

> 续见 proofs/imp.spec-contravariant.2.md
