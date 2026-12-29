# 极大元与升链条件的等价
`imp.noetherian-module-equivalences` · 推出 · strong 边 · 根 `../`

`def.dependent-choice` 依赖选择原理 + `def.noetherian-module` Noether 模 + `def.submodule` 子模 + `def.finitely-generated-module` 有限生成模 → `prop.noetherian-module-equivalences` Noether 模的等价刻画

(1) 推 (2)：若某个非空子模族 $S$ 没有极大元，则每个 $N\in S$ 都严格包含于某个 $N'\in S$。在 $S$ 上取严格包含关系，由 `def.dependent-choice` 可从任一成员出发构造一条无穷严格升链，与 (1) 矛盾。

(2) 推 (3)：设 $N$ 是子模。$N$ 的有限生成子模族非空，取极大元 $N'$。若有 $x\in N\setminus N'$，则 $N'+Rx$ 仍是 $N$ 的有限生成子模且严格大于 $N'$，矛盾。故 $N=N'$。

(3) 推 (1)：对升链 $M_1\subseteq M_2\subseteq\cdots$，并集 $N=\bigcup_iM_i$ 是子模，故由有限个元素生成。这些生成元全部落在某个 $M_k$ 中，于是 $N=M_k$，链从 $M_k$ 起稳定。 ∎
