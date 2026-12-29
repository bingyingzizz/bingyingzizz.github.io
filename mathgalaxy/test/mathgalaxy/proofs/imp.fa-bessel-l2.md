# 用 Parseval 等式证明保范，用有限截断构造原像
`imp.fa-bessel-l2` · 推出 · strong 边 · 根 `../`

`thm.bessel-parseval` Bessel 与 Parseval + `thm.orthonormal-basis-exists` 正交基存在 + `def.separable-space` 可分空间 + `prop.orthogonal-family-summation` 正交族的可求和判据 + `prop.ell2-hilbert` 平方可和族的可数支撑与完备性 + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `thm.polarization` 极化恒等式 → `thm.separable-hilbert-is-l2` Hilbert 空间的正交基坐标

由正交基存在定理，可选一组标准正交基 $(e_i)_{i\in I}$。令 $Ux=(\langle x,e_i\rangle)_{i\in I}$。内积对第一变量线性，故 $U$ 线性。Bessel 不等式保证 $Ux\in\ell^2(I)$，基的完备性与 Parseval 等式给出 $\|Ux\|_2=\|x\|$，故 $U$ 是单射且保持距离。由 `prop.ell2-hilbert`，靶空间的范数也来自内积，因此对两边应用极化恒等式得到 $\langle Ux,Uy\rangle=\langle x,y\rangle$。

> 续见 proofs/imp.fa-bessel-l2.2.md
