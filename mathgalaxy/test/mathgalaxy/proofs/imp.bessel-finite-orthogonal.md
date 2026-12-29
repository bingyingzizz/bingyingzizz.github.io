# 有限正交和的余项与最佳逼近
`imp.bessel-finite-orthogonal` · 推出 · strong 边 · 根 `../`

`def.orthonormal-family` 标准正交族 + `def.orthonormal-set` 完备标准正交族 + `def.inner-product` 内积 + `def.bound` 界与确界 + `def.net` 网 + `def.topological-convergence` 极限（滤子/网） → `thm.bessel-parseval` Bessel 与 Parseval

对有限 $J\subseteq I$，记 $P_Jx=\sum_{j\in J}\langle x,e_j\rangle e_j$。内积对第一变量线性，故 $x-P_Jx$ 与每个 $e_j$（$j\in J$）正交。于是

$$\|x-P_Jx\|^2=\|x\|^2-\sum_{j\in J}|\langle x,e_j\rangle|^2.$$

对有限部分和取上确界即得 Bessel 不等式。平方部分和随 $J$ 的扩大而单调增加。若上确界为 $\|x\|^2$，则给定 $\varepsilon>0$，可取有限集 $F$ 使平方部分和超过 $\|x\|^2-\varepsilon^2$。对每个包含 $F$ 的有限集 $J$，上式给出 $\|x-P_Jx\|<\varepsilon$，这正是有限部分和的网收敛到 $x$ 的定义。反之，若余项范数趋于零，则平方部分和的上确界必为 $\|x\|^2$，所以 (2) 与 (3) 等价。

> 续见 proofs/imp.bessel-finite-orthogonal.2.md
