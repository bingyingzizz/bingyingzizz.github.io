# 用两块划分检验每个可测子集
`imp.total-variation-null-sets` · 推出 · strong 边 · 根 `../`

`def.measure-total-variation` 测度的全变差 + `def.positive-negative-null` 正集 / 负集 / 零集 + `def.mutually-singular` 相互奇异 + `prop.total-variation-basics` 全变差的基本性质 → `prop.total-variation-null-sets` 零集与奇异性的全变差判据

**(a)** 若 $E$ 是 $\nu$ 的零集，则 $E$ 的任一可测划分的每一块上 $\nu$ 都取零，故 $|\nu|(E)=0$。反之，设 $|\nu|(E)=0$。对可测子集 $A\subseteq E$，用划分 $E=A\sqcup(E\setminus A)$ 得 $|\nu(A)|\le|\nu|(E)=0$，故 $E$ 是 $\nu$ 的零集。

**(b)** 由 (a)，一个可测划分 $X=E\sqcup F$ 使 $E$ 成为 $\nu$ 的零集，当且仅当它使 $|\nu|(E)=0$。条件 $\mu(F)=0$ 在两边相同，故 $\nu\perp\mu$ 与 $|\nu|\perp\mu$ 等价。

> 续见 proofs/imp.total-variation-null-sets.2.md
