# 在稳定像上可逆，在稳定核上幂零
`imp.fitting` · 推出 · strong 边 · 根 `../`

`thm.rank-nullity` 秩-零化度定理 + `cor.linear-full-rank` 秩与单满射判据 → `prop.fitting-decomposition` Fitting 分解

有 $f(U)=\operatorname{im}f^{n+1}=U$。由有限维单满射判据，$f|_U$ 可逆，其逆也与代数作用交换，因为对 $u=f(v)$、$v\in U$ 有 $f(av)=au$，故 $(f|_U)^{-1}(au)=av$。又 $f(K)\subseteq K$ 且 $f^n|_K=0$。若 $x$ 同时属于两者，则 $f^nx=0$，但 $f^n|_U$ 单射，故 $x=0$。

对 $f^n$ 用秩与零化度定理得 $\dim U+\dim K=\dim V$。因此 $V=U\oplus K$。

> 结论：$n$ 充分大时，$V=\operatorname{im}f^n\oplus\ker f^n$ 是子表示的直和，$f$ 在前一项上可逆，在后一项上幂零。
