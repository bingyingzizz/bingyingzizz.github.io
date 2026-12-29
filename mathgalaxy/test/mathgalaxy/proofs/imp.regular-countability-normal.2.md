# 用可数族覆盖开集，再逐项删去另一族的前有限个闭包
`imp.regular-countability-normal` · 推出 · strong 边 · 根 `../`

`def.regular-space` 正则空间 + `prop.t3-shrink` T₃ 的邻域收缩判据 + `def.second-countable` 第二可数空间 + `def.perfectly-normal-space` 完美正规空间 + `def.g-delta` Gδ 集与 Fσ 集 + `def.countable-choice` 可数选择公理 → `prop.regular-countability-normal` 正则空间的两种可数条件

**再分离闭集。** 设 $A,B$ 是不交闭集。对 $X\setminus B$ 和 $X\setminus A$ 分别作上述构造，得到 $(U_n)$ 和 $(V_n)$。令

$$U=\bigcup_{n\ge1}\left(U_n\setminus\bigcup_{j\le n}\overline{V_j}\right),\qquad V=\bigcup_{n\ge1}\left(V_n\setminus\bigcup_{j\le n}\overline{U_j}\right).$$

> 续见 proofs/imp.regular-countability-normal.3.md
