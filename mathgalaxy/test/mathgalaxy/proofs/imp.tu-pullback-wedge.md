# 逐槽拉回楔积，再用链式法则和外微分平方为零
`imp.tu-pullback-wedge` · 推出 · strong 边 · 根 `../`

`def.differential-form` 微分形式（欧氏开集） + `thm.chain-rule-multi` 多元链式法则 + `def.exterior-derivative` 外微分（欧氏开集） + `prop.exterior-derivative-laws` 欧氏开集上的外微分运算律 → `prop.pullback-forms` 拉回（开集间）

逐槽代入同一线性映射 $L=\mathrm dF_p$ 保持交错性和实线性。零次形式没有向量变量，故 $F^*f=f\circ F$。将两个形式的楔积按带符号的洗牌置换展开，每一项都是分别对两组向量求值后相乘。先将所有向量送入 $L$ 再置换，与置换后逐个送入 $L$ 结果相同，因此
$$F^*(\omega\wedge\eta)=F^*\omega\wedge F^*\eta.$$
对一组一形式 $\alpha_1,\ldots,\alpha_k$ 的外积，也可将带符号的求和写成行列式。两种代入次序给出同一个配对矩阵 $(\alpha_i(Lv_j))_{i,j}$。

> 续见 proofs/imp.tu-pullback-wedge.2.md
