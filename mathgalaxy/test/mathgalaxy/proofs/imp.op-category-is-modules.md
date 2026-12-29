# 让多项式变量作用为给定算子
`imp.op-category-is-modules` · 推出 · strong 边 · 根 `../`

`def.module` 模 + `def.polynomial-ring-over-ring` 交换环上的多项式环 + `def.module-hom` 模同态 → `prop.op-category-is-modules` 带算子的对象就是模

令多项式 $\sum_i a_it^i$ 作用为 $\sum_i a_iT^i$。由于 $T$ 与标量作用交换且 $T^iT^j=T^{i+j}$，多项式乘法对应于复合，常数 $1$ 作用为恒等。反过来将标量限制到 $k$，取 $t$ 的乘法为 $T$，便还原原来的数据。线性映射与 $T$、$S$ 交织当且仅当它与全部多项式作用交织，故态射也一一对应，且复合不变。∎
