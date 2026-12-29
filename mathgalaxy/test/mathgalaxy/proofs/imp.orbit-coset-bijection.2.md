# 比较陪集与像点的相等条件
`imp.orbit-coset-bijection` · 推出 · strong 边 · 根 `../`

`prop.stabilizer-subgroup` 稳定子是子群 + `def.orbit` 轨道 + `lem.left-coset-action` 左陪集上的作用与稳定子 + `def.equivariant-map` 等变映射 → `prop.orbit-coset-bijection` 轨道与稳定子陪集的双射

由稳定子定义和作用公理，$h^{-1}g\in G_x$ 等价于 $g\cdot x=h\cdot x$。所以 $gG_x\mapsto g\cdot x$ 良定义且为单射。由轨道定义，它也是满射。不要求 $G_x$ 正规，这里只把 $G/G_x$ 看作集合。由 `lem.left-coset-action`，左乘定义了陪集上的作用。记上述双射为 $f$，则 $f(a\cdot(gG_x))=(ag)\cdot x=a\cdot f(gG_x)$，正是等变条件。若作用传递，$Gx=X$，便得到最后的断言。

> 设群 $G$（不必有限）作用于集合 $X$，$x\in X$，$G_x$ 为稳定子。则 $gG_x\mapsto g\cdot x$ 是左陪集集合 $G/G_x$ 到轨道 $Gx$ 的等变双射，其中群在左陪集上按左乘作用。特别地，作用可迁时 $X$ 与 $G/G_x$ 一一对应。
