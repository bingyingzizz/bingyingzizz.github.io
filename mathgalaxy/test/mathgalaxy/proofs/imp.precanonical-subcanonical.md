# 用余积与余等化子的泛性质检验两条等式
`imp.precanonical-subcanonical` · 推出 · strong 边 · 根 `../`

`prop.precanonical-sheaf` 预标准拓扑下的层 + `def.canonical-topology` 标准拓扑 → `prop.precanonical-subcanonical` 预标准拓扑的次标准性

固定 $X\in\mathcal C$。对有限族 $(Z_i)_i$，余积的泛性质给出
$$\operatorname{Hom}\bigl(\coprod_i Z_i,X\bigr)\cong\prod_i\operatorname{Hom}(Z_i,X),$$
空族时两边都是单点集。对 $Z$ 上的等价关系 $R\rightrightarrows Z$，商映射 $Z\to Z/R$ 是余等化子，故
$$\operatorname{Hom}(Z/R,X)\cong\operatorname{Eq}\bigl(\operatorname{Hom}(Z,X)\rightrightarrows\operatorname{Hom}(R,X)\bigr).$$
这正是 `prop.precanonical-sheaf` 中的两条等式，所以 $h_X$ 是层。

覆盖筛沿任意态射的拉回仍是覆盖筛。对这些拉回写出每个可表示预层的层条件，得到的就是 `def.canonical-topology` 中标准覆盖筛的条件，所以预标准拓扑次标准。∎
