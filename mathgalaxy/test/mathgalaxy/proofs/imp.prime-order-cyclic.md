# 非平凡循环子群的阶只能等于群阶
`imp.prime-order-cyclic` · 推出 · strong 边 · 根 `../`

`thm.lagrange` Lagrange 定理 + `prop.cyclic-model` 循环子群与元素的阶 → `cor.prime-order-cyclic` 素数阶群的非单位元都是生成元

任取 $x\ne e$。循环子群 $\langle x\rangle$ 包含 $e,x$，故阶大于一。由 Lagrange 定理，它的阶整除 $p$，只能等于 $p$。故 $\langle x\rangle=P$，由循环子群的阶判据也知 $x$ 的阶为 $p$。

> 若群 $P$ 的阶为素数 $p$，则其每个非单位元都生成 $P$。特别地，$P$ 是循环群。
