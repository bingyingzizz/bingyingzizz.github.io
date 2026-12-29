# 用 Yoneda 检验单态射，用逐点推出检验满态射
`imp.presheaf-mono` · 推出 · strong 边 · 根 `../`

`lem.yoneda` 米田引理 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 → `lem.presheaf-mono-pointwise` 预层态射的单满按点检验

若 $\varphi$ 是满态射，取推出 $P=T'\sqcup_T T'$，记两个结构映射为 $j_1,j_2:T'\to P$。由 $j_1\varphi=j_2\varphi$ 和右消性得 $j_1=j_2$。预层的余极限逐对象计算，故 $P(X)$ 由两份 $T'(X)$ 的不交并识别每个 $\varphi_X(t)$ 的两个副本而得。若 $u\in T'(X)$ 不在像中，它的两个副本均不参与识别，于是 $(j_1)_X(u)\ne(j_2)_X(u)$，矛盾。

> 这里能看到米田引理的典型用法：**要把「元素层」的问题搬到「箭头层」，就先让元素变成 $h_{X}$ 到 $T$ 的箭头**。
