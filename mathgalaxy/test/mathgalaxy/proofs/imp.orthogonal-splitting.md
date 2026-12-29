# 从向量中减去沿各基向量的分量
`imp.orthogonal-splitting` · 推出 · strong 边 · 根 `../`

`thm.gram-schmidt` Gram–Schmidt 正交化 + `def.orthogonal-complement` 正交补 → `prop.orthogonal-splitting` 有限维子空间的正交分解

由内积的共轭线性，$U^\perp$ 对线性组合封闭。交中的向量与自身正交，故为零。对 $U$ 的基用 Gram–Schmidt 得标准正交基 $e_1,\ldots,e_k$。给定 $v\in V$，令 $u=\sum_i\langle v,e_i\rangle e_i$。逐项计算得 $\langle v-u,e_j\rangle=0$，故 $v-u\in U^\perp$。若 $U=0$，空和给出 $u=0$。于是分解存在，由交为零知唯一。

若 $V=U\oplus W$ 且 $W\perp U$，则 $W\subseteq U^\perp$。将 $z\in U^\perp$ 写为 $u+w$，有 $u=z-w\in U\cap U^\perp$，故 $z=w$。又 $U\subseteq(U^\perp)^\perp$。若 $v=u+w$ 与 $U^\perp$ 正交，其中 $w\in U^\perp$，则 $0=\langle v,w\rangle=\|w\|^2$，从而 $v=u$。有限维时把两边子空间的基拼成全空间的基，计数即得维数公式。
