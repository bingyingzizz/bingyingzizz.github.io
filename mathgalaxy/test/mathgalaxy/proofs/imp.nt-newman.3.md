# 对 $\psi(e^t)e^{-t}-1$ 用 Newman 定理，再由单调性取极限
`imp.nt-newman` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `lem.newman-tauberian` Newman 解析定理 + `lem.primorial-bound` 素数乘积的上界 + `prop.zeta-log-derivative` ζ 的对数分支与 von Mangoldt 级数 + `thm.dct` 控制收敛定理 + `prop.zeta-continuation` ζ 的亚纯延拓（到 Re s>0） + `thm.zeta-no-zeros-line1` ζ 在 Re s=1 上无零点 + `lem.psi-theta-asymptotic` ψ 与 θ 的差是 o(x) + `lem.theta-pi-equivalence` θ~x 与 π~x/log x 等价 → `thm.prime-number-theorem` 素数定理

$$s\int_1^\infty\Bigl(\sum_{n\le\min(N,u)}\Lambda(n)\Bigr)u^{-s-1}\,\mathrm du.$$
被积函数的模不超过 $\psi(u)u^{-\sigma-1}$，由 $\psi(u)=O(u)$ 知后者在 $[1,\infty)$ 上可积。令 $N\to\infty$，由控制收敛得 $-\zeta'(s)/\zeta(s)=s\int_1^\infty\psi(u)u^{-s-1}\,\mathrm du$。换元 $u=e^t$，得到


> 续见 proofs/imp.nt-newman.4.md
