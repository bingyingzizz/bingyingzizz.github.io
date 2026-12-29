# 用闭映射构造饱和邻域
`imp.closed-map-neighborhood-basis` · 推出 · strong 边 · 根 `../`

`def.closed-set` 闭集与闭包 + `def.continuous-map` 连续映射 + `def.closed-map` 闭映射 + `def.neighborhood-basis` 邻域与邻域基 → `prop.closed-map-neighborhood-basis` 闭映射的邻域基

- **$\pi^{-1}(U) \subseteq V$**：若 $y \in \pi^{-1}(U)$，则 $\pi(y) \notin \pi(Y\setminus V)$，特别地 $y \notin Y \setminus V$，即 $y \in V$。
于是每个 $\pi^{-1}(A)$ 的开邻域 $V$ 都含着一个形如 $\pi^{-1}(U)$ 的邻域，即这一族构成邻域基。∎
