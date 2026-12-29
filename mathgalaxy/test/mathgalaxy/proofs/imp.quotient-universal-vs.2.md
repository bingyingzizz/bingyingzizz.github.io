# 用核包含条件验证陪集代表元无关性
`imp.quotient-universal-vs` · 推出 · strong 边 · 根 `../`

`prop.quotient-vs-construction` 商空间运算与自然投影 → `thm.quotient-universal-vs` 商空间的万有性质

**唯一性**：设 $S : V/U \to W$ 也满足 $S \circ \pi = T$。任取 $v + U \in V/U$，则

$$S(v + U) = S(\pi(v)) = T(v) = \overline{T}(v + U)$$

故 $S = \overline{T}$。∎

> 线性映射 $T$ 能经商映射 $\pi:V\to V/U$ 分解当且仅当 $U\subseteq\ker T$。此时满足 $T=\overline T\circ\pi$ 的线性映射 $\overline T$ 唯一，因为 $\pi$ 是满射。
