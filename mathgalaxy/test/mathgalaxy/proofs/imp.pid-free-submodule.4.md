# 给基的指标取良序，按最大支撑指标选取基元
`imp.pid-free-submodule` · 推出 · strong 边 · 根 `../`

`def.pid` 主理想整环 + `def.free-module` 自由模 + `prop.module-kernel-image` 核与像的子模性质 + `thm.wellordering` 良序定理 + `ax.choice` 选择公理 → `thm.pid-free-submodule` 主理想整环上自由模的子模自由

**线性无关。** 设 $A\subseteq J$ 有限，$\sum_{j\in A}r_jk_j=0$，且系数不全为零。取满足 $r_i\ne0$ 的最大指标 $i\in A$。若 $j<i$，则 $k_j\in F_j$，故 $\pi_i(k_j)=0$。若 $j>i$，则 $r_j=0$。对等式作用 $\pi_i$，得到 $r_ia_i=0$。整环没有零因子，这与 $r_i\ne0$、$a_i\ne0$ 矛盾。

> 续见 proofs/imp.pid-free-submodule.5.md
