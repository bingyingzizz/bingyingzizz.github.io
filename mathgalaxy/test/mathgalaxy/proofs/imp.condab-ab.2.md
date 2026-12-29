# 由逐点正合性继承公理
`imp.condab-ab` · 推出 · strong 边 · 根 `../`

`prop.condab-section` 截面函子保极限余极限 + `prop.ab6` AB6：滤过余极限与积交换 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `lem.yoneda` 米田引理 + `prop.filtered-exact` 滤过余极限正合 + `ax.choice` 选择公理 → `thm.condab-ab` 凝聚态阿贝尔群满足 AB6 与 AB4*

$U:\mathbf{Ab}\to\mathbf{Set}$ 创建滤过余极限与有限极限。对小滤过图 $A_i$，先取底集合的余极限。两个代表元可移至共同阶段后相加；取负在单一阶段进行，零元由任一阶段的零元给出。若换代表元，滤过性使有限个相等关系在同一后续阶段同时成立，故这些运算与代表元无关；同样把有限个代表元移至共同阶段即可验证群公理。由底集合余极限诱导的相容群同态保持这些运算，故该群给出阿贝尔群的余极限。有限极限则在有限积中取满足图中各相等关系的子群；这些关系对逐坐标加法、取负及零元封闭，

> 续见 proofs/imp.condab-ab.3.md
