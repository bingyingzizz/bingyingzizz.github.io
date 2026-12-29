# 把长正合列拆成短正合列，再取秩的交错和
`imp.mv-euler-additivity` · 推出 · strong 边 · 根 `../`

`thm.mv-homology` Mayer–Vietoris（同调） + `prop.abelian-group-rank-sum` 直和与挠群的秩 + `prop.abelian-group-rank-additivity` 秩的可加性 → `prop.mv-euler-additivity` 开覆盖下的 Euler 示性数

开集的内部就是自身，故可用 Mayer–Vietoris 长正合列。对 $p\ge0$ 令
$$G_{3p}=H_p(X),\qquad G_{3p+1}=H_p(U)\oplus H_p(V),\qquad G_{3p+2}=H_p(U\cap V),$$
则长正合列的箭头为 $G_j\to G_{j-1}$，其中 $G_{-1}=0$。记 $I_j\subseteq G_{j-1}$ 为箭头 $G_j\to G_{j-1}$ 的像，$I_0=0$。由正合性，$G_j\to G_{j-1}$ 的核是 $I_{j+1}$，故有短正合列
$$0\to I_{j+1}\to G_j\to I_j\to0.$$

> 续见 proofs/imp.mv-euler-additivity.2.md
