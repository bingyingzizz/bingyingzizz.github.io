# 尽量选取与指定子表示直和的不可约分量
`imp.ss-tfae` · 推出 · strong 边 · 根 `../`

`def.semisimple-representation` 半单表示 + `def.irreducible-representation` 不可约表示 + `def.direct-sum-representation` 表示的直和 + `def.subrepresentation` 子表示 → `thm.semisimple-characterizations` 半单表示的等价刻画

**由 (1) 得 (2)。** 半单表示按定义是不可约表示的直和，因而这些不可约子表示的和就是整个空间。

**由 (2) 得 (3)。** 写 $V=\sum_{i\in I}S_i$，其中 $S_i$ 不可约。固定一个子表示 $W$，选出尽量多的 $S_i$，使它们与 $W$ 组成直和 $U=W\oplus\bigoplus_{i\in J}S_i$。空集可选，每个 $S_i$ 至少占一维，故有限维保证能达到最大的项数。

若 $U\ne V$，有某个 $S_k$ 不包含在 $U$ 中。交 $S_k\cap U$ 是 $S_k$ 的真子表示，因而为零。这就能再添入 $S_k$，与项数最大矛盾。于是 $U=V$，所选各项的直和给出 $W$ 的不变补空间。

> 续见 proofs/imp.ss-tfae.2.md
