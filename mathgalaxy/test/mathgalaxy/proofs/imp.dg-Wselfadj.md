# 在单位正交基中利用系数矩阵的对称性
`imp.dg-Wselfadj` · 推出 · strong 边 · 根 `../`

`def.weingarten-map` Weingarten 变换 + `lem.second-form-symmetric` 第二基本形式对称 → `prop.weingarten-self-adjoint` 形算子的自伴性

微分 $\mathrm dr_p$ 单射且像为切平面。由 $\langle n,n\rangle=1$ 微分得 $\langle\mathrm dn_p(v),n\rangle=0$，故定义式唯一确定切平面上的线性算子。以下用 $\mathrm dr_p$ 识别两个切空间。
$W(e_{j}) = -\mathrm{d}n(e_{j}) = -\sum_{i}c_{ij}e_{i} = \sum_{i}h_{ij}e_{i}$，故 $W$ 相对正交基 $(e_{1}, e_{2})$ 的矩阵就是 $(h_{ij})$。于是

$$\langle W(e_{i}), e_{j}\rangle = h_{ji} = h_{ij} = \langle e_{i}, W(e_{j})\rangle ,$$
由双线性即得自伴性。
