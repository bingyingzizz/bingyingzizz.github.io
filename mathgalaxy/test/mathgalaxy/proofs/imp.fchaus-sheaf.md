# 层条件即保有限积
`imp.fchaus-sheaf` · 推出 · strong 边 · 根 `../`

`def.free-compact-hausdorff` 自由紧 Hausdorff 空间 + `prop.fchaus-pretopology` 自由紧 Hausdorff 空间上的预拓扑 + `def.sheaf` 层 → `prop.fchaus-sheaf` 自由紧 Hausdorff 空间上层的判据

**证明。** 覆盖是有限分解 $F=\coprod_{i\in I}F_{i}$（`prop.fchaus-pretopology`）。层条件要求
$$X(F)\longrightarrow\prod_{i}X(F_{i})\rightrightarrows\prod_{i,j}X(F_{i}\times_{F}F_{j})$$
是等化子。$i=j$ 时含入是单射，$F_{i}\times_{F}F_{i}=F_{i}$，两个投影都是恒等；$i\ne j$ 时 $F_{i}\times_{F}F_{j}=\emptyset$。

**层 $\implies$ 保有限积。** 空族覆盖 $\emptyset$，层条件给出 $X(\emptyset)$ 是单点集。于是两支箭头在每个分量上都相同，等化子是整个 $\prod_{i}X(F_{i})$，故 $X(F)\cong\prod_{i}X(F_{i})$。

**保有限积 $\implies$ 层。** 空积情形给出 $X(\emptyset)$ 是单点集，同样两支箭头相同，而 $X(F)\cong\prod_{i}X(F_{i})$ 即所需的等化子。$\blacksquare$
