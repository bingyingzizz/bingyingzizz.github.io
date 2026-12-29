# 把同态写成有限方程，再让恒等映射两次经有限阶段分解
`imp.finitely-presented-module-criterion` · 推出 · strong 边 · 根 `../`

`def.finitely-presented-module` 有限可表示模 + `def.exact-sequence` 一般正合列 + `prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `prop.module-category-properties` 模范畴的正合性与生成元 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 + `prop.filtered-exact` 滤过余极限正合 + `def.finitely-generated-module` 有限生成模 + `prop.quotient-module-construction` 商模的运算与自然投影 + `prop.quotient-module-universal` 商模的泛性质 → `prop.finitely-presented-module-criterion` 有限可表示模的有限自由表示判据

**先取有限个生成元。** 反过来，设 $M$ 满足该比较条件。所有有限生成子模按包含组成小滤过图，因为零子模在内，两个这样的子模之和仍有限生成。它们的并为 $M$，相容的映射逐元素拼成唯一的模同态，故这个并就是余极限。由比较映射的满射

> 续见 proofs/imp.finitely-presented-module-criterion.8.md
