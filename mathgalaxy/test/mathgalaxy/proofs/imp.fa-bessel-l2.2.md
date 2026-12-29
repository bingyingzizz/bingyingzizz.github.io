# 用 Parseval 等式证明保范，用有限截断构造原像
`imp.fa-bessel-l2` · 推出 · strong 边 · 根 `../`

`thm.bessel-parseval` Bessel 与 Parseval + `thm.orthonormal-basis-exists` 正交基存在 + `def.separable-space` 可分空间 + `prop.orthogonal-family-summation` 正交族的可求和判据 + `prop.ell2-hilbert` 平方可和族的可数支撑与完备性 + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `thm.polarization` 极化恒等式 → `thm.separable-hilbert-is-l2` Hilbert 空间的正交基坐标

满射：给定 $(\lambda_i)\in\ell^2(I)$，取正交族 $v_i=\lambda_i e_i$。它平方可和，由 `prop.orthogonal-family-summation` 得有限部分和的网 $s_J=\sum_{i\in J}\lambda_i e_i$ 趋于某个 $x\in H$。固定 $i$，只要 $J$ 含 $i$ 就有 $\langle s_J,e_i\rangle=\lambda_i$；由 Cauchy–Schwarz 不等式，$|\langle x-s_J,e_i\rangle|\le\|x-s_J\|$，故 $\langle x,e_i\rangle=\lambda_i$。

> 续见 proofs/imp.fa-bessel-l2.3.md
