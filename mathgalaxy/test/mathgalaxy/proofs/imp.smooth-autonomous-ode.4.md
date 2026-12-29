# 用公共压缩常数控制解与初值的各阶导数
`imp.smooth-autonomous-ode` · 推出 · strong 边 · 根 `../`

`prop.continuous-map-space-metric` 紧源函数空间的一致距离 + `thm.banach-fixed-point` 压缩映射原理 + `thm.neumann-series` Neumann 级数 → `thm.smooth-autonomous-ode` 光滑自治方程的初值问题

$O(\|H\|^2)$。该式先给出连续可微，再逐阶求导即得光滑。于是 $a\mapsto z_a$ 连续且其导数由光滑运算和 $z_a$ 复合而成，归纳即知它光滑。在一致范数下连续依赖于 $a$ 的曲线，在 $(t,a)$ 上联合连续，这由三角不等式和固定曲线的连续性得到。对所有初值导数也如此。在积分方程中逐次对初值求导，再对时间求导，得到 $\partial_t D_a^j z=D_a^j(F\circ z)$。由此式对时间求导并归纳，所有混合导数都存在且连续。
