# 先确定一个顶点和它的邻点的像
`imp.dihedral-normal-form` · 推出 · strong 边 · 根 `../`

`def.dihedral-group` 二面体群 + `prop.semidirect-construction` 半直积的群结构与内分解 + `prop.group-presentation` 群展示的泛性质 + `prop.group-basic` 群的基本性质 → `prop.dihedral-normal-form` 二面体群的正规形

因此这些关系也是平面等距变换的等式。抽象地，先以 $r^{n-1}$ 和 $s$ 分别代替 $r^{-1}$ 和 $s^{-1}$，利用群的整数幂运算律及 $sr^k=r^{-k}s$（由 $sr=r^{-1}s$ 逐个移过 $r$），把所有 $s$ 移到右端，再按 $r^n=s^2=1$ 化简，故这些关系给出的群至多有 $2n$ 个元素。由群展示的泛性质，把两个生成元分别送到上述旋转和反射，就得到同态。正规形说明它满射，而两个群的阶只能同为 $2n$，故为同构。正规形表明 $\langle r\rangle$ 和 $\langle s\rangle$ 分别为 $n$ 阶与二阶循环群，交为平凡群，乘积是全群。旋转子群在 $r$ 和 $s$ 的共轭下都保持不变，因而在每个 $r^ks^\varepsilon$ 的共

> 续见 proofs/imp.dihedral-normal-form.3.md
