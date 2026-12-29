# 给基的指标取良序，按最大支撑指标选取基元
`imp.pid-free-submodule` · 推出 · strong 边 · 根 `../`

`def.pid` 主理想整环 + `def.free-module` 自由模 + `prop.module-kernel-image` 核与像的子模性质 + `thm.wellordering` 良序定理 + `ax.choice` 选择公理 → `thm.pid-free-submodule` 主理想整环上自由模的子模自由

此时 $x\in K_i$ 且 $\pi_i(x)\ne0$，所以 $i\in J$，并有 $r\in R$ 使 $\pi_i(x)=ra_i$。令 $y=x-rk_i$，则 $y\in K$。由于 $x$ 和 $k_i$ 都在 $F_i$ 中，且 $\pi_i(y)=0$，或者 $y=0$，或者 $y$ 的最大支撑指标小于 $i$。由 $i$ 的最小性，两种情形都有 $y\in K'$。于是 $x=y+rk_i\in K'$，矛盾。

> 续见 proofs/imp.pid-free-submodule.7.md
