# 投射提升构造分块微分，长正合列与蛇引理验证增广
`imp-link.snake-horseshoe` · 推出 · strong 边 · 根 `../`

`thm.snake-lemma` 蛇引理 + `thm.long-exact` 长正合列 + `def.projective-object` 投射 / 内射对象 → `lem.horseshoe` 马蹄引理

取 $R_n=P_n\oplus Q_n$。由 $Q_0$ 投射，取 $\sigma:Q_0\to M$ 满足 $p\sigma=\eta$，设增广为 $a=(i\varepsilon,\sigma)$。因 $p\sigma e_1=0$，可写 $\sigma e_1=i\theta$。由 $Q_1$ 投射取 $\chi_1:Q_1\to P_0$ 满足 $\varepsilon\chi_1=-\theta$。

令 $D_n(x,y)=(d_nx+\chi_ny,e_ny)$，则 $aD_1=0$。对 $n\ge2$ 要求 $d_{n-1}\chi_n=-\chi_{n-1}e_n$。当 $n=2$ 时 $\varepsilon\chi_1e_2=-\theta e_2=0$；当 $n>2$ 时 $d_{n-2}\chi_{n-1}e_n=-\chi_{n-2}e_{n-1}e_n=0$。由正合性，右端落在 $\operatorname{im}d_{n-1}$，故用 $Q_n$ 的投射性即可提升。这样 $D_{n-1}D_n=0$。

> 续见 proofs/imp-link.snake-horseshoe.2.md
