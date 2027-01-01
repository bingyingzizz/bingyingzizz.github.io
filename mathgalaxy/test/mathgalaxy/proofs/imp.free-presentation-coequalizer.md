# 经由纤维上的常值性下降映射
`imp.free-presentation-coequalizer` · 推出 · strong 边 · 根 `../`

`def.free-presentation` 自由表示 + `def.equalizer` 等化子 / 余等化子 + `prop.chaus-quotient-equiv` 紧 Hausdorff 上商映射的四种说法 + `prop.quotient-continuity` 商拓扑的开集与映射判据 → `prop.free-presentation-coequalizer` 自由表示的余等化子

设 $g:F\to T$ 是到紧 Hausdorff 空间的连续映射，且 $gd_0=gd_1$。若 $p(x)=p(y)$，则由关系映射满，存在 $z\in F'$ 使 $d_0(z)=x,d_1(z)=y$，故 $g(x)=g(y)$。由 $p$ 满，唯一存在函数 $h:S\to T$ 满足 $hp=g$。又由 `prop.chaus-quotient-equiv`，紧 Hausdorff 空间之间的连续满射 $p$ 是商映射，故由 `prop.quotient-continuity`，$h$ 连续。结合 $pd_0=pd_1$，这正是余等化子的泛性质。
