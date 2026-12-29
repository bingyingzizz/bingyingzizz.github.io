# 尽量选取与指定子表示直和的不可约分量
`imp.ss-tfae` · 推出 · strong 边 · 根 `../`

`def.semisimple-representation` 半单表示 + `def.irreducible-representation` 不可约表示 + `def.direct-sum-representation` 表示的直和 + `def.subrepresentation` 子表示 → `thm.semisimple-characterizations` 半单表示的等价刻画

**由 (3) 得 (1)。** 从零子表示开始。若已经选出的不可约子表示的直和 $D$ 还不等于 $V$，由 (3) 取非零补表示 $T$，使 $V=D\oplus T$。在 $T$ 的非零子表示中选维数最小的一个 $S$。它不能再有非零真子表示，故不可约。由于 $S\subseteq T$，可将 $D$ 扩大为 $D\oplus S$。每一步维数严格增加，至多 $\dim V$ 步即得整个 $V$。零表示从一开始就是空直和。
