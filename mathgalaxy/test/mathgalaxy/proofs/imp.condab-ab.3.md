# 由逐点正合性继承公理
`imp.condab-ab` · 推出 · strong 边 · 根 `../`

`prop.condab-section` 截面函子保极限余极限 + `prop.ab6` AB6：滤过余极限与积交换 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `lem.yoneda` 米田引理 + `prop.filtered-exact` 滤过余极限正合 + `ax.choice` 选择公理 → `thm.condab-ab` 凝聚态阿贝尔群满足 AB6 与 AB4*

投影的泛性质仍成立。于是 `prop.filtered-exact` 给出的集合值滤过余极限保持有限极限的比较映射，正是阿贝尔群比较同态的底集合映射。遗忘函子反映同构（双射群同态的逆仍是群同态），故滤过余极限在阿贝尔群中保持有限极限，特别保持核；它作为余极限函子又保持余核，从而正合。AB6 的独立滤过指标积公式同样逐点由 `prop.ab6` 得出。对每个自由紧测试对象 $S$，考虑它生成的自由凝聚态阿贝尔群。由 `prop.free-abelian-sheaf-adjunction` 和 `lem.yoneda` 得自然同构 $\operatorname{Hom}(\mathbb Z[S],M)\cong M(S)$。若 

> 续见 proofs/imp.condab-ab.4.md
