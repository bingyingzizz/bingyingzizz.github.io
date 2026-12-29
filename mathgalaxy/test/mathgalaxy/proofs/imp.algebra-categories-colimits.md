# 把余锥条件转化为生成元之间的关系
`imp.algebra-categories-colimits` · 推出 · strong 边 · 根 `../`

`prop.free-objects-examples` 自由对象的构造 + `def.equational-algebra` 由恒等式定义的代数结构 + `def.limit` 极限/余极限 + `thm.first-iso-algebra` 第一同构定理 + `def.algebra-congruence` 代数同余 → `prop.algebra-categories-colimits` 用生成元与关系构造余极限

记 $U$ 为遗忘到底集的函子，写 $X=\coprod_i UD(i)$。由 `prop.free-objects-examples` 取自由对象 $F(X)$，用 $x_{i,a}$ 表示 $F(X)$ 中的相应生成元。对每个基本运算 $\omega$ 和每个箭头 $\alpha:i\to j$，分别施加
$$\omega(x_{i,a_1},\ldots,x_{i,a_n})\sim x_{i,\omega_{D(i)}(a_1,\ldots,a_n)},\qquad x_{i,a}\sim x_{j,D(\alpha)(a)}.$$
第一式包括常数的情形。取含这些点对的所有同余的交。在相应的商 $Q$ 中，运算按代表元计算。每条恒等式只涉及有限个变量，为它们在 $Q$ 中的取值各选一个代表元。在 $F(X)$ 中计算两端得到相等的元素，投影到 $Q$ 就得到该恒

> 续见 proofs/imp.algebra-categories-colimits.2.md
