# 闭覆盖有内点与零邻域伸缩
`imp.fa-baire-tvs-ubp` · 推出 · strong 边 · 根 `../`

`def.topological-vector-space` 拓扑向量空间 + `def.baire-space` Baire 空间 + `lem.countable-closed-cover` 闭覆盖的内点 + `def.norm` 范数 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 + `prop.operator-norm` 算子范数与最小有界常数 + `def.equicontinuous` 等度连续 → `thm.ubp-baire-tvs` Baire 拓扑向量空间的一致有界

$\varepsilon>0$，令 $U=(\varepsilon/(2n+1))V$，非零倍乘是同胚，故 $U$ 是零的开邻域，且其中的全部点及所有 $i$ 满足 $\|T_ix\|<\varepsilon$。平移并用 $T_i(x+h)-T_ix=T_ih$，得到每点的等度连续。
若 $X$ 赋范且等度连续，则取 $\varepsilon=1$，选 $r>0$ 使闭单位球的缩放 $rB_X=\{x:\|x\|\le r\}$ 含于该零邻域，于是对 $\|x\|\le1$ 有 $\|T_ix\|\le1/r$，按算子范数定义得一致有界；反之，若 $C=\sup_i\|T_i\|$ 有限，则 

> 续见 proofs/imp.fa-baire-tvs-ubp.3.md
