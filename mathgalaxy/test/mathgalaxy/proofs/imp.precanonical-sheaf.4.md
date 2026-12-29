# 层条件化为余积与商条件
`imp.precanonical-sheaf` · 推出 · strong 边 · 根 `../`

`def.pretopos` 预拓扑斯 + `def.precanonical-topology` 预标准拓扑 + `prop.precanonical-site` 预标准覆盖的三条公理 + `thm.sheaf-descent` 层的下降条件 + `prop.regular-epi-kernel-pair` 正则满态射的核对刻画 → `prop.precanonical-sheaf` 预标准拓扑下的层

**(两条 $\implies$ 层)** 给定覆盖 $(X_{i}\to X)_{i}$，$p : Y:=\coprod_{i}X_{i}\to X$ 满，故正则。由 `prop.regular-epi-kernel-pair`，$X=Y/R$，其中 $R=Y\times_{X}Y=\coprod_{i,j}X_{i}\times_{X}X_{j}$（余积在拉回下稳定）。由第二条 $F(X)\cong\operatorname{Eq}(F(Y)\rightrightarrows F(R))$；由第一条 $F(Y)=\prod_{i}F(X_{i})$、$F(R)=\prod_{i,j}F(X_{i}\times_{X}X_{j})$，两个平行箭头与各投影相容。这正是该族的层条件。∎
