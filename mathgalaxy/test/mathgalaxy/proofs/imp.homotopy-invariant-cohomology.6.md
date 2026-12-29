# 投影 $X\times[0,1]\to X$ 诱导上同调同构
`imp.homotopy-invariant-cohomology` · 推出 · strong 边 · 根 `../`

在 $X\times I$ 上取内射消解 $M\to J^\bullet$，令 $K^\bullet=\pi_*J^\bullet$，则 $H^j(K^\bullet)=R^j\pi_*M$。把 $\pi_*M=\ker(K^0\to K^1)$ 看作集中在零次的子复形，记 $C^\bullet=K^\bullet/\pi_*M$。于是 $H^0(C^\bullet)=0$，且 $H^j(C^\bullet)=R^j\pi_*M=0$（$0<j\le q$）。由 `prop.hypercohomology-spectral`，谱序列 $H^p(X,H^j(C^\bullet))\implies H^{p+j}(X,C^\bullet)$ 在 $j\le q$ 的各行为零，故 $H^n(X,C^\bullet)=0$（$n\le q$）。对 $0\to\pi_*M\to K^\bullet\to C^\bullet\to0$ 用 `thm.derived-long-exact`，得同构
$$H^q(X,\pi_*M)\xrightarrow{\sim}H^q(X,K^\bullet).$$
由 `prop.topos-morphism-abelian-adjunction` 与 `prop.right-adjoint-injective`，$K^\bullet$ 逐项内射，所以右边是 

> 续见 proofs/imp.homotopy-invariant-cohomology.7.md
