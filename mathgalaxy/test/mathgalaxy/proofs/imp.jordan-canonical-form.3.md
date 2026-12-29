# 根子空间分解 + 幂零块 $\implies$ Jordan 标准形
`imp.jordan-canonical-form` · 推出 · strong 边 · 根 `../`

`thm.primary-decomposition` 根子空间分解 + `thm.vsbasis` 基扩充定理 + `def.quotient-vs` 商空间 → `thm.jordan-canonical-form` Jordan 标准形

**基与块。** 从下往上，$B_1\cup\cdots\cup B_j$ 是 $K_j$ 的基：模去 $K_{j-1}$ 后，$B_j$ 的像既生成商空间又线性无关，余下的生成性与无关性由前一层给出。令 $B_{s+1}=\emptyset$。每个 $v\in B_j\setminus NB_{j+1}$ 发起一条链，按 $N^{j-1}v,\ldots,Nv,v$ 排列。因层间映射在基向量上单射，每个元素至多有一个上一层前驱，故这些链不交且穷尽所有代表。$N$ 把首向量送到零，把其余向量送到前一个，矩阵恰为上移位块，加回标量部分便得到 Jordan 块。

> 续见 proofs/imp.jordan-canonical-form.4.md
