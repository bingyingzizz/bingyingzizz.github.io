# 把同态写成有限方程，再让恒等映射两次经有限阶段分解
`imp.finitely-presented-module-criterion` · 推出 · strong 边 · 根 `../`

`def.finitely-presented-module` 有限可表示模 + `def.exact-sequence` 一般正合列 + `prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `prop.module-category-properties` 模范畴的正合性与生成元 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 + `prop.filtered-exact` 滤过余极限正合 + `def.finitely-generated-module` 有限生成模 + `prop.quotient-module-construction` 商模的运算与自然投影 + `prop.quotient-module-universal` 商模的泛性质 → `prop.finitely-presented-module-criterion` 有限可表示模的有限自由表示判据

足模公理，余锥诱导的映射也保持它们。阿贝尔群同理。由 `prop.filtered-exact`，集合中的滤过余极限保持有限积和等化子，故对上面的解集取余极限正好得到余极限模中的解集。此对应由各阶段映射诱导，即 `def.finitely-presented-module` 中的比较映射，因

> 续见 proofs/imp.finitely-presented-module-criterion.6.md
