# 拟分离嵌入底空间　`prop.qseparated-mono`　·　说明
根 `../`

底空间不一定在测试界内，因此其凝聚态化未必是测试景上的可表示层。例如，取基数至少为 $\kappa$ 的离散空间 $E$。由 `lem.weak-hausdorff-qseparated`，$X=\underline E$ 拟分离；由 `prop.kappa-cg-basic` 与 `thm.top-cond-adjoint`，其底空间为 $E$。若 $\underline E$ 是由某个界内测试空间 $S$ 表示的层，则在单点空间上取截面给出 $E$ 与 $S$ 的底集双射，与 $|S|<\kappa\le |E|$ 矛盾。

单态射未必为同构。例如取 $\mathbb R$ 的所有至多可数的紧子集按包含构成滤过系统，并取对应凝聚态集的余极限。底空间是通常的 $\mathbb R$：每条收敛序列及其极限构成至多可数的紧集，故在各块上开就蕴含序列开，从而开。但连续含入 $[0,1]\hookrightarrow\mathbb R$ 的像不可数，不能经任何一块分解，故不来自该余极限的截面。
