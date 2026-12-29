# 对 $\psi(e^t)e^{-t}-1$ 用 Newman 定理，再由单调性取极限
`imp.nt-newman` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `lem.newman-tauberian` Newman 解析定理 + `lem.primorial-bound` 素数乘积的上界 + `prop.zeta-log-derivative` ζ 的对数分支与 von Mangoldt 级数 + `thm.dct` 控制收敛定理 + `prop.zeta-continuation` ζ 的亚纯延拓（到 Re s>0） + `thm.zeta-no-zeros-line1` ζ 在 Re s=1 上无零点 + `lem.psi-theta-asymptotic` ψ 与 θ 的差是 o(x) + `lem.theta-pi-equivalence` θ~x 与 π~x/log x 等价 → `thm.prime-number-theorem` 素数定理

$\{\operatorname{Re}z>-1\}$ 中去掉使 $\zeta(1+z)=0$ 的点，所得集合是包含闭半平面 $\{\operatorname{Re}z\ge0\}$ 的开集，上式右端在补上 $z=0$ 的值后于其上全纯。于是 `lem.newman-tauberian` 适用，$\int_{0}^{\infty}f$ 收敛。

> 续见 proofs/imp.nt-newman.7.md
