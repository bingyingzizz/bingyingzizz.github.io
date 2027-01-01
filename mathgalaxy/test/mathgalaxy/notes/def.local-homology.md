# 局部同调群　`def.local-homology`　·　说明
根 `../`

这是空间对的相对同调，而不是整个空间的绝对同调。若 $\{x\}$ 在 $X$ 中闭，任一含 $x$ 的开邻域 $U$ 都由包含诱导同构 $H_i(U,U\setminus\{x\};\mathbb Z)\cong H_i(X,X\setminus\{x\};\mathbb Z)$：直接对开集 $U$ 与 $X\setminus\{x\}$ 应用 `thm.excision`。同胚诱导相应局部群的同构。带边拓扑流形上的内点与边界点可由 `prop.topological-manifold-boundary` 的局部群区分。

**相对同调的特例。** 在 `def.relative-homology` 中取子空间 $A=X\setminus\{x\}$，即可得到局部同调的定义。此定义不要求单点闭；上面的闭单点条件仅用于切除同构。
