# 双向提升恒等映射并比较 Hom
`imp-link.comparison-reshomotopy` · 推出 · strong 边 · 根 `../`

`thm.comparison-theorem` 比较定理 + `def.ext` 扩展群 Ext + `prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom → `prop.resolution-homotopy` 消解的同伦唯一性

由`thm.comparison-theorem`在两个方向提升 $1_M$ 得到 $f:P_\bullet\to Q_\bullet$ 和 $g:Q_\bullet\to P_\bullet$。复合与恒等均提升 $1_M$，故由同伦唯一性得 $gf\simeq1_P$ 及 $fg\simeq1_Q$。
若 $f-f'=d_Qh+hd_P$，则在余链群 $\operatorname{Hom}(Q_n,N)$ 上令 $H^n(u)=u h_{n-1}$。采用余微分 $\delta u=u d$，有 $f^*-f'^*=\delta H+H\delta$。故提升诱导的上同调映射与选择无关且互逆，三条消解间的比较也因复合仍提升恒等而相容。把删除增广后的 $P_i$ 放在次数 $-i$，所得上有界投射复形拟同构于 $M$。由`prop.hom-k-eq-hom-d`，映至 $N[n]$ 的同伦类即 $\operatorname{Ext}^n(M,N)$，也正是上述 Hom 复形的第 $n$ 个上同调。
