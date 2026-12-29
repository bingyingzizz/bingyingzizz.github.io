# 通过有限复测度的密度与 NBV 对应
`imp.integral-is-ac-nbv` · 推出 · strong 边 · 根 `../`

`prop.integral-gives-ac` 积分给出绝对连续测度 + `thm.borel-measure-nbv` 测度与规范有界变差函数的一一对应 + `prop.nbv-derivative` 规范有界变差函数的导数与测度的关系 + `prop.ac-iff-measure-ac` 函数绝对连续 ⟺ 测度绝对连续 → `cor.integral-is-ac-nbv` 积分得到的函数绝对连续且规范有界变差

设 $m$ 为实轴 Borel 族上的 Lebesgue 测度。

**(1)** 对复值 $f\in L^1(m)$，令 $\nu(E)=\int_E f\,dm$。由积分给出绝对连续测度的命题，$\nu$ 是有限复 Borel 测度，且 $\nu\ll m$。在对应定理中令 $F(x)=\nu((-\infty,x])$，正是所给积分函数，因此 $F\in NBV$ 并且 $\mu_F=\nu$。由函数与测度绝对连续性的等价，$F\in AC$。由规范有界变差函数的导数命题，$F'=f$ 几乎处处。

> 续见 proofs/imp.integral-is-ac-nbv.2.md
