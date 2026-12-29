# 取素理想原像并拉回局部分式
`imp.spec-contravariant` · 推出 · strong 边 · 根 `../`

`prop.prime-preimage` 素理想的逆像 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `prop.affine-spectrum-stalks` 仿射谱的茎 → `prop.spec-contravariant` 仿射谱的反变性

**拉回截面。** $A\to B_{\mathfrak q}$ 把 $\mathfrak p$ 外的元素送到单位，故局部化的泛性质给出 $A_{\mathfrak p}\to B_{\mathfrak q}$。给定开集 $U$ 上的截面，将其在 $\mathfrak p$ 的值经此同态送到 $\mathfrak q$ 处。若原截面在 $W\subseteq U$ 上写成 $a/b$，所得族在 $f^{-1}(W)$ 上就写成 $\varphi(a)/\varphi(b)$。因此它是截面，与表示无关。逐点运算保证拉回保幺且与限制相容。

> 续见 proofs/imp.spec-contravariant.3.md
