# 从关系集合中分离出逐项选择
`imp.arbitrary-product` · 推出 · strong 边 · 根 `../`

`thm.product` 笛卡尔积存在 + `prop.ordered-pair-equality` 有序对相等判据 + `ax.union` 并集公理 + `prop.power-set-existence` 幂集的存在与唯一性 + `ax.sep` 分离公理模式 + `def.pair` 有序对 + `def.indexed-product` 指标族的笛卡尔积 → `thm.arbitrary-product` 任意族笛卡尔积存在

**边界情形。** 若某个 $A_i=\emptyset$，则没有 $f$ 能满足 $f(i)\in A_i$，故积为空集。若 $I=\emptyset$，则 $U=\emptyset$，$I\times U=\emptyset$，它的子集只有空集。空集作为关系满足上面的条件，因为没有 $i\in I$ 需要检验。所以积恰有一个元素，即空函数。
