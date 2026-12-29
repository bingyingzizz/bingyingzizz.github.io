# 用核包含条件验证陪集代表元无关性
`imp.quotient-universal-vs` · 推出 · strong 边 · 根 `../`

`prop.quotient-vs-construction` 商空间运算与自然投影 → `thm.quotient-universal-vs` 商空间的万有性质

由 `prop.quotient-vs-construction`，$\pi$ 是核为 $U$ 的满线性映射。若 $T=S\circ\pi$，则对每个 $u\in U$ 有 $T(u)=S(0)=0$，所以 $U\subseteq\ker T$。反过来，设 $T : V \to W$ 线性且 $U \subseteq \ker T$。

**存在性**：令 $\overline{T}(v + U) := T(v)$。

良定义：若 $v - v' \in U \subseteq \ker T$，则 $T(v - v') = 0$，即 $T(v) = T(v')$。

陪集的线性组合以相应代表元的线性组合作代表。对该代表元应用原映射，由线性得到各像的同一线性组合，故所定义的映射线性。

于是 $\overline{T} \circ \pi = T$ 由定义成立。

> 续见 proofs/imp.quotient-universal-vs.2.md
