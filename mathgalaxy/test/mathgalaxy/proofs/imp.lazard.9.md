# 消去有限关系并构造有向的有限自由模系统
`imp.lazard` · 推出 · strong 边 · 根 `../`

`def.flat-module` 平坦模 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.filtered-category` 滤过范畴 + `prop.filtered-exact` 滤过余极限正合 + `prop.free-flat` 自由模平坦 + `ax.choice` 选择公理 → `thm.lazard` 平坦模的结构定理

取可数轮的并得有向集，因为任意两个指标的下集之并有限，下一轮有共同上界。沿 $D$ 限制余锥不改变余极限：给定限制图的余锥，用第一轮各原对象的指标取出对应的腿。对每个箭头 $a:c\to d$，把 $a$ 与 $1_c$ 作为约束，在某个共同上界比较可得两腿与 $a$ 相容。同样用两条恒等箭头比较同一对象的不同指标，得所有腿均由这些原始腿决定。故余锥唯一延拓，所构造的有向系统仍以 $F$ 为余极限。
