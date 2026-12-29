# 逐坐标选取代表元与使其归零的阶段
`imp.ab6` · 推出 · strong 边 · 根 `../`

`def.category-of-abelian-groups` 阿贝尔群范畴 Ab + `def.filtered-category` 滤过范畴 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 + `ax.choice` 选择公理 + `def.module-category` 模范畴 + `def.limit` 极限/余极限 + `def.product` 积 / 余积 → `prop.ab6` AB6：滤过余极限与积交换

在阿贝尔群范畴或模范畴中考虑滤过图。余极限的元素可用某一阶段的元素表示。两个代表等价，当且仅当它们沿箭头映到某个共同阶段后相等。确实，由 `prop.filtered-finite-cocones`，滤过范畴中的有限图有余锥，故可合并两次这样的比较，得到传递性。加法在共同阶段计算，再取共同余锥可知结果与选择无关。负元和标量乘法同样相容。任意余锥在代表元上的取值给出唯一的同态分解，所以这就是余极限。

> 续见 proofs/imp.ab6.2.md
