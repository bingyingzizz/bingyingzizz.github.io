# 最小归纳集与递推图的最小封闭关系
`dep.omega-induction` · 推出 · strong 边 · 根 `../`

`thm.omega` 自然数集存在 + `def.function` 映射 + `thm.product` 笛卡尔积存在 + `prop.ordered-pair-equality` 有序对相等判据 + `ax.sep` 分离公理模式 + `ax.union` 并集公理 → `thm.induction` 归纳原理与递推定义

**构造函数。** 在集合 $\omega\times A$ 中用分离公理取关系 $R$，规定某对属于 $R$，当且仅当它属于每个含 $(0,a_0)$ 且对 $T(x,y)=(s(x),F(y))$ 封闭的子集。这样的子集至少有整个乘积。$R$ 本身也含初始对且对 $T$ 封闭。由分离取 $R'= \{(0,a_0)\}\cup T[R]$，其中像可在乘积中用存在量词截取。由 $R'\subseteq R$ 得 $T[R']\subseteq T[R]\subseteq R'$，故由最小性 $R=R'$。

> 续见 proofs/dep.omega-induction.3.md
