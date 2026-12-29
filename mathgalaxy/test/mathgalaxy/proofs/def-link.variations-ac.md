# 用全变差判定零集，再比较正负变差
`def-link.variations-ac` · 推出 · strong 边 · 根 `../`

`prop.total-variation-null-sets` 零集与奇异性的全变差判据 + `thm.jordan-decomposition` Jordan 分解定理 + `prop.total-variation-basics` 全变差的基本性质 + `def.mutually-singular` 相互奇异 + `def.absolute-continuity` 绝对连续 + `def.positive-negative-null` 正集 / 负集 / 零集 → `prop.ac-and-variations` 绝对连续与变差

设 $\nu\ll\mu$ 且 $\mu(E)=0$。$E$ 的每个可测子集 $A$ 也满足 $\mu(A)=0$，故 $\nu(A)=0$，即 $E$ 是 $\nu$ 的零集。由 `prop.total-variation-null-sets`，$|\nu|(E)=0$，所以 $|\nu|\ll\mu$。反之，由 $|\nu(E)|\le|\nu|(E)$，$|\nu|\ll\mu$ 推出 $\nu\ll\mu$。

若 $\nu$ 是符号测度，则 $|\nu|=\nu^++\nu^-$。Jordan 分解中的两项都是正测度，它们之和在 $E$ 上为零当且仅当两项都为零。故 $|\nu|\ll\mu$ 等价于两个变差都关于 $\mu$ 绝对连续。

> 续见 proofs/def-link.variations-ac.2.md
