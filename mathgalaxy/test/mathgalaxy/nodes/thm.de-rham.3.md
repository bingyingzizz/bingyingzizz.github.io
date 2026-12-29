# de Rham 定理　`thm.de-rham`　·　续页（第 3 页）
[在星图里打开](../#n=thm.de-rham)　·　第 1 页 [nodes/thm.de-rham.md](./thm.de-rham.md)　·　上一页 [nodes/thm.de-rham.2.md](./thm.de-rham.2.md)

## 陈述（续）
对光滑奇异 $k$-单形 $\sigma$，定义
$$I(\omega)(\sigma)=\int_{\Delta^k}\sigma^*\omega.$$
光滑单形及实值上链见 `def.smooth-singular-complex`；采用标准参数域顶点次序的定向，零次为取值。单形 Stokes 公式见 `lem.simplex-stokes`。它给出上链映射 $I:\Omega^\bullet(M)\to\operatorname{Hom}(S^\infty_\bullet(M),\mathbb R)$。积分诱导的映射 $H^k(I)$ 和限制诱导的映射 $H^k(j^*)$ 都是同构。因此有自然同构
$$H^k_{\mathrm{dR}}(M)\xrightarrow{\ H^k(j^*)^{-1}H^k(I)\ }H^k_{\mathrm{sing}}(M;\mathbb R),$$
其中右端是普通实系数奇异上同调（`def.singular-cohomology`）。

> 续见 [nodes/thm.de-rham.4.md](./thm.de-rham.4.md)
