# 把长正合列拆成短正合列，再取秩的交错和
`imp.mv-euler-additivity` · 推出 · strong 边 · 根 `../`

`thm.mv-homology` Mayer–Vietoris（同调） + `prop.abelian-group-rank-sum` 直和与挠群的秩 + `prop.abelian-group-rank-additivity` 秩的可加性 → `prop.mv-euler-additivity` 开覆盖下的 Euler 示性数

**有限性。** 由有限直和的秩公式，$\operatorname{rank}G_{3p+1}$ 是 $U,V$ 的第 $p$ 次同调的秩之和。由假设，$G_{3p+1}$ 与 $G_{3p+2}$ 的秩都有限，且当 $p$ 充分大时为零。由 `prop.abelian-group-rank-additivity`，子群与商群的秩不超过原群的秩。$I_{3p+1}$ 是 $G_{3p+1}$ 的商，$I_{3p}$ 是 $G_{3p-1}$ 的子群，所以 $G_{3p}=H_p(X)$ 的秩等于 $\operatorname{rank}I_{3p+1}+\operatorname{rank}I_{3p}$，它有限，且当 $p$ 充分大时为零。

> 续见 proofs/imp.mv-euler-additivity.3.md
