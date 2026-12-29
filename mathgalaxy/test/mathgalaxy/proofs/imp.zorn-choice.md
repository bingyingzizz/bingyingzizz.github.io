# 用极大部分选择函数推出选择公理
`imp.zorn-choice` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `thm.product` 笛卡尔积存在 + `ax.power` 幂集公理 + `ax.sep` 分离公理模式 + `ax.union` 并集公理 + `prop.subset-laws` 包含关系与两边互包判据 → `ax.choice` 选择公理

设 $\{A_i\}_{i \in I}$ 是一族非空集合。要对它造出一个选择函数。

**① 部分选择函数全体。** 每个部分选择函数的图都是 $I\times\bigcup_{i\in I}A_i$ 的子集，由 `ax.union` 和 `thm.product` 得到这个积，再用 `ax.power` 和 `ax.sep` 分离出部分选择函数全体，即定义域含于 $I$、在定义域的每个 $i$ 处取值于 $A_i$ 的函数全体

$$\mathcal{F} = \{ f\subseteq I\times\bigcup_{i\in I}A_i : \operatorname{Fun}(f),\ \forall i \in \operatorname{dom} f,\ f(i) \in A_i \}.$$

> 续见 proofs/imp.zorn-choice.2.md
