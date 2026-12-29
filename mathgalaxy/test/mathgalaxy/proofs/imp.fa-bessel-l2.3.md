# 用 Parseval 等式证明保范，用有限截断构造原像
`imp.fa-bessel-l2` · 推出 · strong 边 · 根 `../`

`thm.bessel-parseval` Bessel 与 Parseval + `thm.orthonormal-basis-exists` 正交基存在 + `def.separable-space` 可分空间 + `prop.orthogonal-family-summation` 正交族的可求和判据 + `prop.ell2-hilbert` 平方可和族的可数支撑与完备性 + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `thm.polarization` 极化恒等式 → `thm.separable-hilbert-is-l2` Hilbert 空间的正交基坐标

可分时取至多可数稠密集。不同基向量距离为 $\sqrt 2$，以各基向量为中心的半径 $1/2$ 的开球两两不交，按稠密集的一个枚举给每个球取其中第一个点，就得到从基到稠密集的单射，故基至多可数。若基有限，由正交展开，每个向量都是有限线性组合，空间便是有限维的。故无穷维时基可按自然数重新编号，得到 $H\cong\ell^2(\mathbb N)$。

> 有限截断只需逼近平方和，无须穷尽整个指标集。
