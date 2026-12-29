# 把闭集的原像分到各闭片上
`imp.pasting-closed-cover` · 推出 · strong 边 · 根 `../`

`def.closed-set` 闭集与闭包 + `def.continuous-map` 连续映射 + `def.subspace-topology` 子空间拓扑 + `prop.preimage-operations` 原像保持并、交与补 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 → `prop.pasting-closed-cover` 有限闭覆盖的粘贴引理

由 `prop.preimage-operations`，原像与取补集交换，故映射连续当且仅当每个闭集的原像闭。设 $C\subseteq Y$ 闭。因为各 $A_k$ 覆盖 $X$，且 $f|_{A_k}=f_k$，有
$$f^{-1}(C)=\bigcup_{k=1}^n f_k^{-1}(C).$$
固定 $k$。由 $f_k$ 连续，$A_k\setminus f_k^{-1}(C)=f_k^{-1}(Y\setminus C)$ 在 $A_k$ 中开。按子空间拓扑，它等于 $A_k\cap O_k$，其中 $O_k$ 在 $X$ 中开。于是
$$f_k^{-1}(C)=A_k\cap(X\setminus O_k)$$
是 $X$ 中两个闭集的交。由 `prop.closed-closure-laws`，这个交闭，有限个这样的集合之并也闭。所以 $f^{-1}(C)$ 闭，$f$ 连续。
