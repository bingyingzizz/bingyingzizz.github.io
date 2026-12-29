# 把同态写成有限方程，再让恒等映射两次经有限阶段分解
`imp.finitely-presented-module-criterion` · 推出 · strong 边 · 根 `../`

`def.finitely-presented-module` 有限可表示模 + `def.exact-sequence` 一般正合列 + `prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `prop.module-category-properties` 模范畴的正合性与生成元 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 + `prop.filtered-exact` 滤过余极限正合 + `def.finitely-generated-module` 有限生成模 + `prop.quotient-module-construction` 商模的运算与自然投影 + `prop.quotient-module-universal` 商模的泛性质 → `prop.finitely-presented-module-criterion` 有限可表示模的有限自由表示判据

**从有限个关系到保持余极限。** 设有上述正合列。记两个标准基为 $(b_j)$ 和 $(e_i)$，写 $d(b_j)=\sum_{i=1}^n a_{ij}e_i$。对任意左模 $N$，由 `prop.free-module-standard-universal`，从 $R^n$ 到 $N$ 的模同态由 $e_i$ 的像 $x_i$ 唯一确定。它经 $p$ 分解当且仅当它在 $\ker p$

> 续见 proofs/imp.finitely-presented-module-criterion.2.md
