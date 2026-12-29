# 消去层化为零的预层，再比较谱序列与系数
`imp.paracompact-cech` · 推出 · strong 边 · 根 `../`

`lem.paracompact-cech-vanishing` 局部零预层的 Čech 消失 + `thm.long-exact` 长正合列 + `prop.ab-axioms-examples` AB 公理的例子表 + `ax.choice` 选择公理 + `def.paracompact` 仿紧空间 + `prop.cech-as-colim` Čech 上同调是沿覆盖筛的余极限 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `prop.higher-cohomology-presheaf-zero` 高次上同调预层的关联层为零 + `cor.cech-cohomology-spectral` Čech 到上同调的谱序列 + `prop.spectral-degenerate-row` 单行或单列谱序列的退化 → `thm.paracompact-cech-equals-sheaf` 仿紧空间上的 Čech 就是上同调

，阿贝尔群的滤过余极限正合，取余极限后仍得长正合列。应用于 $0\to K\to P\to I\to0$ 和 $0\to I\to P^\sharp\to L\to0$，得
$$\check H^n(X,P)\cong\check H^n(X,I)\cong\check H^n(X,P^\sharp).$$
再对层 $P^\sharp$ 用前段即可。

> 层的情形用谱序列比较，预层的情形再把 $P$ 换成它的层化。
