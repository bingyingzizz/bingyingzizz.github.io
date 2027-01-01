# 由逐点正合性继承公理
`imp.condab-ab` · 推出 · strong 边 · 根 `../`

`prop.condab-section` 截面函子保极限余极限 + `prop.ab6` AB6：滤过余极限与积交换 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `lem.yoneda` 米田引理 + `prop.module-category-properties` 模范畴的正合性与生成元 + `prop.zmod-is-ab` Z-模就是阿贝尔群 → `thm.condab-ab` 凝聚态阿贝尔群满足 AB6 与 AB4*

固定不可数强极限基数 $\kappa$，取界内自由紧 Hausdorff 测试对象的小骨架。由 `prop.condab-section` 的函子范畴描述，各截面函子联合反映同构，且逐点核、余核仍属该范畴。$\mathbf{Ab}$ 中典范余像到像的比较为同构，故该加法范畴为阿贝尔范畴。所有小极限与余极限存在；积、余积、滤过余极限的正合性逐点检验。取含幺环为整数环，由 `prop.module-category-properties` 及 `prop.zmod-is-ab`，阿贝尔群的小积、小直和及滤过余极限均正合。AB6 的独立滤过指标积公式同样逐点由 `prop.ab6` 得出

> 续见 proofs/imp.condab-ab.2.md
