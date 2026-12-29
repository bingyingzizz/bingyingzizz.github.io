# 把同态写成有限方程，再让恒等映射两次经有限阶段分解
`imp.finitely-presented-module-criterion` · 推出 · strong 边 · 根 `../`

`def.finitely-presented-module` 有限可表示模 + `def.exact-sequence` 一般正合列 + `prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `prop.module-category-properties` 模范畴的正合性与生成元 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 + `prop.filtered-exact` 滤过余极限正合 + `def.finitely-generated-module` 有限生成模 + `prop.quotient-module-construction` 商模的运算与自然投影 + `prop.quotient-module-universal` 商模的泛性质 → `prop.finitely-presented-module-criterion` 有限可表示模的有限自由表示判据

由 `prop.module-category-properties`，左模的小滤过余极限存在。其底集就是各底集的滤过余极限，因为加法、负元和每个标量的作用都只需在共同阶段计算。由 `prop.filtered-finite-cocones`，有限多个代表及其相等见证可送到同一阶段，故这些运算良定义并满

> 续见 proofs/imp.finitely-presented-module-criterion.5.md
