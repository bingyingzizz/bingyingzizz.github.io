# 由覆盖公理得到筛的闭包
`imp.closed-sieve-closure` · 推出 · strong 边 · 根 `../`

`def.closed-sieve` 闭筛与筛的闭包 + `def.grothendieck-topology` Grothendieck 拓扑 + `def.sieve` 筛 → `prop.closed-sieve-closure` Grothendieck 拓扑的筛闭包性质

按 `def.closed-sieve`，$f\in\overline S$ 当且仅当 $f^*S\in J(V)$，其中 $f:V\to U$。若 $g:W\to V$，由 `def.grothendieck-topology` 的拉回稳定性，$(fg)^*S=g^*(f^*S)\in J(W)$，所以 $fg\in\overline S$。若 $f\in S$，则 $f^*S$ 是最大筛，故覆盖；所以 $S\subseteq\overline S$。

若 $f^*\overline S$ 覆盖 $V$，对其中每个箭头 $g$，有 $fg\in\overline S$，故 $g^*(f^*S)=(fg)^*S$ 覆盖。用覆盖的传递性，$f^*S$ 覆盖，即 $f\in\overline S$。因此 $\overline S$ 是闭筛。若 $Z$ 是包含 $S$ 的闭筛，则当 $f\in\overline S$ 时有 $f^*S\subseteq f^*Z$，后者也覆盖（包含覆盖筛的筛覆盖），故闭性给出 $f\in Z$。因此闭包是最小的闭筛。

特别地，$S$ 闭当且仅当 $\overline S=S$。对任意 $h:V\to U$ 和 $g:W\to V$，有

> 续见 proofs/imp.closed-sieve-closure.2.md
