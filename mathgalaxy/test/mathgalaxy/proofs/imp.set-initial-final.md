# 考察以空集为源和以单点集为靶的函数
`imp.set-initial-final` · 推出 · strong 边 · 根 `../`

`def.function` 映射 + `def.final-initial` 终对象 / 始对象 → `prop.set-initial-final` 集合范畴的始对象与终对象

对任意集合 $X$，空图像是唯一的函数 $\emptyset\to X$，每个 $x\in X$ 只能映到 $*$，所以也恰有一个函数 $X\to\{*\}$。这分别是始对象和终对象的泛性质。若存在零对象 $O$，由终性和始性就分别有函数 $\{*\}\to O$ 与 $O\to\emptyset$。复合必须把 $*$ 送到空集的某个元素，矛盾。
