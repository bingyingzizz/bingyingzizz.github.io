# 在过滤正合偶的一页之前接上关联分次复形
`imp.filtered-zero-page` · 推出 · strong 边 · 根 `../`

`prop.filtered-complex-exact-couple` 过滤复形给出正合偶 + `prop.induced-cohomology-filtration` 上同调的诱导过滤 → `thm.filtered-complex-spectral` 过滤复形给出谱序列

置 $n=p+q$。微分 $d$ 同时保持 $F^pK$ 和 $F^{p+1}K$，所以在 $E_0^{p,q}=F^pK^n/F^{p+1}K^n$ 上诱导双次数为 $(0,1)$ 的微分 $d_0$，平方为零。固定 $p$ 取上同调，得
$$H^q(E_0^{p,\bullet},d_0)=H^{p+q}(\operatorname{Gr}^pK).$$
这正是 `prop.filtered-complex-exact-couple` 的第一页。沿用该命题的后续各页与微分，从而得到从零页开始的谱序列。

再核对收敛。固定总次数 $n$，由 `prop.induced-cohomology-filtration`，$K^n$ 的过滤有限，故 $H^n(K)$ 上的诱导过滤也有限，所用的界只依赖 $n$。上述正合偶的收敛结论给出 $E_\infty^{p,q}\cong F^pH^n(K)/F^{p+1}H^n(K)$，这就是定义所要求的同构。
