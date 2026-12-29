# 把同态写成有限方程，再让恒等映射两次经有限阶段分解
`imp.finitely-presented-module-criterion` · 推出 · strong 边 · 根 `../`

`def.finitely-presented-module` 有限可表示模 + `def.exact-sequence` 一般正合列 + `prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `prop.module-category-properties` 模范畴的正合性与生成元 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 + `prop.filtered-exact` 滤过余极限正合 + `def.finitely-generated-module` 有限生成模 + `prop.quotient-module-construction` 商模的运算与自然投影 + `prop.quotient-module-universal` 商模的泛性质 → `prop.finitely-presented-module-criterion` 有限可表示模的有限自由表示判据

商再经该映射所得的像生成。把它们提升到 $K$，再添上 $K_i$ 的有限组生成元，就生成了 $K$，因为减去提升元的适当线性组合后只剩 $K_i$ 中的元素。以这 $m$ 个生成元为标准基的像定义 $d:R^m\to F$，便得到所求正合列。
