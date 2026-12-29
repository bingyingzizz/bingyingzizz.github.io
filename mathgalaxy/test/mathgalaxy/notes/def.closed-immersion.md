# 闭浸入　`def.closed-immersion`　·　说明
根 `../`

这里允许 $Z$ 为空概形。在像以外的点处，$i_*\mathcal O_Z$ 的茎是零环，第二条自动成立。

只看底层空间不够。由 $\mathbb R\subset\mathbb C$ 得到的 $\operatorname{Spec}\mathbb C\to\operatorname{Spec}\mathbb R$ 是单点到单点的同胚，但环映射不满，故不是闭浸入。

在仿射开集上，闭浸入由环的满射给出，见 `prop.closed-immersion-affine`。核理想能否局部由正则序列生成是额外条件，见 `def.regular-closed-immersion`。

一般局部环空间的 Stacks 01HK 定义另要求核理想层局部由截面生成。本节点已经假设源和目标都是概形；`prop.closed-immersion-affine` 从上述两条件直接推出仿射商模型，并说明核层在各仿射开集上由其截面生成。故在概形之间，两条条件与该定义等价；不把此等价外推到一般局部环空间。
