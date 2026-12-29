# 在适配标架中展开内积并取行列式
`imp.dg-I` · 推出 · strong 边 · 根 `../`

`def.first-fundamental-form` 第一基本形式 + `def.moving-frame` 活动标架 + `lem.adapted-frame` 适配标架的余标架展开 + `thm.chain-rule-multi` 多元链式法则 + `def.arc-length` 弧长 → `prop.first-form-coordinates` 第一基本形式的坐标表示

正则参数化的微分单射，故 $I$ 正定，长度为 $\sqrt{I(v,v)}$，两非零切向量的夹角余弦为内积除以两长度之积。由链式法则，参数曲线的弧长为速度在此度量下的长度的积分。设 $C$ 为正交单位余标架相对于参数余标架的系数矩阵，则度量矩阵为 $C^{\mathsf T}C$，故 $EG-F^2=(\det C)^2$。由外积的交错性，$\omega^1\wedge\omega^2=(\det C)\,\mathrm du\wedge\mathrm dv$。取与参数相容的定向时行列式为正，反向时为负，取绝对值给出与定向无关的面积密度。

∎
