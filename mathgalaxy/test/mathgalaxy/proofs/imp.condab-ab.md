# 由逐点正合性继承公理
`imp.condab-ab` · 推出 · strong 边 · 根 `../`

`prop.condab-section` 截面函子保极限余极限 + `prop.ab6` AB6：滤过余极限与积交换 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `lem.yoneda` 米田引理 + `prop.filtered-exact` 滤过余极限正合 + `ax.choice` 选择公理 → `thm.condab-ab` 凝聚态阿贝尔群满足 AB6 与 AB4*

固定不可数强极限基数 $\kappa$，取界内自由紧 Hausdorff 测试对象的小骨架。由 `prop.condab-section` 的函子范畴描述，各截面函子联合反映同构，且逐点核、余核仍属该范畴。$\mathbf{Ab}$ 中典范余像到像的比较为同构，故该加法范畴为阿贝尔范畴。所有小极限与余极限存在；积、余积、滤过余极限的正合性逐点检验。阿贝尔群的小积和小直和保持核；对满射之积，选择公理允许逐坐标选择原像，对直和则只需提升有限多项，故二者正合。为证明阿贝尔群中的滤过余极限正合，先说明遗忘函子 

> 续见 proofs/imp.condab-ab.2.md
