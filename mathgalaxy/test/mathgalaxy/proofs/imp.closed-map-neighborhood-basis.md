# 用闭映射构造饱和邻域
`imp.closed-map-neighborhood-basis` · 推出 · strong 边 · 根 `../`

`def.closed-set` 闭集与闭包 + `def.continuous-map` 连续映射 + `def.closed-map` 闭映射 + `def.neighborhood-basis` 邻域与邻域基 → `prop.closed-map-neighborhood-basis` 闭映射的邻域基

由 `def.continuous-map`，$A$ 的每个开邻域的原像都是 $\pi^{-1}(A)$ 的开邻域，所以一般邻域的原像也仍是邻域。反过来，给定 $\pi^{-1}(A)$ 的任一邻域，在其中取开邻域 $V$。令
$$U := X \setminus \pi(Y \setminus V).$$
由 `def.closed-set` 知 $Y\setminus V$ 闭。$\pi$ **闭**说明 $\pi(Y\setminus V)$ 闭，故 $U$ 是开集。逐条验：
- **$A \subseteq U$**：若 $a \in A$，则 $\pi^{-1}(a) \subseteq \pi^{-1}(A) \subseteq V$，故 $\pi^{-1}(a) \cap (Y\setminus V) = \emptyset$，即 $a \notin \pi(Y\setminus V)$，于是 $a \in U$；

> 续见 proofs/imp.closed-map-neighborhood-basis.2.md
