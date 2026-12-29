# 把同态写成有限方程，再让恒等映射两次经有限阶段分解
`imp.finitely-presented-module-criterion` · 推出 · strong 边 · 根 `../`

`def.finitely-presented-module` 有限可表示模 + `def.exact-sequence` 一般正合列 + `prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `prop.module-category-properties` 模范畴的正合性与生成元 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 + `prop.filtered-exact` 滤过余极限正合 + `def.finitely-generated-module` 有限生成模 + `prop.quotient-module-construction` 商模的运算与自然投影 + `prop.quotient-module-universal` 商模的泛性质 → `prop.finitely-presented-module-criterion` 有限可表示模的有限自由表示判据

**再取有限个关系。** 由标准自由模的泛性质选满射 $p:F=R^n\to M$，令 $K=\ker p$。把 $K$ 写成其有限生成子模 $K_i$ 的滤过并。对包含关系取商模之间的自然满射，则
$$\varinjlim_i F/K_i\cong M.$$
确实，由 `prop.quotient-module-construction` 与 `prop.quotient-module-universal`

> 续见 proofs/imp.finitely-presented-module-criterion.10.md
