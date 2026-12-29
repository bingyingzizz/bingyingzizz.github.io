# 交换两个全称量词
`imp.global-dimension-ext` · 推出 · strong 边 · 根 `../`

`def.global-dimension` 整体维数 + `prop.pd-vanishing` 投射维数与消失 + `prop.id-vanishing` 内射维数与消失 → `prop.global-dimension-ext` 整体维数的 Ext 判据

由`prop.pd-vanishing`，所有左模投射维数至多 $d$ 当且仅当对所有 $M,N$ 及 $k>d$ 有 $\operatorname{Ext}^k_R(M,N)=0$，且只检验 $k=d+1$ 即可。先固定 $N$ 再遍历 $M$，由 `prop.id-vanishing`，得到所有 $N$ 的内射维数都至多 $d$。两者有限上界完全相同，若无有限上界则同为无穷。
