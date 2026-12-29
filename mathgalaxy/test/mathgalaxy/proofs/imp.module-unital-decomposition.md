# 单位元的作用是幂等投影
`imp.module-unital-decomposition` · 推出 · strong 边 · 根 `../`

`def.ring` 环 + `def.module` 模 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 → `lem.module-unital-decomposition` 模的幺部分分解

$m\mapsto 1m$ 是加法同态，且 $1(1m)=(1\cdot1)m=1m$。记该同态为 $P$。由定义 $M_1$ 是 $P$ 的不动点集，即 $\ker(P-\operatorname{id}_M)$。又 $M_0$ 就是加法同态的核 $\ker P$，因为 $1m=0$ 时对每个 $r$ 有 $rm=r(1m)=0$，反向只需取 $r=1$。由于 $M$ 交换，$P-\operatorname{id}_M$ 也是加法同态。由群同态的核是子群可知，$M_1$ 和 $M_0$ 都是 $M$ 的子群。故对任意 $m$，分解
$$m=1m+(m-1m)$$
中第一项在 $M_1$；第二项对任意 $r$ 满足 $r(m-1m)=rm-(r\cdot1)m=0$，在 $M_0$。若 $m\in M_1\cap M_0$，则 $m=1m=0$。故每个元素的分解唯一，作为加法群（即整

> 续见 proofs/imp.module-unital-decomposition.2.md
