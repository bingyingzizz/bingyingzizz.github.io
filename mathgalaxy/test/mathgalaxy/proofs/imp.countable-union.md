# 同时取定各集合的单射
`imp.countable-union` · 推出 · strong 边 · 根 `../`

`def.countable-choice` 可数选择公理 + `def.countable` 可数与不可数 + `prop.at-most-countable-criteria` 至多可数集的判据 + `prop.finite-set-laws` 有限集的基本性质 → `prop.countable-union` 至多可数集的可数并

设指标集 $I$ 至多可数，由 `prop.at-most-countable-criteria` 取单射 $j:I\to\mathbb N$。设各个 $A_i$ 至多可数，由同一判据，全体单射 $A_i\to\mathbb N$ 组成的集合 $U_i$ 非空。

对自然数 $n$，若 $n=j(i)$，令 $B_n=U_i$。若 $n$ 不在 $j$ 的像中，令 $B_n=\{\emptyset\}$。这是一列非空集合，由可数选择公理得到函数 $f$，使每个 $n$ 都有 $f(n)\in B_n$。令 $u_i=f(j(i))$，就同时得到一族单射 $u_i:A_i\to\mathbb N$。由 `prop.at-most-countable-criteria` 的第 3 条，并 $\bigcup_{i\in I}A_i$ 至多可数。

若某个 $A_i$ 无限，因为有限集的子集有限，并也无限。至多可数的无限集是可数集，所以并可数。∎
