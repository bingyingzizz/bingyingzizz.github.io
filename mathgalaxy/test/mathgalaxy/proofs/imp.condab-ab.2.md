# 由逐点正合性继承公理
`imp.condab-ab` · 推出 · strong 边 · 根 `../`

`prop.condab-section` 截面函子保极限余极限 + `prop.ab6` AB6：滤过余极限与积交换 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `lem.yoneda` 米田引理 + `prop.module-category-properties` 模范畴的正合性与生成元 + `prop.zmod-is-ab` Z-模就是阿贝尔群 → `thm.condab-ab` 凝聚态阿贝尔群满足 AB6 与 AB4*

。对每个自由紧测试对象 $S$，考虑它生成的自由凝聚态阿贝尔群。由 `prop.free-abelian-sheaf-adjunction` 和 `lem.yoneda` 得自然同构 $\operatorname{Hom}(\mathbb Z[S],M)\cong M(S)$。若 $f,g:M\to N$ 不同，存在这样的 $S$ 和 $x\in M(S)$ 使 $f_S(x)\ne g_S(x)$。让 $\mathbb Z[S]$ 这一项按 $x$ 对应的态射映到 $M$，其余各项取零，就给出从 $\bigoplus_S\mathbb Z[S]$ 到 $M$ 的态射，使它与 $f,g$ 的复合不同。这个小余积因而是生成元。因此满足 Grothendieck 条件以及 AB6、AB4*。
