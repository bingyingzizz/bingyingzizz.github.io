# 用有限投影刻画闭子群
`imp.profinite-closed-subgroup` · 推出 · strong 边 · 根 `../`

`lem.profinite-kernel-basis` 投射核构成单位元邻域基 + `prop.topological-group-translations` 拓扑群的平移是同胚 + `def.profinite-group` 投射有限群 + `def.subspace-topology` 子空间拓扑 → `prop.profinite-closed-subgroup` 投射有限群的闭子群

$f_{ij}$ 把 $p_j(H)$ 映到 $p_i(H)$，故 $(p_i(H))$ 是有限群的逆向系统，且 $H$ 含于其极限 $H'$。反过来，$H'$ 的元素满足原系统的全部相容条件，故 $H'\subseteq G$。

设 $g\in G\setminus H$。因 $H$ 闭，$G\setminus H$ 是 $g$ 的开邻域。由 `prop.topological-group-translations`，左平移 $L_{g^{-1}}$ 是同胚，把这个开邻域移到单位元处，应用邻域基引理再移回，得到 $j$ 使 $g\ker p_j$ 与 $H$ 不交。这就是说 $p_j(g)\notin p_j(H)$，故 $g\notin H'$。所以 $H=H'$。在 $G$ 诱导的子空间拓扑和 $H'$ 的逆极限拓扑中，固定有限个坐标的取值都给出同样的基本开集，故此等式也保持拓扑。
