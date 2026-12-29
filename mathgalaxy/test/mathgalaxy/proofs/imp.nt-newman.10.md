# 对 $\psi(e^t)e^{-t}-1$ 用 Newman 定理，再由单调性取极限
`imp.nt-newman` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `lem.newman-tauberian` Newman 解析定理 + `lem.primorial-bound` 素数乘积的上界 + `prop.zeta-log-derivative` ζ 的对数分支与 von Mangoldt 级数 + `thm.dct` 控制收敛定理 + `prop.zeta-continuation` ζ 的亚纯延拓（到 Re s>0） + `thm.zeta-no-zeros-line1` ζ 在 Re s=1 上无零点 + `lem.psi-theta-asymptotic` ψ 与 θ 的差是 o(x) + `lem.theta-pi-equivalence` θ~x 与 π~x/log x 等价 → `thm.prime-number-theorem` 素数定理

**第 $n$ 个素数。** 设 $\pi(x)\sim x/\log x$。代入 $x=p_n$ 得 $n\sim p_n/\log p_n$，取对数即 $\log n\sim\log p_n$，故 $p_n\sim n\log n$。反之，若最后一式成立，则 $p_{n+1}/p_n\to1$。令 $n=\pi(x)$，由 $p_n\le x<p_{n+1}$ 得 $x\sim n\log n$，故 $\log x\sim\log n$，从而 $\pi(x)\sim x/\log x$。∎
