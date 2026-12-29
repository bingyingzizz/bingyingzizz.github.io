# 用交错子式泛函证明无关性
`imp.exterior-power-finite-free-basis` · 推出 · strong 边 · 根 `../`

`def.exterior-power-module` 交换环上模的外幂 + `prop.exterior-module-universal-and-operations` 模外幂的泛性质与运算 + `def.module-hom` 模同态 + `def.free-module` 自由模 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 → `thm.exterior-power-finite-free-basis` 有限自由模外幂的基

$k=0$ 时，空楔积 $1$ 是 $R$ 的一组基。$k>0$ 时，由多重线性把每个纯楔积按基向量展开，任何重复指标都给出零。在交错关系中把两个位置换成 $x+y$ 并展开，即得对换下的变号（$x,x$ 项与 $y,y$ 项消失）。所以每个指标互异的项都是 $\pm$ 一个严格递增排列的楔积。这证明了生成性，以及 $k>n$ 时的消失。

> 续见 proofs/imp.exterior-power-finite-free-basis.2.md
