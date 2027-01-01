# 先用倒数估计选择分母，再用取整找分子
`imp.archimedean-ordered-field-rational-density` · 推出 · strong 边 · 根 `../`

`def.ordered-field` 有序域 + `prop.rational-embedding` 有理数域到有序域的唯一嵌入 + `prop.order-rules` 序与四则运算 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 → `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密

$$x<q\le x+1/n<y.$$
故有理数在 $K$ 中稠密。此证明只依赖阿基米德性下的倒数估计与取整，不使用确界原理。

> 设 $K$ 为具有阿基米德性质的有序域，即自然数在 $K$ 中没有上界。将 $\mathbb Q$ 视为由典范保序嵌入所得的有理数子域，则 $\mathbb Q$ 在 $K$ 中稠密：对任意 $x,y\in K$，
$$x<y\ \Longrightarrow\ \exists q\in\mathbb Q:\ x<q<y.$$
不要求 $K$ 完备。
