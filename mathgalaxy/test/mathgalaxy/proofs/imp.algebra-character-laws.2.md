# 取适配子表示的基，再分别对角块求迹
`imp.algebra-character-laws` · 推出 · strong 边 · 根 `../`

`prop.trace-basic` 迹的线性、循环性与相似不变性 + `cor.idempotent-diagonal` 幂等算子的对角形 + `prop.quotient-representation-construction` 商表示的良定义与投影 + `thm.vsbasis` 基扩充定理 + `def.direct-sum-representation` 表示的直和 + `def.representation-morphism` 表示同态 → `prop.algebra-character-laws` 代数特征标的同构不变性与可加性

取 $W$ 的基并扩充到 $V$ 的基，新增向量的陪集构成商空间的基。因 $W$ 稳定，$\theta(a)$ 为分块上三角矩阵。左上块是 $W$ 上的作用，右下块是商表示的作用，沿对角线求和就得到公式。直和时取一个直和项为 $W$，商表示与剩余直和项的直和同构。有限维时非零项只有有限多个，逐项使用此式即得直和的可加性。

> 续见 proofs/imp.algebra-character-laws.3.md
