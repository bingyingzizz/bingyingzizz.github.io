# 用极大部分选择函数推出选择公理
`imp.zorn-choice` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `thm.product` 笛卡尔积存在 + `ax.power` 幂集公理 + `ax.sep` 分离公理模式 + `ax.union` 并集公理 + `prop.subset-laws` 包含关系与两边互包判据 → `ax.choice` 选择公理

**④ 极大元必须「定义在全体 $I$ 上」**：若存在 $i_{0} \in I \setminus \operatorname{dom} f$，由 $A_{i_{0}} \ne \emptyset$ 取 $a \in A_{i_{0}}$，则

$$f' = f \cup \{ (i_0, a) \}$$

仍是 $\mathcal{F}$ 中的元素（$i_{0} \notin \operatorname{dom} f$，不破坏函数性），且 $f \subset f'$ —— 与 $f$ 的极大性矛盾。故 $\operatorname{dom} f = I$。

**⑤** 于是 $f : I \to \bigcup _{i \in I} A_i$ 且 $f(i) \in A_i$ 对一切 $i$ 成立，即 $f$ 是这族集合的选择函数。特别地，对任意非空集合组成的族 $F$，取 $I=F$、$A_X=X$，即得 `ax.choice`。∎

> 「按包含序取极大元，再证明它已经没法再大」—— 这是用Zorn引理造存在性对象的典型手法。
