# 可积的定义 $\implies$ Darboux 判据
`imp.darboux-criterion` · 推出 · strong 边 · 根 `../`

`def.riemann-integrable` Riemann 可积 + `def.darboux-sum` 上和与下和 + `prop.darboux-refinement` Darboux 和的夹逼与加细单调性 → `thm.darboux-criterion` Darboux 判据

$L^{*} \le U^{*}$ 得 $L^{*} = U^{*} = I$，这个公共值就是积分。$\blacksquare$

> 固定一个上下和之差足够小的分割，再将任意细分割与二者的公共加细比较。需要单独估计跨过固定分点的小区间，它们的总长度由 $\|Q\|$ 和固定分点数控制。
