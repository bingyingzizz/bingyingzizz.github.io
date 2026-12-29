# 从关系集合中分离出逐项选择
`imp.arbitrary-product` · 推出 · strong 边 · 根 `../`

`thm.product` 笛卡尔积存在 + `prop.ordered-pair-equality` 有序对相等判据 + `ax.union` 并集公理 + `prop.power-set-existence` 幂集的存在与唯一性 + `ax.sep` 分离公理模式 + `def.pair` 有序对 + `def.indexed-product` 指标族的笛卡尔积 → `thm.arbitrary-product` 任意族笛卡尔积存在

**分离出积。** 由 `thm.product`，二元积 $I\times U$ 存在，再由 `prop.power-set-existence` 得其幂集也是集合。在这个幂集中用分离公理模式选出满足下式的关系 $R$
$$\forall i\in I,\quad (\exists !\,x\in U,\ (i,x)\in R)\ \land\ (\forall y\in U,\ (i,y)\in R\to y\in A_i).$$
前一条件使 $R$ 恰为一个从 $I$ 到 $U$ 的函数图像，后一条件说明在每个 $i$ 处的函数值属于 $A_i$。反过来，每个满足 $f(i)\in A_i$ 的映射 $f:I\to U$，其图像都是 $I\times U$ 的子集并满足这两个条件。按 `def.indexed-product` 的定义，所得集合正是所求的积。

> 续见 proofs/imp.arbitrary-product.3.md
