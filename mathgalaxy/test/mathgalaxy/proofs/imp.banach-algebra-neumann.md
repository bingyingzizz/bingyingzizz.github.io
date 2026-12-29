# 由绝对收敛及双侧有限几何和构造逆
`imp.banach-algebra-neumann` · 推出 · strong 边 · 根 `../`

`prop.banach-product-continuous` Banach 代数的乘法连续 + `thm.geometric-series` 几何级数 + `def.banach-algebra` Banach 代数 → `thm.banach-algebra-neumann` Banach 代数的 Neumann 级数

由 `def.banach-algebra` 的次乘性及 $\|1\|=1$，有 $\|u^k\|\le\|u\|^k$（$k\ge0$）。`thm.geometric-series` 的实级数收敛给出尾和估计
$$\left\|\sum_{k=m}^{n}u^k\right\|\le\sum_{k=m}^{n}\|u\|^k\longrightarrow0\quad(m,n\to\infty).$$
完备性使部分和收敛到 $v$，且 $\|v\|\le (1-\|u\|)^{-1}$。令 $s_n=\sum_{k=0}^{n-1}u^k$，结合律及分配律给出
$$(1-u)s_n=s_n(1-u)=1-u^n.$$
因 $\|u^n\|\to0$，由 `prop.banach-product-continuous` 取极限，得 $(1-u)v=v(1-u)=1$，两侧都成立，故 $v=(1-u)^{-1}$。
若 $b$ 可逆，取 $u=b^{-1}h$，则 $b-h=b(1-u)$，故 $b-h$ 可逆，逆为 $(1-u)^{-1}b^{-1}$，得到所述级数。右乘 $b^{-1}$ 连续，故乘积级数也收敛。
