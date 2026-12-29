# 分式的等价关系就是滤过余极限的等同关系，Ore 条件给上界、消去条件给等化
`def-dep.lochom-fractions` · 推出 · strong 边 · 根 `../`

`prop.calculus-of-fractions` 分式演算下的局部化 + `def.filtered-category` 滤过范畴 + `def.right-calculus-of-fractions` 右分式演算 → `prop.localization-hom-colim` 局部化的 Hom 是滤过余极限

**与分式等价类一致。** 按 `def.filtered-category` 已证得滤过性。集合值余极限是各阶段不交并模去由过渡映射生成的等价关系。在这里，同一阶段相等或经一次过渡就相等的元素显然有共同代表；反之，有共同代表的两项由过渡关系等同。只须核对有共同代表这个关系的传递性。因此 $w_1$ 处的 $g_1:X_1\to Y$ 与 $w_2$ 处的 $g_2:X_2\to Y$ 相等当且仅当存在 $w_3\in J$ 与态射 $a:w_3\to w_1$、$b:w_3\to w_2$ 使 $g_1a=g_2b$，即 $w_1a=w_2b=w_3\in W$ 且 $g_1a=g_2b$——这正是 `prop.calculus-of-fractions` 里分式 $(w_1,g_1)\sim(w_2,g_2)$ 的定义（传递性用到共同上界与等化性：对两

> 续见 proofs/def-dep.lochom-fractions.5.md
