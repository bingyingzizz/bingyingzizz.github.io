# 逐坐标选取代表元与使其归零的阶段
`imp.ab6` · 推出 · strong 边 · 根 `../`

`def.category-of-abelian-groups` 阿贝尔群范畴 Ab + `def.filtered-category` 滤过范畴 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 + `ax.choice` 选择公理 + `def.module-category` 模范畴 + `def.limit` 极限/余极限 + `def.product` 积 / 余积 → `prop.ab6` AB6：滤过余极限与积交换

根据 `ax.choice`，$\prod_j I_j$ 非空。对其中任意有限图，在各坐标选择余锥并拼合，得到积范畴中的余锥。因此该范畴也是滤过的。

给定右端元素 $(t_j)_j$，为每个 $j$ 选取阶段 $i_j$ 与代表元 $x_j\in M_j(i_j)$。它们组成左端在阶段 $(i_j)_j$ 的代表元，故比较同态是满射。

若阶段 $(i_j)_j$ 的代表元 $(x_j)_j$ 映为零，则可在每个坐标选择使 $x_j$ 归零的箭头 $i_j\to i'_j$。拼成的箭头使整个族归零，故比较同态也是单射。指标集为空时两端都是零对象。∎
