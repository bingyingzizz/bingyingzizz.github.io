# 把同态写成有限方程，再让恒等映射两次经有限阶段分解
`imp.finitely-presented-module-criterion` · 推出 · strong 边 · 根 `../`

`def.finitely-presented-module` 有限可表示模 + `def.exact-sequence` 一般正合列 + `prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `prop.module-category-properties` 模范畴的正合性与生成元 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 + `prop.filtered-exact` 滤过余极限正合 + `def.finitely-generated-module` 有限生成模 + `prop.quotient-module-construction` 商模的运算与自然投影 + `prop.quotient-module-universal` 商模的泛性质 → `prop.finitely-presented-module-criterion` 有限可表示模的有限自由表示判据

 上为零。事实上，给定 $y\in M$，取任意原像计算其值，原像之差在核中，这就给出唯一的模同态。因此 $\operatorname{Hom}_R(M,N)$ 自然对应于满足
$$\sum_{i=1}^n a_{ij}x_i=0\qquad(1\le j\le m)$$
的元组 $(x_i)\in N^n$。系数从左作用。这里取的是集合上从 $N^n$ 到 $N^m$ 

> 续见 proofs/imp.finitely-presented-module-criterion.3.md
