# 用两块划分检验每个可测子集
`imp.total-variation-null-sets` · 推出 · strong 边 · 根 `../`

`def.measure-total-variation` 测度的全变差 + `def.positive-negative-null` 正集 / 负集 / 零集 + `def.mutually-singular` 相互奇异 + `prop.total-variation-basics` 全变差的基本性质 → `prop.total-variation-null-sets` 零集与奇异性的全变差判据

设 $\nu$ 是符号测度。由 `prop.total-variation-basics`，$|\nu|=\nu^++\nu^-$。若 $|\nu|\perp\mu$，则同一划分说明两个变差都与 $\mu$ 奇异。反之，设 $X=E_+\sqcup F_+=E_-\sqcup F_-$，其中 $\nu^\pm(E_\pm)=0$、$\mu(F_\pm)=0$。取 $E=E_+\cap E_-$、$F=F_+\cup F_-$，它们互为补集，且 $|\nu|(E)=\nu^+(E)+\nu^-(E)=0$、$\mu(F)=0$。故 $|\nu|\perp\mu$。
