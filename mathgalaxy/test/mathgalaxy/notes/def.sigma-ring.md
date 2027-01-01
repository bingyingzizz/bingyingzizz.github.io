# σ-环　`def.sigma-ring`　·　说明
根 `../`

验证时只需查非空、对差封闭和对可数并封闭。二元并可写成 $A\cup B=A\cup B\cup B\cup\cdots$，不必另查。

定义不要求 $X\in\mathfrak A$，所以取补未必封闭。例如实数集的全体至多可数子集组成 $\sigma$-环。有理数集属于它，补集 $\mathbb{R} \setminus \mathbb{Q}$ 不可数，不属于它。含全集的情形见 `prop.set-class-properties`。

集合环成为 $\sigma$-环的等价判据见 `thm.ring-monotone-sigma`。

**特例关系。** $\sigma$-环按定义是另满足可数并封闭的非空集合环（`def.set-ring`）。保留其非空要求，不能仅从集合环的空族约定推出空族也是 $\sigma$-环。
