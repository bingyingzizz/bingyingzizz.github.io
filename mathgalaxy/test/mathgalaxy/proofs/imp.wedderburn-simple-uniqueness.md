# 由单模的自同态环恢复除环
`imp.wedderburn-simple-uniqueness` · 推出 · strong 边 · 根 `../`

`def.opposite-ring` 反环 + `prop.matrix-division-ring-column-module` 除环上矩阵环的列模 → `prop.wedderburn-simple-uniqueness` Wedderburn 分解的唯一性

记 $A=M_n(D)$。列模命题表明单左 $A$-模在同构意义下唯一，记为 $V$，且 $\operatorname{End}_A(V)\cong D^{\mathrm{op}}$。同构 $M_m(D')\cong A$ 使 $D'$ 的列模成为单 $A$-模，从而同构于 $V$。

上述列模同构通过共轭给出自同态环的同构。对任意 $\lambda\in F$，两列模上的右乘 $\lambda$ 都等于中心元 $\lambda 1_A$ 的左作用，因为给定的矩阵代数同构保持标量。列模同构与这一作用交换，故自同态环的同构也保持标量。于是 $D^{\mathrm{op}}$ 与 $D'^{\mathrm{op}}$ 作为 $F$-代数同构，故 $D\cong D'$。比较维数 $n^2\dim_FD=m^2\dim_FD'$ 得 $n=m$。 ∎

> 结论：若 $M_n(D)\cong M_m(D')$ 是 $F$-代数同构，$D,D'$ 是有限维除法代数，则 $n=m$ 且 $D\cong D'$。
