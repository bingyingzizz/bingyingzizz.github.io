# 收缩核　`def.retraction`　·　说明
根 `../`

在拓扑空间范畴中，收缩映射就是包含映射 $i$ 的左逆，这是 `def.section-retraction` 中收缩的特例。

**收缩核未必是形变收缩核。** 定义不要求 $i\circ r$ 同伦于 $\mathrm{id}_X$，加上这样一段同伦才得到 `def.deformation-retraction`。例如圆周到一点 $x_0\in S^1$ 的常值映射是收缩映射，所以 $\{x_0\}$ 是 $S^1$ 的收缩核。它不是形变收缩核，否则由 `prop.pi1-free-homotopy`，圆周的基本群平凡，与 `thm.pi1-circle` 矛盾。普通收缩核只保证包含映射在基本群上诱导单射，见 `prop.retract-pi1-injective`。

**可缩空间的子空间未必是收缩核。** 闭圆盘可缩，但其边界圆周不是它的收缩核，见 `thm.no-retraction-disk`。

度量空间中缩小距离的映射是另一个概念，见 `def.contraction`。
