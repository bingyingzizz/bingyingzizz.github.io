# 固定乘法的一个变量，再用逆元给出逆映射
`imp.topological-group-translations` · 推出 · strong 边 · 根 `../`

`def.topological-group` 拓扑群 + `def.group` 群 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.continuous-composition` 连续映射的复合 + `def.homeomorphism` 同胚 + `def.neighborhood-basis` 邻域与邻域基 → `prop.topological-group-translations` 拓扑群的平移是同胚

**子集与邻域。** 有 $gA=L_g(A)$、$Ag=R_g(A)$，而同胚及其逆都把开集映为开集，把闭集映为闭集，这就给出关于开与闭的断言。若 $N$ 是 $e$ 的邻域，取开集 $U$ 使 $e\in U\subseteq N$，则 $gU$ 开且 $g\in gU\subseteq gN$，故 $gN$ 是 $g$ 的邻域。反过来，若开集 $W$ 满足 $g\in W\subseteq gN$，则 $g^{-1}W$ 开且 $e\in g^{-1}W\subseteq N$。右平移的情形相同。∎
