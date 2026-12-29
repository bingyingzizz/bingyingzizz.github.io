# 对 $\psi(e^t)e^{-t}-1$ 用 Newman 定理，再由单调性取极限
`imp.nt-newman` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `lem.newman-tauberian` Newman 解析定理 + `lem.primorial-bound` 素数乘积的上界 + `prop.zeta-log-derivative` ζ 的对数分支与 von Mangoldt 级数 + `thm.dct` 控制收敛定理 + `prop.zeta-continuation` ζ 的亚纯延拓（到 Re s>0） + `thm.zeta-no-zeros-line1` ζ 在 Re s=1 上无零点 + `lem.psi-theta-asymptotic` ψ 与 θ 的差是 o(x) + `lem.theta-pi-equivalence` θ~x 与 π~x/log x 等价 → `thm.prime-number-theorem` 素数定理

**延拓到虚轴之外。** 由亚纯延拓公式，$\zeta$ 在 $s=1$ 有单极点、留数 $1$，故可写 $z\zeta(1+z)=1+\gamma z+O(z^2)$，这里用 $\gamma$ 记该展开的一次项系数。取对数导数得 $-\zeta'(1+z)/\zeta(1+z)=1/z-\gamma+O(z)$，从而 $g(z)=-(1+\gamma)+O(z)$，$z=0$ 是可去奇点。由无零点定理，$\zeta$ 在 $\operatorname{Re}s=1$ 上无零点，在 $\operatorname{Re}s>1$ 上也无零点。从 

> 续见 proofs/imp.nt-newman.6.md
