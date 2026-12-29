# 逐类计算 $[p]$ 模 $5$ 的阶
`imp.cyclotomic-five-irreducibility` · 推出 · strong 边 · 根 `../`

`prop.cyclotomic-mod-p-factorization` 分圆多项式模素数的分解 + `lem.cyclotomic-factorization` 分圆分解与分圆多项式的整系数性 → `prop.cyclotomic-five-irreducibility` 第五分圆多项式在素域上的不可约性

由 `lem.cyclotomic-factorization`，$x^5-1=\Phi_1(x)\Phi_5(x)=(x-1)\Phi_5(x)$，故 $\Phi_5=x^4+x^3+x^2+x+1$，其约化就是 $P$。因 $p\ne5$，可在 `prop.cyclotomic-mod-p-factorization` 中取 $n=5$。此时 $\varphi(5)=4$，所以 $P$ 是 $4/d$ 个两两不同的首一 $d$ 次不可约多项式之积，其中 $d$ 为 $[p]$ 在 $(\mathbb Z/5\mathbb Z)^\times$ 中的阶。

> 续见 proofs/imp.cyclotomic-five-irreducibility.2.md
