# 将可数个分离函数按几何级数加权
`imp.perfectly-normal-zero` · 推出 · strong 边 · 根 `../`

`def.perfectly-normal-space` 完美正规空间 + `lem.urysohn` Урысон 引理 + `thm.uniform-limit-continuous` 一致收敛保连续 + `def.countable-choice` 可数选择公理 → `prop.perfectly-normal-zero` 完美正规空间的零点集判据

反之，若每个闭集都是这样的零点集，则 $F=\bigcap_{n\ge1}\{f<1/n\}$。再设不交闭集 $A,B$ 分别为 $f,g$ 的零点集，则 $\{f<g\}$ 与 $\{g<f\}$ 是分别包含 $A,B$ 的不交开集，因为在 $A$ 上 $f=0<g$，在 $B$ 上 $g=0<f$，而 $g-f$ 连续。结合题设的单点闭得到正规性。
