# 把正测度集拉回到零集的子集
`imp.lebesgue-composition` · 推出 · strong 边 · 根 `../`

`def.lebesgue-measurable` Lebesgue 可测 + `thm.completion` 测度完备化定理 + `thm.ls-exists` 分布函数与 Borel 测度的对应 + `prop.measure-basic` 测度的基本性质 + `ax.choice` 选择公理 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.monotone-inverse` 反函数连续 → `ex.lebesgue-composition` 连续内函数与 Lebesgue 可测外函数的复合反例

在 $h(C)$ 中按两点之差为有理数的等价关系各选一个代表，组成 $A$。对 $q\in[-1,1]\cap\mathbb Q$，$A+q$ 两两不交，其并覆盖 $h(C)$ 且包含于 $[-1,2]$。固定 $q$。平移把 Borel 集送到 Borel 集。测度 $E\mapsto m(E+q)$ 与 $m$ 在每个有界半开区间上都给出区间长度，故由实轴测度的唯一性知二者在 Borel 集上一致。平移也把 Borel 零集的子集送到 Borel 零集的子集，因而保持完备化后的 Lebesgue 测度。若 $A$ 可测，则其测度为零时该并为零，测度为正时该并测度无穷，均矛

> 续见 proofs/imp.lebesgue-composition.4.md
