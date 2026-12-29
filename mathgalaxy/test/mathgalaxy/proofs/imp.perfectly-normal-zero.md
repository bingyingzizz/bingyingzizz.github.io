# 将可数个分离函数按几何级数加权
`imp.perfectly-normal-zero` · 推出 · strong 边 · 根 `../`

`def.perfectly-normal-space` 完美正规空间 + `lem.urysohn` Урысон 引理 + `thm.uniform-limit-continuous` 一致收敛保连续 + `def.countable-choice` 可数选择公理 → `prop.perfectly-normal-zero` 完美正规空间的零点集判据

设空间完美正规，写闭集 $F=\bigcap_{n\ge1}U_n$，各 $U_n$ 开。闭集 $F$ 与 $X\setminus U_n$ 不交，由 `lem.urysohn` 和可数选择，取连续函数 $f_n:X\to[0,1]$ 在 $F$ 上为零，在 $X\setminus U_n$ 上为一。令 $f=\sum_{n\ge1}2^{-n}f_n$。第 $N$ 项以后的尾和至多为 $2^{-N}$，故部分和一致收敛，由 `thm.uniform-limit-continuous`，$f$ 连续，且值在 $[0,1]$ 中。在 $F$ 上各项均为零，在 $F$ 外至少一项严格为正，故零点集恰为 $F$。

> 续见 proofs/imp.perfectly-normal-zero.2.md
